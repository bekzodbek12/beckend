const { Stuff2 } = require("../model/stuff2schema");

const stuff2Register = async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            phone_number,
            login,
            is_active
        } = req.body;

        const newStuff2 = new Stuff2({
            first_name,
            last_name,
            phone_number,
            login,
            is_active
        });
        await newStuff2.save();
        return res.status(201).json({
            success: true,
            message: "Ro'yhatdan o'tish muvaffaqiyatli yakunlandi"
        });

    } catch (error) {
        console.error("Xato", error);
        return res.status(500).json({
            success: false,
            message: "Server xatosi Ro'yxatdan o'tish jarayonida xatolik yuz berdi"
        });
    }
};

const getStuff2 = async (req, res) => {
    try {
        const stuff2 = await Stuff2.find({});
        res.json({
            success: true,
            message: "Barcha stuff ro'yxati olingan",
            data: stuff2,
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi stuff olishda xatolik yuz berdi",
        });
    }
};

const upsertStuff2 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewStuff2 = await Stuff2.findByIdAndUpdate(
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
            message: updatedOrNewStuff2.isNew
                ? "Yangi foydalanuvchi qo'shildi"
                : "Foydalanuvchi ma'lumotlari yangilandi",
            innerData: updatedOrNewStuff2,
        });
    } catch (error) {
        console.error("Foydalanuvchini yaratish/yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Foydalanuvchini yaratish/yangilashda xatolik yuz berdi",
        });
    }
};

const getStuff2ById = async (req, res) => {
    try {
        const stuff2Id = req.params.id;

        const stuff2 = await Stuff2.findById(stuff2Id);

        if (!stuff2) {
            return res.status(404).json({ message: "Stuff not found" });
        }
        res.json({ message: "Stuff found", stuff2 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteStuff2 = async (req, res) => {
    try {
        const stuff2Id = req.params.id;

        const deletedStuff2 = await Stuff2.findByIdAndDelete(stuff2Id);

        if (!deletedStuff2) {
            return res.status(404).json({ message: "Stuff not found" });
        }
        res.json({ message: "Stuff deleted successfully", deletedStuff2 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    stuff2Register,
    getStuff2,
    upsertStuff2,
    getStuff2ById,
    deleteStuff2,
};
