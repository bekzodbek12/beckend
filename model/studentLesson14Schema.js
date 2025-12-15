const { Schema, model } = require("mongoose")
const { Lesson8 } = require("./lesson8Schema")
const { Students12} = require("./students12Schema")
const studentLesson14Schema = new Schema ({
    lesson_id:  { type: Schema.Types.ObjectId, ref: Lesson8},
    student_id : { type: Schema.Types.ObjectId, ref: Students12},
    is_there: { type: Boolean},
    reason: { type: String },
    be_paid: { type: Boolean}
})

const StudentLesson14 = model("studentLesson14", studentLesson14Schema);
module.exports = { StudentLesson14 };