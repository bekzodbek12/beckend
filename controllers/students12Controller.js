const { Students12 } = require("../model/students12Schema");

const students12Register = async (req, res) => {
    try {
        const { 
            first_name,
            adress,
            call_number,
            last_name
        } = req.body;

        const newStudents12 = new Students12({
            first_name,
            adress,
            call_number,
            last_name
        });

        await newStudents12.save();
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

const getStudents12 = async (req, res) => {
    try {
        const students = await Students12.find({});
        res.json({
            success: true,
            message: "Barcha studentlar ro'yxati olingan",
            innerData: students,
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi studentlar olishda xatolik yuz berdi",
        });
    }
};

const upsertStudents12 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewStudents12 = await Students12.findByIdAndUpdate(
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
            message: updatedOrNewStudents12.isNew
                ? "Yangi Student qo'shildi"
                : "Student ma'lumotlari yangilandi",
            innerData: updatedOrNewStudents12,
        });
    } catch (error) {
        console.error("Studentni yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Studentni yangilashda xatolik yuz berdi",
        });
    }
};

const getStudents12ById = async (req, res) => {
    try {
        const students12Id = req.params.id;

        const students12 = await Students12.findById(students12Id);

        if (!students12) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student found", students12 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteStudents12 = async (req, res) => {
    try {
        const students12Id = req.params.id;

        const deletedStudents12 = await Students12.findByIdAndDelete(students12Id);

        if (!deletedStudents12) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully", deletedStudents12 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    students12Register,
    getStudents12,
    upsertStudents12,
    getStudents12ById,
    deleteStudents12,
};
