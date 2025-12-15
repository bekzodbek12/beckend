const Joi = require("joi");

const studentGroupValidationSchema = Joi.object({
    studentId: Joi.string().required().messages(),
    groupId: Joi.string().required().messages()
});
const studentGroupValidationUpdate = Joi.object({
    studentId: Joi.string().required().messages(),
    groupId: Joi.string().required().messages()
});

module.exports = { studentGroupValidationSchema, studentGroupValidationUpdate };