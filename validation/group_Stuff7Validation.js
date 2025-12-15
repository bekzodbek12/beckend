const Joi = require("joi");

const validateGroups_Stuff = Joi.object({
    id: Joi.number(),
    stuff_id: Joi.string(),
    group_id: Joi.string()
});
const validateGroups_StuffUpdate = Joi.object({
    id: Joi.number(),
    stuff_id: Joi.string(),
    group_id: Joi.string()
});


module.exports = { validateGroups_Stuff, validateGroups_StuffUpdate };