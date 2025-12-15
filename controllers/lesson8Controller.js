const { Lesson8 } = require("../model/lesson8Schema");
const lesson8Register = async (req, res) => {
    try{
        const {
           lesson_theme,
           lesson_number,
           group_id,
           lesson_date
        } = req.body;
       
            const newLesson8 = new Lesson8({
           lesson_theme,
           lesson_number,
           group_id,
           lesson_date
            });
            await newLesson8.save ( );
            return res.status(201).json({
                succes: true,
                message:"Ro'yhatdan o'tish muvaffaqiyatli yakunlandi "
            })
        
    } catch (error) {
        console.error("Xato" , error)
        return res.status(500).json({
            succes:false,
            message: "Server xatosi Ro'yxatdan o'tish jarayonida xatolik yuz berdi"
        })
    
    }
};

const getLesson8 = async (req, res) => {
    try{
        const lesson8 = await Lesson8.find({});
        res.json({
            succes: true,
            message: "Barcha lesson8 ro'yxati olingan",
            innerData: lesson8,
        });
    } catch (error) {
        console.error("Error fetching users:" , error);
        res.status(500).json({
        succes: false,
        message:"Server xatosi lesson8 olishda xatolik yuz berdi", 
        }) 
    }
}

const upsertLesson8 = async (req, res) => {
    try {
        const { id } = req.params; 
        const updates = req.body; 

        const updatedOrNewLesson8 = await Lesson8.findByIdAndUpdate(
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
            message: updatedOrNewLesson8.isNew
                ? "Yangi Role qo'shildi"
                : "Role ma'lumotlari yangilandi",
            innerData: updatedOrNewLesson8,
        });
    } catch (error) {
        console.error("lesson8 yaratish/yangilashshda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi lesson8 yaratish/yangilashda xatolik yuz berdi",
        });
    }
};

const getLesson8ById = async (req, res) => {
    try{
        const lesson8Id = req.params.id;

        const lesson8 = await Lesson8.findById(lesson8Id).populate("group_id");

        if (!lesson8) {
            return res.status(404).json({ message: "Lesson not found"});
        }
        res.json({ message: "Lesson found" , lesson8});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error"})
    }
};

const  deleteLesson8 = async (req, res) => {
    try{
        const lesson8Id = req.params.id;

        const deletedLesson8 = await Lesson8.findByIdAndDelete(lesson8Id);

        if (!deleteLesson8) {
            return res.status(404).json({ message: "Lesson not found"});
        }
        res.json({ message: "Lesson delete sucsesfully", deletedLesson8 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error"})
    }
};
module.exports = {
    lesson8Register,
    getLesson8,
    upsertLesson8,
    getLesson8ById, 
    deleteLesson8
};