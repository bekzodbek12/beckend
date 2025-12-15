const { Schema, model } = require("mongoose")
const { Role1 } = require("./role1Schema")
const { Stuff2 } = require("./stuff2schema")

const stuffRole3 = new Schema ({
    role_id: { type: Schema.Types.ObjectId, ref: Role1 },
    stuff_id:  { type: Schema.Types.ObjectId, ref: Stuff2 }
})

const StuffRole3 = model("stuffRole3", stuffRole3, );
module.exports = { StuffRole3 };