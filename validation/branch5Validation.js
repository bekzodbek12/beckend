const Joi = require("joi");

const registerValidationSchema = Joi.object({
    name: Joi.string().required().trim(),
    address: Joi.string(),
    call_number: Joi.string(),
})


module.exports = { registerValidationSchema }