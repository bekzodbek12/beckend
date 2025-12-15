const { StudentGroup13 } = require("../model/studentGroup13Schema");

const studentGroup13Register = async (req, res) => {
    try {
        const { 
            studentId,
            groupId
        } = req.body;

        const newStudentGroup13 = new StudentGroup13({
            studentId,
            groupId
        });

        await newStudentGroup13.save();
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

const getStudentGroup13 = async (req, res) => {
    try {
        const students = await StudentGroup13.find({});
        res.json({
            success: true,
            message: "Barcha student_group ro'yxati olingan",
            innerData: students,
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi student_group olishda xatolik yuz berdi",
        });
    }
};

const upsertStudentGroup13 = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedOrNewStudentGroup13 = await StudentGroup13.findByIdAndUpdate(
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
            message: updatedOrNewStudentGroup13.isNew
                ? "Yangi Student qo'shildi"
                : "Student ma'lumotlari yangilandi",
            innerData: updatedOrNewStudentGroup13,
        });
    } catch (error) {
        console.error("Studentni yangilashda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi Studentni yangilashda xatolik yuz berdi",
        });
    }
};

const getStudentGroup13ById = async (req, res) => {
    try {
        const studentGroup13Id = req.params.id;

        const studentGroup13 = await StudentGroup13.findById(studentGroup13Id).populate("studentId groupId");

        if (!studentGroup13) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student found", studentGroup13 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteStudentGroup13 = async (req, res) => {
    try {
        const studentGroup13Id = req.params.id;

        const deletedStudentGroup13 = await StudentGroup13.findByIdAndDelete(studentGroup13Id);

        if (!deletedStudentGroup13) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully", deletedStudentGroup13 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    studentGroup13Register,
    getStudentGroup13,
    upsertStudentGroup13,
    getStudentGroup13ById,
    deleteStudentGroup13,
};
