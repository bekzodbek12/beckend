const { Schema, model } = require("mongoose")


const reason10Schema = new Schema ({
 reason_lid: { type: String}
})

const Reason10 = model("reason10", reason10Schema);
module.exports = { Reason10 };