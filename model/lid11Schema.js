const { Schema, model } = require("mongoose")
const { Stage4 } = require("./stage4Schema")
const { Group6 } = require("./group6Schema")
const { Status9 } = require("./status9Schema")
const { Reason10 } = require("./reason10Schema")


const lid11Schema = new Schema ({
  first_name: { type: String, required: true},
  last_name: { type: String, required: true},
  phone_number: { type: String, required: true},
  lid_stage_id: { type: Schema.Types.ObjectId, ref: Stage4},
  test_date: { type: Date, required: true},
  trial_lesson_date: { type: String },
  trial_lesson_time: { type: String},
  trial_lesson_group_id: { type: Schema.Types.ObjectId, ref: Group6},
  lid_status_id: { type: Schema.Types.ObjectId, ref: Status9 },
  cancel_reason_id: { type: Schema.Types.ObjectId, ref: Reason10 }
})

const Lid11 = model("lid11", lid11Schema);
module.exports = { Lid11 };