const { Schema, model } = require("mongoose");
const { Students12 } = require("./students12Schema");
const { Group6 } = require("./group6Schema");

const studentGroup13Schema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: Students12 },
  groupId: { type: Schema.Types.ObjectId, ref: Group6 },
});

const StudentGroup13 = model("StudentGroup13", studentGroup13Schema);

module.exports = { StudentGroup13 };
