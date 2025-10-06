import * as Joi from 'joi';

    export const createCategorySchema = {
        body: Joi.object({
            name: Joi.string().required(),
            description: Joi.string().optional(),
        }),
    };

    export const updateCategorySchema = {
        body: Joi.object({
            name: Joi.string().optional(),
            description: Joi.string().optional(),
        }),
    };
