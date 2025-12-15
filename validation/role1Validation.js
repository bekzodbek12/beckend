const Joi = require("joi");

const role1Validation = Joi.object({
    name: Joi.string().required().trim().min(3).max(30)
});
const role1ValidationUpdate = Joi.object({
    name: Joi.string().required().trim().min(3).max(30)
});

module.exports = {
    role1Validation,
    role1ValidationUpdate
};
