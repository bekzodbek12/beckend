const { Schema, model } = require("mongoose")


const students12Schema = new Schema ({
    first_name: { type: String, required: true, trim: true },
    adress: { type: String, required: true },
    last_name: {type: String, required: true},
    call_number: { type: String, required: true }
})

const Students12 = model("students12", students12Schema, );
module.exports = { Students12 };