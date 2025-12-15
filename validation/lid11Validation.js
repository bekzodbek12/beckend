const Joi = require("joi");

const lidCreateSchema = Joi.object({
    first_name: Joi.string().min(2).max(50).required().messages(),
    last_name: Joi.string().min(2).max(50).required().messages(),
    phone_number: Joi.string()
        .required()
        .pattern(/^\+998\d{9}$/)
        .messages(),
    lid_stage_id: Joi.string().required(),
    test_date: Joi.string().messages(),
    trial_lesson_date: Joi.string().min(1).messages(),
    trial_lesson_time: Joi.string()
        .messages(),
    trial_lesson_group_id: Joi.string().messages(),
    lid_status_id: Joi.string(),
    cancel_reason_id: Joi.string().min(0).messages()
});
const lidUpdateSchema = Joi.object({
    first_name: Joi.string().min(2).max(50).required().messages(),
    last_name: Joi.string().min(2).max(50).required().messages(),
    phone_number: Joi.string()
        .required()
        .pattern(/^\+998\d{9}$/)
        .messages(),
    lid_stage_id: Joi.string().required(),
    test_date: Joi.string().messages(),
    trial_lesson_date: Joi.string().min(1).messages(),
    trial_lesson_time: Joi.string()
        .messages(),
    trial_lesson_group_id: Joi.string().messages(),
    lid_status_id: Joi.string(),
    cancel_reason_id: Joi.string().min(0).messages()
});

module.exports = {
    lidCreateSchema,
    lidUpdateSchema
}

