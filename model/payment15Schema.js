const { Schema, model } = require("mongoose");
const { Students12 } = require("./students12Schema");


const payment15Schema = new Schema ({
    student_id: { type: Schema.Types.ObjectId, ref: Students12},
    payment_last_date: { type: Date },
    payment_date: { type: Date },
    price: { type: Number},
    is_paid: { type: Boolean},
    total_attent: { type: Number}
})

const Payment15 = model("payment15", payment15Schema);
module.exports = { Payment15 };