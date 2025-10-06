import {
    Controller,
    Post,
    Body,
    Patch,
    Get,
    Req,
    UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import {
    loginSchema,
    registerSchema,
    resetPasswordSchema,
} from './validation/auth.joi';
import {
    LoginDto,
    RegisterDto,
    ResetPasswordDto,
} from './validation/auth.dto';

import { Request } from 'express';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    async register(
        @Body(new JoiValidationPipe(registerSchema)) body: RegisterDto,
    ) {
        return this.authService.register(body);
    }

    @Post('login')
    async login(
        @Body(new JoiValidationPipe(loginSchema)) body: LoginDto,
    ) {
        return this.authService.login(body);
    }

    @Patch('activate/:token')
    async activate(@Req() req: Request) {
        const token = req.params['token'];
        return this.authService.activateAccount(token);
    }

    @Post('forget-password')
    async forgetPassword(@Body('email') email: string) {
        return this.authService.forgetPassword(email);
    }

    @Patch('reset-password')
    async resetPassword(
        @Body(new JoiValidationPipe(resetPasswordSchema)) body: ResetPasswordDto,
    ) {
        return this.authService.resetPassword(body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('logout')
    async logout(@Req() req: any) {
        return this.authService.logout(req.user.sub);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('profile')
    async profile(@Req() req: any) {
        return req.user;
    }
    // 🌐 Google Login
    @Post('google')
    async googleLogin(@Body('idToken') idToken: string) {
        return this.authService.googleLogin(idToken);
    }

    // // 🌐 Facebook Login
    // @Post('facebook')
    // async facebookLogin(@Body('accessToken') accessToken: string) {
    //     return this.authService.facebookLogin(accessToken);
    // }

    // 🌐 GitHub Login
    @Post('github')
    async githubLogin(@Body('accessToken') accessToken: string) {
        return this.authService.githubLogin(accessToken);
    }

}
