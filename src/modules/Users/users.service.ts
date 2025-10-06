import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './Entity/user.entity';
import {
    UpdatePasswordDto,
    UpdateProfileDto,
} from './validation/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) { }

    // ✅ Get all users
    async findAll() {
        const users = await this.usersRepository.find();
        if (!users.length) {
            throw new NotFoundException('No users found');
        }
        return users;
    }

    // ✅ Get single user by ID
    async findById(id: string) {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    // ✅ Delete user
    async delete(id: string) {
        const user = await this.findById(id);
        await this.usersRepository.delete(user.id);
        return { message: 'User deleted successfully' };
    }

    // ✅ Update password
    async updatePassword(id: string, body: UpdatePasswordDto) {
        const user = await this.usersRepository.findOne({
            where: { id },
            select: ['id', 'password'],
        });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const isMatch = await bcrypt.compare(body.currentPassword, user.password);
        if (!isMatch) {
            throw new BadRequestException('Current password is incorrect');
        }

        const hashedPassword = await bcrypt.hash(
            body.newPassword,
            Number(process.env.SALT_ROUNDS) || 10,
        );

        await this.usersRepository.update(id, { password: hashedPassword });
        return { message: 'Password updated successfully' };
    }

    // ✅ Update profile
    async updateProfile(id: string, body: UpdateProfileDto) {
        const user = await this.findById(id);
        await this.usersRepository.update(id, body);
        return { message: 'Profile updated successfully' };
    }

    // ✅ Update role (admin only)
    async updateRole(id: string, role: string) {
        const user = await this.findById(id);
        await this.usersRepository.update(id, {
            role: role as 'customer' | 'admin' | 'teacher' | 'student',
        });
        return { message: 'Role updated successfully' };
    }
}
