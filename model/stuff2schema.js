const { Schema, model } = require("mongoose")


const stuff2Schema = new Schema ({
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    phone_number: { type: String, required: true },
    login: {type: String, required: true},
    parol: String,
    is_active: { type: Boolean,}
})

const Stuff2 = model("stuff2", stuff2Schema);
module.exports = { Stuff2 };