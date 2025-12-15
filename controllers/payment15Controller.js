const { Payment15 } = require("../model/payment15Schema");

const payment15Register = async (req, res) => {
    try {
        const { 
            student_id,
            payment_last_date,
            payment_date,
            price,
            is_paid,
            total_attent
        } = req.body;

        const newPayment15 = new Payment15({
            student_id,
            payment_last_date,
            payment_date,
            price,
            is_paid,
            total_attent
        });

        await newPayment15.save();
        return res.status(201).json({
            success: true,
            message: "To'lov muvaffaqiyatli ro'yhatdan o'tkazildi",
        });
    } catch (error) {
        console.error("Xato", error);
        return res.status(500).json({
            success: false,
            message: "Server xatosi To'lovni ro'yxatga olishda xatolik yuz berdi",
        });
    }
};

const getPayment15 = async (req, res) => {
    try {
        const payments = await Payment15.find({});
        res.json({
            success: true,
            message: "Barcha to'lovlar ro'yxati olingan",
            innerData: payments,
        });
    } catch (error) {
        console.error("Error fetching payments:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi To'lovlarni olishda xatolik yuz berdi",
        });
    }
};

const upsertPayment15 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewPayment15 = await Payment15.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        res.status(200).json({
            success: true,
            message: updatedOrNewPayment15.isNew
                ? "Yangi to'lov qo'shildi"
                : "To'lov ma'lumotlari yangilandi",
            innerData: updatedOrNewPayment15,
        });
    } catch (error) {
        console.error("To'lovni yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi To'lovni yangilashda xatolik yuz berdi",
        });
    }
};

const getPayment15ById = async (req, res) => {
    try {
        const payment15Id = req.params.id;

        const payment15 = await Payment15.findById(payment15Id).populate("student_id");

        if (!payment15) {
            return res.status(404).json({ message: "To'lov topilmadi" });
        }
        res.json({ message: "To'lov topildi", payment15 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Ichki server xatosi" });
    }
};

const deletePayment15 = async (req, res) => {
    try {
        const payment15Id = req.params.id;

        const deletedPayment15 = await Payment15.findByIdAndDelete(payment15Id);

        if (!deletedPayment15) {
            return res.status(404).json({ message: "To'lov topilmadi" });
        }
        res.json({ message: "To'lov muvaffaqiyatli o'chirildi", deletedPayment15 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Ichki server xatosi" });
    }
};

module.exports = {
    payment15Register,
    getPayment15,
    upsertPayment15,
    getPayment15ById,
    deletePayment15,
};
