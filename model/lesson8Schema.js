const { Schema, model } = require("mongoose")
const { Group6 } = require("./group6Schema")
 
const lesson8Schema = new Schema ({
    lesson_theme: { type: String, required: true },
    lesson_number: { type: String, required: true },
    group_id: { type: Schema.Types.ObjectId, ref: Group6 },
    lesson_date: { type: String, required: true }
})

const Lesson8 = model("lesson8", lesson8Schema);
module.exports = { Lesson8 };