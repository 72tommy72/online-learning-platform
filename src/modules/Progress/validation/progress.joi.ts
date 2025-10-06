import Joi from 'joi';

export const createProgressSchema = {
    body: Joi.object({
        studentId: Joi.string().uuid().required(),
        courseId: Joi.string().uuid().required(),
        percentage: Joi.number().min(0).max(100).optional(),
    }),
};

export const updateProgressSchema = {
    body: Joi.object({
        percentage: Joi.number().min(0).max(100).optional(),
        completed: Joi.boolean().optional(),
    }),
};
