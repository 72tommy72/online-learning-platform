import Joi from 'joi';

/**
 * Register Schema
 */
export const registerSchema = {
    body: Joi.object({
        userName: Joi.string().min(3).max(20).required().messages({
            'string.empty': 'Username is required',
            'string.min': 'Username must be at least 3 characters',
        }),
        email: Joi.string().email().required().messages({
            'string.empty': 'Email is required',
            'string.email': 'Invalid email format',
        }),
        password: Joi.string().min(6).required().messages({
            'string.empty': 'Password is required',
            'string.min': 'Password must be at least 6 characters',
        }),
    }),
};

/**
 * Login Schema
 */
export const loginSchema = {
    body: Joi.object({
        email: Joi.string().email().required().messages({
            'string.empty': 'Email is required',
            'string.email': 'Invalid email format',
        }),
        password: Joi.string().min(6).required().messages({
            'string.empty': 'Password is required',
            'string.min': 'Password must be at least 6 characters',
        }),
    }),
};

/**
 * Forgot Password Schema
 */
export const forgotPasswordSchema = {
    body: Joi.object({
        email: Joi.string().email().required().messages({
            'string.empty': 'Email is required',
            'string.email': 'Invalid email format',
        }),
    }),
};

/**
 * Reset Password Schema
 */
export const resetPasswordSchema = {
    body: Joi.object({
        newPassword: Joi.string().min(6).required().messages({
            'string.empty': 'New password is required',
            'string.min': 'Password must be at least 6 characters',
        }),
        confirmPassword: Joi.any()
            .valid(Joi.ref('newPassword'))
            .required()
            .messages({
                'any.only': 'Passwords do not match',
                'any.required': 'Confirm password is required',
            }),
        token: Joi.string().optional(),
    }),
};

/**
 * Activate Account Schema
 */
export const activateAccountSchema = {
    body: Joi.object({
        token: Joi.string().required().messages({
            'string.empty': 'Activation token is required',
        }),
    }),
};
