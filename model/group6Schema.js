const { Schema, model } = require("mongoose")
const { Stage4 } = require("./stage4Schema")
const { Branch5 } = require("./branch5Schema")

const group6Schema = new Schema ({
    group_name: { type: String, required: true },
    lesson_start_time: { type: String, required: true },
    lesson_continuous: { type: String, required: true },
    lesson_week_day: { type: String,  },
    group_stage_idint: { type: Schema.Types.ObjectId, ref: Stage4 },
    room_number: { type: String,  },
    room_floor: { type: Number,  },
    branch_id: { type: Schema.Types.ObjectId, ref: Branch5 },
    lessons_quant: { type: Number },
    is_active: { type: Boolean,  }
})

const Group6 = model("group6", group6Schema);
module.exports = { Group6 };