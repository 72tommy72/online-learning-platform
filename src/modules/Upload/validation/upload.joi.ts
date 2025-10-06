import Joi from 'joi';

export const uploadFileSchema = {
    body: Joi.object({
        folder: Joi.string().valid('video', 'image').required(),
    }),
};
