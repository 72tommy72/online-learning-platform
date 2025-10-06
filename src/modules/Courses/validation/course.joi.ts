import Joi from 'joi';

export const createCourseSchema = {
    body: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().optional(),
        thumbnail: Joi.string().optional(),
        categoryId: Joi.string().uuid().required(),
        teacherId: Joi.string().uuid().required(),
        isPublished: Joi.boolean().optional(),
    }),
};

export const updateCourseSchema = {
    body: Joi.object({
        title: Joi.string().optional(),
        description: Joi.string().optional(),
        thumbnail: Joi.string().optional(),
        categoryId: Joi.string().uuid().optional(),
        teacherId: Joi.string().uuid().optional(),
        isPublished: Joi.boolean().optional(),
    }),
};
