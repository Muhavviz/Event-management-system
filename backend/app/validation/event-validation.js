const Joi = require('joi');

const eventCreateValidationSchema = Joi.object({
    title: Joi.string().required().trim().messages({
        'string.empty':'Title is required'
    }),
    description: Joi.string().required().trim().messages({
        'string.empty':'description is required'
    }),
    startDate: Joi.date().required(),
    endDate: Joi.date().required(),
    location: Joi.string().trim().required(),
    category: Joi.string().valid('conference','workshop','meetup','party','sports').required(),
    maxCapacity: Joi.number().min(1).required(),
    price : Joi.number().min(0)
})

const eventUpdateValidationSchema = Joi.object({
    title: Joi.string().trim().messages({
        'string.empty':'Title is required'
    }),
    description: Joi.string().trim().messages({
        'string.empty':'description is required'
    }),
    startDate: Joi.date(),
    endDate: Joi.date(),
    location: Joi.string().trim(),
    category: Joi.string().valid('conference','workshop','meetup','party','sports'),
    maxCapacity: Joi.number().min(1),
    price : Joi.number().min(0)
})

module.exports = {eventCreateValidationSchema,eventUpdateValidationSchema}