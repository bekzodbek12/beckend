const { StudentLesson14 } = require("../model/studentLesson14Schema");

const studentLesson14Register = async (req, res) => {
    try {
        const { 
            lesson_id,
            student_id,
            is_there,
            reason,
            be_paid
        } = req.body;

        const newStudentLesson14 = new StudentLesson14({
            lesson_id,
            student_id,
            is_there,
            reason,
            be_paid,
        });

        await newStudentLesson14.save();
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

const getStudentLesson14 = async (req, res) => {
    try {
        const students = await StudentLesson14.find({});
        res.json({
            success: true,
            message: "Barcha StudentLesson ro'yxati olingan",
            innerData: students,
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi StudentLesson olishda xatolik yuz berdi",
        });
    }
};

const upsertStudentLesson14 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewStudentLesson14 = await StudentLesson14.findByIdAndUpdate(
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
            message: updatedOrNewStudentLesson14.isNew
                ? "Yangi Student qo'shildi"
                : "Student ma'lumotlari yangilandi",
            innerData: updatedOrNewStudentLesson14,
        });
    } catch (error) {
        console.error("Studentni yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Studentni yangilashda xatolik yuz berdi",
        });
    }
};

const getStudentLesson14ById = async (req, res) => {
    try {
        const studentLesson14Id = req.params.id;

        const studentLesson14 = await StudentLesson14.findById(studentLesson14Id).populate("lesson_id student_id");

        if (!studentLesson14) {
            return res.status(404).json({ message: "StudentLesson not found" });
        }
        res.json({ message: "StudentLesson found", studentLesson14 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteStudentLesson14 = async (req, res) => {
    try {
        const studentLesson14Id = req.params.id;

        const deletedStudentLesson14 = await StudentLesson14.findByIdAndDelete(studentLesson14Id);

        if (!deletedStudentLesson14) {
            return res.status(404).json({ message: "StudentLesson not found" });
        }
        res.json({ message: "StudentLesson deleted successfully", deletedStudentLesson14 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    studentLesson14Register,
    getStudentLesson14,
    upsertStudentLesson14,
    getStudentLesson14ById,
    deleteStudentLesson14,
};


