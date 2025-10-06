import * as Joi from 'joi';

export const createEnrollmentSchema = {
    body: Joi.object({
        studentId: Joi.string().uuid().required(),
        courseId: Joi.string().uuid().required(),
    }),
};

export const updateEnrollmentSchema = {
    body: Joi.object({
        completed: Joi.boolean().optional(),
    }),
};
