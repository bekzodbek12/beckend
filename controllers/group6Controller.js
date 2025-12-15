const { Group6 } = require("../model/group6Schema");
const group6Register = async (req, res) => {
    try{
        const {
          group_name,
          lesson_start_time,
          lesson_continuous,
          lesson_week_day,
          group_stage_id,
          room_number,
          room_floor,
          branch_id,
          lessons_quant,
          is_active 
        } = req.body;
       
            const newGroup6 = new Group6({
                group_name,
                lesson_start_time,
                lesson_continuous,
                lesson_week_day,
                group_stage_id,
                room_number,
                room_floor,
                branch_id,
                lessons_quant,
                is_active
            });
            await newGroup6.save ( );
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

const getGroup6 = async (req, res) => {
    try{
        const group6 = await Group6.find({});
        res.json({
            succes: true,
            message: "Barcha group6 ro'yxati olingan",
            innerData: group6,
        });
    } catch (error) {
        console.error("Error fetching users:" , error);
        res.status(500).json({
        succes: false,
        message:"Server xatosi group6 olishda xatolik yuz berdi", 
        }) 
    }
}

const upsertGroup6 = async (req, res) => {
    try {
        const { id } = req.params; 
        const updates = req.body; 

        const updatedOrNewGroup6 = await Group6.findByIdAndUpdate(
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
            message: updatedOrNewGroup6.isNew
                ? "Yangi Role qo'shildi"
                : "Role ma'lumotlari yangilandi",
            innerData: updatedOrNewGroup6,
        });
    } catch (error) {
        console.error("Group6 yaratish/yangilashshda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi group6 yaratish/yangilashda xatolik yuz berdi",
        });
    }
};

const getGroup6ById = async (req, res) => {
    try{
        const group6Id = req.params.id;

        const group6 = await Group6.findById(group6Id).populate("group_stage_idint branch_id");

        if (!group6) {
            return res.status(404).json({ message: "group not found"});
        }
        res.json({ message: "Group found" , group6});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error"})
    }
};

const  deleteGroup6 = async (req, res) => {
    try{
        const group6Id = req.params.id;

        const deletedGroup6 = await Group6.findByIdAndDelete(group6Id);

        if (!deleteGroup6) {
            return res.status(404).json({ message: "Group not found"});
        }
        res.json({ message: "Group delete sucsesfully", deletedGroup6 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error"})
    }
};
module.exports = {
    group6Register,
    getGroup6,
    upsertGroup6,
    getGroup6ById, 
    deleteGroup6
};