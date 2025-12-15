const { Role1 } = require("../model/role1Schema.js");
const role1Register = async (req, res) => {
    try{
        const {
            name
        } = req.body;
       
            const newRole1 = new Role1({
                name
            });
            await newRole1.save ( );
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

const getRole1 = async (req, res) => {
    try{
        const role1 = await Role1.find({});
        res.json({
            succes: true,
            message: "Barcha role ro'yxati olingan",
            innerData: role1,
        });
    } catch (error) {
        console.error("Error fetching users:" , error);
        res.status(500).json({
        succes: false,
        message:"Server xatosi role olishda xatolik yuz berdi", 
        }) 
    }
}

const upsertRole1 = async (req, res) => {
    try {
        const { id } = req.params; 
        const updates = req.body; 

        const updatedOrNewRole1 = await Role1.findByIdAndUpdate(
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
            message: updatedOrNewRole1.isNew
                ? "Yangi Role qo'shildi"
                : "Role ma'lumotlari yangilandi",
            innerData: updatedOrNewRole1,
        });
    } catch (error) {
        console.error("Role yaratish/yangilashshda xatolik:", error);
        res.status(500).json({
            success: false,
            message: "Server xatosi role yaratish/yangilashda xatolik yuz berdi",
        });
    }
};

const getRole1ById = async (req, res) => {
    try{
        const role1Id = req.params.id;

        const role1 = await Role1.findById(role1Id);

        if (!role1) {
            return res.status(404).json({ message: "Role not found"});
        }
        res.json({ message: "Role found" , role1});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error"})
    }
};

const  deleteRole1 = async (req, res) => {
    try{
        const role1Id = req.params.id;

        const deletedRole1 = await Role1.findByIdAndDelete(role1Id);

        if (!deleteRole1) {
            return res.status(404).json({ message: "Role not found"});
        }
        res.json({ message: "Role delete sucsesfully", deletedRole1 });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error"})
    }
};
module.exports = {
    role1Register,
    getRole1,
    upsertRole1,
    getRole1ById, 
    deleteRole1,
};