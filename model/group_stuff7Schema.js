const { Schema, model } = require("mongoose")
const { Group6 } = require("./group6Schema")
const { Stuff2 } = require("./stuff2schema")
    
const groupStuff7Schema = new Schema ({
    group_id: { type: Schema.Types.ObjectId, ref: Group6 },
    stuff_id:  { type: Schema.Types.ObjectId, ref: Stuff2 }
})

const GroupStuff7 = model("groupStuff7", groupStuff7Schema);
module.exports = { GroupStuff7 };