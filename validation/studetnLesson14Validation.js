const Joi = require("joi");

const StudentLessonValidation = Joi.object({
    lesson_id: Joi.string().required(),
    student_id: Joi.string().required(),
    is_there: Joi.boolean().required(),
    reason: Joi.string(),
    be_paid: Joi.boolean().default(false).messages()
});
module.exports = { StudentLessonValidation};
