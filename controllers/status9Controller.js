const { Status9 } = require("../model/status9Schema");

// status9Register
const status9Register = async (req, res) => {
    try {
        const { 
            status
         } = req.body;

        const newStatus9 = new Status9({
            status,
        });

        await newStatus9.save();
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

// getStatus9
const getStatus9 = async (req, res) => {
    try {
        const status9 = await Status9.find({});
        res.json({
            success: true,
            message: "Barcha status ro'yxati olingan",
            innerData: status9,
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi status olishda xatolik yuz berdi",
        });
    }
};

// upsertStatus9
const upsertStatus9 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewStatus9 = await Status9.findByIdAndUpdate(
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
            message: updatedOrNewStatus9.isNew
                ? "Yangi Status qo'shildi"
                : "Status ma'lumotlari yangilandi",
            innerData: updatedOrNewStatus9,
        });
    } catch (error) {
        console.error("Statusni yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Statusni yangilashda xatolik yuz berdi",
        });
    }
};

// getStatus9ById
const getStatus9ById = async (req, res) => {
    try {
        const status9Id = req.params.id;

        const status9 = await Status9.findById(status9Id);

        if (!status9) {
            return res.status(404).json({ message: "Status not found" });
        }
        res.json({ message: "Status found", status9 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
// deleteStatus9
const deleteStatus9 = async (req, res) => {
    try {
        const status9Id = req.params.id;

        const deletedStatus9 = await Status9.findByIdAndDelete(status9Id);

        if (!deletedStatus9) {
            return res.status(404).json({ message: "Status not found" });
        }
        res.json({ message: "Status deleted successfully", deletedStatus9 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    status9Register,
    getStatus9,
    upsertStatus9,
    getStatus9ById,
    deleteStatus9,
};
