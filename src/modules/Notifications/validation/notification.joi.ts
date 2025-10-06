import Joi from 'joi';

export const createNotificationSchema = {
    body: Joi.object({
        title: Joi.string().required(),
        message: Joi.string().required(),
        userId: Joi.string().uuid().required(),
    }),
};

export const updateNotificationSchema = {
    body: Joi.object({
        isRead: Joi.boolean().optional(),
    }),
};
