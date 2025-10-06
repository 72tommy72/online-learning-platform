import Joi from 'joi';

export const createReviewSchema = {
    body: Joi.object({
        studentId: Joi.string().uuid().required(),
        courseId: Joi.string().uuid().required(),
        rating: Joi.number().min(1).max(5).required(),
        comment: Joi.string().optional(),
    }),
};

export const updateReviewSchema = {
    body: Joi.object({
        rating: Joi.number().min(1).max(5).optional(),
        comment: Joi.string().optional(),
    }),
};
