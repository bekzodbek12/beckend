const Joi = require("joi");

const status9ValidationSchema = Joi.object({
    status: Joi.string().required().trim().min(3).max(30)
});
const status9ValidationSchemasUpdate = Joi.object({
    status: Joi.string().required().trim().min(3).max(30)
});

module.exports = { status9ValidationSchema, 
    status9ValidationSchemasUpdate 
};