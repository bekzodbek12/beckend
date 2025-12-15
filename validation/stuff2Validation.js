const Joi = require("joi");

const registerValidationSchema = Joi.object({
    first_name: Joi.string().required().trim().min(3).max(30),
    last_name: Joi.string().required().min(3).max(30),
    phone_number: Joi.string().pattern(/^\+998\d{9}$/),
    login: Joi.string(),
    is_active: Joi.boolean(),
    parol: Joi.string().required().min(6).max(30),
})

module.exports = {
    registerValidationSchema,
}