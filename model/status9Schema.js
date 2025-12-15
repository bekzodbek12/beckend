const { Schema, model } = require("mongoose")


const status9Schema = new Schema ({
status: { type: String, required: true, trim: true }
})

const Status9 = model("status9", status9Schema);
module.exports = { Status9 };