const Joi = require("joi");

const paymentValidationSchema = Joi.object({
    student_id: Joi.string().required().messages(),
    payment_last_date: Joi.date().required().messages(),
    payment_date: Joi.date().required().messages(),
    price: Joi.number().required().messages(),
    is_paid: Joi.boolean().required().messages(),
    total_attent: Joi.number().min(0).required()
});

const paymentValidationSchemaUpdate = Joi.object({
    student_id: Joi.string().required().messages(),
    payment_last_date: Joi.date().required().messages(),
    payment_date: Joi.date().required().messages(),
    price: Joi.number().required().messages(),
    is_paid: Joi.boolean().required().messages(),
    total_attent: Joi.number().min(0).required()
});

module.exports = { paymentValidationSchema, paymentValidationSchemaUpdate };