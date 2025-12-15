const Joi = require("joi");

const registerValidationSchema = Joi.object({
    group_name: Joi.string().required().trim().min(3).max(30),
    lesson_start_time: Joi.string().required().min(3).max(30),
    lesson_continuous: Joi.string(),
    lesson_week_day: Joi.string(),
    group_stage_idint: Joi.string(),
    room_number: Joi.string(),
    room_floor: Joi.number(),
    branch_id: Joi.string(),
    lessons_quant: Joi.number(),
    is_active: Joi.boolean(),
})


module.exports = { registerValidationSchema }