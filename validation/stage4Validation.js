const Joi = require("joi");

const stageValidationSchema = Joi.object({
    name: Joi.string().required().trim().min(3).max(30)
});
const stageValidationSchemas = Joi.object({
    name: Joi.string().required().trim().min(3).max(30)
});

module.exports = { stageValidationSchema, stageValidationSchemas };
