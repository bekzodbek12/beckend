const Joi = require("joi");

const registerValidationSchemaLesson = Joi.object({
    lesson_theme: Joi.string().required().trim().min(3),
    lesson_number: Joi.string(),
    group_id: Joi.string(),
    lesson_date: Joi.string(),
})
const updateValidationSchemaLesson = Joi.object({
    lesson_theme: Joi.string().required().trim().min(3),
    lesson_number: Joi.string().required().min(3),
    group_id: Joi.string(),
    lesson_date: Joi.string(),
})

module.exports = { registerValidationSchemaLesson, updateValidationSchemaLesson }