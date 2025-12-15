const { Reason10 } = require("../model/reason10Schema");

const reason10Register = async (req, res) => {
    try {
        const { reason_lid } = req.body;

        const newReason10 = new Reason10({
            reason_lid,
        });

        await newReason10.save();
        return res.status(201).json({
            success: true,
            message: "Ro'yhatdan o'tish muvaffaqiyatli yakunlandi",
        });
    } catch (error) {
        console.error("Xato", error);
        return res.status(500).json({
            success: false,
            message: "Server xatosi Ro'yxatdan o'tish jarayonida xatolik yuz berdi",
        });
    }
};

const getReason10 = async (req, res) => {
    try {
        const reasons = await Reason10.find({});
        res.json({
            success: true,
            message: "Barcha reason ro'yxati olingan",
            innerData: reasons,
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Foydalanuvchilarni olishda xatolik yuz berdi",
        });
    }
};

const upsertReason10 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewReason10 = await Reason10.findByIdAndUpdate(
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
            message: updatedOrNewReason10.isNew
                ? "Yangi Reason qo'shildi"
                : "Reason ma'lumotlari yangilandi",
            innerData: updatedOrNewReason10,
        });
    } catch (error) {
        console.error("Reasonni yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Reasonni yangilashda xatolik yuz berdi",
        });
    }
};

const getReason10ById = async (req, res) => {
    try {
        const reason10Id = req.params.id;

        const reason10 = await Reason10.findById(reason10Id);

        if (!reason10) {
            return res.status(404).json({ message: "Reason not found" });
        }
        res.json({ message: "Reason found", reason10 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteReason10 = async (req, res) => {
    try {
        const reason10Id = req.params.id;

        const deletedReason10 = await Reason10.findByIdAndDelete(reason10Id);

        if (!deletedReason10) {
            return res.status(404).json({ message: "Reason not found" });
        }
        res.json({ message: "Reason deleted successfully", deletedReason10 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    reason10Register,
    getReason10,
    upsertReason10,
    getReason10ById,
    deleteReason10,
};
