import {
    BadRequestException,
    Injectable,
    NotFoundException,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';
import axios from 'axios';
import { RegisterDto, LoginDto, ResetPasswordDto } from './validation/auth.dto';
import { User } from '../Users/Entity/user.entity';

@Injectable()
export class AuthService {
    private googleClient: OAuth2Client;

    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) {
        // Use ConfigService to get env values (safer for testing)
        const googleClientId = this.configService.get<string>('GOOGLE_CLIENT_ID');
        this.googleClient = new OAuth2Client(googleClientId);
    }

    // -------------------------
    // Register
    // -------------------------
    async register(dto: RegisterDto) {
        const { email, userName, password } = dto;

        const existing = await this.userRepository.findOne({ where: { email } });
        if (existing) throw new BadRequestException('Email already registered');

        const hashedPassword = await bcrypt.hash(password, 10);
        const activationToken = crypto.randomBytes(20).toString('hex');

        const user = this.userRepository.create({
            email,
            userName,
            password: hashedPassword,
            activationToken,
            isConfirmed: false,
        } as Partial<User>);

        await this.userRepository.save(user);

        return {
            message: 'User registered successfully. Please activate your account.',
            activationToken,
        };
    }

    // -------------------------
    // Activate account
    // -------------------------
    async activateAccount(token: string) {
        if (!token) throw new BadRequestException('Activation token is required');

        const user = await this.userRepository.findOne({ where: { activationToken: token } });
        if (!user) throw new BadRequestException('Invalid activation token');

        user.isConfirmed = true;
        user.activationToken = null;
        await this.userRepository.save(user);

        return { message: 'Account activated successfully' };
    }

    // -------------------------
    // Login (email + password)
    // -------------------------
    async login(dto: LoginDto) {
        const { email, password } = dto;

        const user = await this.userRepository.findOne({
            where: { email },
            // ensure we select password for comparison
            select: ['id', 'email', 'password', 'role', 'isConfirmed'],
        });

        if (!user) throw new NotFoundException('User not found');
        if (!user.isConfirmed) throw new BadRequestException('Account not activated');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new UnauthorizedException('Invalid credentials');

        return this.generateTokens(user);
    }

    // -------------------------
    // Logout
    // -------------------------
    async logout(userId: string) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('User not found');

        user.isLogged = false;
        user.refreshToken = null;
        await this.userRepository.save(user);

        return { message: 'Logout successful' };
    }

    // -------------------------
    // Forgot password
    // -------------------------
    async forgetPassword(email: string) {
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) throw new NotFoundException('User not found');

        const resetToken = crypto.randomBytes(20).toString('hex');
        const expireDate = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        user.resetToken = resetToken;
        user.resetTokenExpire = expireDate;
        await this.userRepository.save(user);

        return { message: 'Reset token generated', resetToken };
    }

    // -------------------------
    // Reset password
    // -------------------------
    async resetPassword(dto: ResetPasswordDto) {
        const { token, newPassword } = dto;
        if (!token) throw new BadRequestException('Reset token is required');

        const user = await this.userRepository.findOne({ where: { resetToken: token } });
        if (!user) throw new BadRequestException('Invalid or expired token');
        if (!user.resetTokenExpire || user.resetTokenExpire < new Date())
            throw new BadRequestException('Invalid or expired token');

        user.password = await bcrypt.hash(newPassword, 10);
        user.resetToken = null;
        user.resetTokenExpire = null;
        await this.userRepository.save(user);

        return { message: 'Password reset successfully' };
    }

    // -------------------------
    // Helpers for strategies
    // -------------------------
    async validateUserById(userId: string) {
        if (!userId) return null;
        return this.userRepository.findOne({ where: { id: userId } });
    }

    async validateUser(email: string, password: string): Promise<User> {
        const user = await this.userRepository.findOne({
            where: { email },
            select: ['id', 'email', 'password', 'userName', 'role', 'isConfirmed'],
        });

        if (!user) throw new UnauthorizedException('User not found');
        if (!user.isConfirmed) throw new BadRequestException('Account not activated');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new UnauthorizedException('Invalid credentials');

        return user;
    }

    // -------------------------
    // Token generation & refresh
    // Note: use `id` in payload (consistent)
    // -------------------------
    private async generateTokens(user: User) {
        // use `id` key (not `sub`) for clarity/consistency
        const payload = { id: user.id, email: user.email, role: user.role };

        const accessToken = this.jwtService.sign(payload, {
            secret: this.configService.get<string>('JWT_SECRET'),
            expiresIn: '1h',
        });

        const refreshToken = this.jwtService.sign(payload, {
            secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            expiresIn: '7d',
        });

        user.isLogged = true;
        user.lastLogin = new Date();
        user.refreshToken = refreshToken;
        await this.userRepository.save(user);

        return { message: 'Login successful', accessToken, refreshToken };
    }

    async refreshTokens(refreshToken: string) {
        if (!refreshToken) throw new UnauthorizedException('Refresh token required');

        try {
            const decoded: any = this.jwtService.verify(refreshToken, {
                secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            });

            const userId = decoded?.id;
            if (!userId) throw new UnauthorizedException('Invalid refresh token');

            const user = await this.userRepository.findOne({ where: { id: userId } });
            if (!user || user.refreshToken !== refreshToken) {
                throw new UnauthorizedException('Invalid refresh token');
            }

            return this.generateTokens(user);
        } catch (err) {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
    }

    // -------------------------
    // Google OAuth (ID token from client)
    // -------------------------
    async googleLogin(idToken: string) {
        if (!idToken) throw new BadRequestException('Google idToken is required');

        const ticket = await this.googleClient.verifyIdToken({
            idToken,
            audience: this.configService.get<string>('GOOGLE_CLIENT_ID'),
        });

        const payload = ticket.getPayload();
        if (!payload || !payload.email) throw new UnauthorizedException('Invalid Google token');

        let user = await this.userRepository.findOne({ where: { email: payload.email } });
        if (!user) {
            user = this.userRepository.create({
                userName: payload.name || payload.email.split('@')[0],
                email: payload.email,
                isConfirmed: true,
            } as Partial<User>);
            await this.userRepository.save(user);
        }

        return this.generateTokens(user);
    }

    // -------------------------
    // GitHub OAuth (access token from client)
    // -------------------------
    async githubLogin(accessToken: string) {
        if (!accessToken) throw new BadRequestException('GitHub access token is required');

        // get user data
        const { data: userData } = await axios.get('https://api.github.com/user', {
            headers: { Authorization: `token ${accessToken}` },
        });

        // get emails
        const { data: emailData } = await axios.get('https://api.github.com/user/emails', {
            headers: { Authorization: `token ${accessToken}` },
        });

        const primaryEmail = Array.isArray(emailData) ? emailData.find((e: any) => e.primary)?.email : null;
        if (!primaryEmail) throw new UnauthorizedException('GitHub email not found');

        let user = await this.userRepository.findOne({ where: { email: primaryEmail } });
        if (!user) {
            user = this.userRepository.create({
                userName: userData.name || userData.login,
                email: primaryEmail,
                isConfirmed: true,
            } as Partial<User>);
            await this.userRepository.save(user);
        }

        return this.generateTokens(user);
    }
}
