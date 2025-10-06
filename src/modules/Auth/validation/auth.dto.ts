import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

/**
 * DTO for user registration
 */
export class RegisterDto {
    @IsString()
    userName: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;
}

/**
 * DTO for user login
 */
export class LoginDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;
}

/**
 * DTO for forgot password
 */
export class ForgotPasswordDto {
    @IsEmail()
    email: string;
}

/**
 * DTO for reset password
 */
export class ResetPasswordDto {
    @IsString()
    @MinLength(6)
    newPassword: string;

    @IsString()
    @MinLength(6)
    confirmPassword: string;

    @IsOptional()
    @IsString()
    token?: string;
}

/**
 * DTO for email activation
 */
export class ActivateAccountDto {
    @IsString()
    token: string;
}
