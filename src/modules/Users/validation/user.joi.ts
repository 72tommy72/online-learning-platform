import Joi from 'joi';

/**
 * ✅ Profile Update Schema
 */
export const updateProfileSchema = {
    body: Joi.object({
        userName: Joi.string().optional(),
        phone: Joi.string().optional(),
        gender: Joi.string().optional(),
    }),
};

/**
 * ✅ Password Update Schema
 */
export const updatePasswordSchema = {
    body: Joi.object({
        currentPassword: Joi.string().required().messages({
            'string.empty': 'Current password is required',
        }),
        newPassword: Joi.string().min(6).required().messages({
            'string.empty': 'New password is required',
            'string.min': 'Password must be at least 6 characters',
        }),
        confirmPassword: Joi.string()
            .valid(Joi.ref('newPassword'))
            .required()
            .messages({
                'any.only': 'Passwords do not match',
                'any.required': 'Confirm password is required',
            }),
    }),
};
