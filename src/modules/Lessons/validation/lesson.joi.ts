import Joi from 'joi';



export const createLessonSchema = {
  body: Joi.object({
    title: Joi.string().required(),
    content: Joi.string().optional(),
    isFreePreview: Joi.boolean().optional(),
    courseId: Joi.string().uuid().required(), 
  }),
};


export const updateLessonSchema = {
  body: Joi.object({
    title: Joi.string().optional(),
    content: Joi.string().optional(),
    courseId: Joi.string().uuid().optional(),
    isFreePreview: Joi.boolean().optional(),
  }),
};
