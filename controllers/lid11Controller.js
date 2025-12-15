const { Lid11 } = require("../model/lid11Schema");

const lid11Register = async (req, res) => {
    try {
        const { 
            first_name,
            last_name,
            phone_number,
            lid_stage_id,
            test_date ,
            trial_lesson_date,
            trial_lesson_time ,
            trial_lesson_group_id,
            lid_satus_id,
            cancel_reason_id
         } = req.body;

        const newLid11 = new Lid11({
            first_name,
            last_name,
            phone_number,
            lid_stage_id,
            test_date ,
            trial_lesson_date,
            trial_lesson_time ,
            trial_lesson_group_id,
            lid_satus_id,
            cancel_reason_id
        });

        await newLid11.save();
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

const getLid11 = async (req, res) => {
    try {
        const lid11s = await Lid11.find({});
        res.json({
            success: true,
            message: "Barcha lid ro'yxati olingan",
            innerData: lid11s,
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi lid olishda xatolik yuz berdi",
        });
    }
};

const upsertLid11 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewLid11 = await Lid11.findByIdAndUpdate(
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
            message: updatedOrNewLid11.isNew
                ? "Yangi Lid qo'shildi"
                : "Lid ma'lumotlari yangilandi",
            innerData: updatedOrNewLid11,
        });
    } catch (error) {
        console.error("Lidni yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Lidni yangilashda xatolik yuz berdi",
        });
    }
};

const getLid11ById = async (req, res) => {
    try {
        const lid11Id = req.params.id;

        const lid11 = await Lid11.findById(lid11Id).populate("lid_stage_id trial_lesson_group_id lid_status_id cancel_reason_id");

        if (!lid11) {
            return res.status(404).json({ message: "Lid not found" });
        }
        res.json({ message: "Lid found", lid11 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteLid11 = async (req, res) => {
    try {
        const lid11Id = req.params.id;

        const deletedLid11 = await Lid11.findByIdAndDelete(lid11Id);

        if (!deletedLid11) {
            return res.status(404).json({ message: "Lid not found" });
        }
        res.json({ message: "Lid deleted successfully", deletedLid11 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    lid11Register,
    getLid11,
    upsertLid11,
    getLid11ById,
    deleteLid11,
};
