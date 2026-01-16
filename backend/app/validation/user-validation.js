const Joi = require('joi');

const userRegisterValidationSchema = Joi.object({
    name: Joi.string().required().min(2).max(35).trim().messages({
        'string.empty':'Name is requried',
        'string.min' : 'Name should atleast be 3 characters',
        'string.max' : 'Name should not be more than 35 characters'
    }),
    email: Joi.string().trim().required().email().lowercase().messages({
        'string.empty':'Email is required.',
        'string.email':'Please enter a valid email.'
    }),
    password: Joi.string().required().trim().min(8).max(128).pattern(
        new RegExp(
        "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=[\\]{};':\"\\\\|,.<>/?]).+$"
      )
    ).messages({
        'string.empty':'Password is required.',
        'string.min':'Password should be atleast 8 characters',
        'string.max':'Password should not be more than 35 characters',
    }),
    role: Joi.string().trim().valid('organizer','attendee').optional().default('organizer').messages({
        'any.only':'Role must be either organizer or attendee'
    })
})

const userLoginValidationSchema = Joi.object({
    email: Joi.string().email().trim().required().lowercase().messages({
        "string.empty":"Email is required",
        "string.email":"Must be a valid email address",
    }),
    password: Joi.string().trim().required().min(8).max(35).messages({
        "string.empty":"Password is required",
        "string.min":"Password must be atleast 8 characters long"
    })
})

module.exports = {userRegisterValidationSchema,userLoginValidationSchema}