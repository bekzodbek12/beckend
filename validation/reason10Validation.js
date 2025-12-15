const Joi = require("joi")

const Reason_lidValidation = Joi.object({
    reason_lid: Joi.string().required().trim().min(3).max(30)
});
const Reason_lidValidationUpdate = Joi.object({
    reason_lid: Joi.string().required().trim().min(3).max(30)
});

module.exports = { Reason_lidValidation, Reason_lidValidationUpdate }