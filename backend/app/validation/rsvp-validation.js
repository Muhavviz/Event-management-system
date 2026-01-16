const Joi = require('joi');

const rsvpCreateValidationSchema = Joi.object({
    eventId: Joi.string().required().trim().messages({
        'string.empty':'event id is required'
    }),
    status: Joi.string().valid('going','maybe','not_going').required().trim().messages({
        'any.only':'status must be going/maybe/not going'
    })
})

module.exports = {rsvpCreateValidationSchema}