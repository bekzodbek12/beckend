const Joi = require("joi");


const studentCreateValidation = Joi.object({
    first_name: Joi.string().required().trim(),
    adress: Joi.string().min(2).max(50).required(),
    call_number: Joi.string().pattern(/^\+998\d{9}$/),
    last_name: Joi.string().min(2).max(18),
});

module.exports = {
    studentCreateValidation,
};
