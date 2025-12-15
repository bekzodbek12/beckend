const Joi = require("joi");

const validateStuffRole = Joi.object({
    stuff_id: Joi.string().hex().length(24).required().messages(),
    role_id: Joi.string().hex().length(24).required().messages()
});



module.exports = { validateStuffRole };
