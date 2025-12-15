const { Branch5 } = require("../model/branch5Schema");
const branch5Register = async (req, res) => {
  try {
    const { name, adress, call_number } = req.body;

    const newBranch5 = new Branch5({
      name,
      adress,
      call_number,
    });
    await newBranch5.save();
    return res.status(201).json({
      succes: true,
      message: "Ro'yhatdan o'tish muvaffaqiyatli yakunlandi ",
    });
  } catch (error) {
    console.error("Xato", error);
    return res.status(500).json({
      succes: false,
      message: "Server xatosi Ro'yxatdan o'tish jarayonida xatolik yuz berdi",
    });
  }
};

const getBranch5 = async (req, res) => {
  try {
    const branch5 = await Branch5.find({});
    res.json({
      succes: true,
      message: "Barcha branch ro'yxati olingan",
      innerData: branch5,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      succes: false,
      message: "Server xatosi branch olishda xatolik yuz berdi",
    });
  }
};

const upsertBranch5 = async (req, res) => {
  try {
    const { name } = req.params;
    const updates = req.body;

    const updatedOrNewBranch5 = await Branch5.findByIdAndUpdate(name, updates, {
      new: true,
      upsert: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: updatedOrNewBranch5.isNew
        ? "Yangi Role qo'shildi"
        : "Role ma'lumotlari yangilandi",
      innerData: updatedOrNewBranch5,
    });
  } catch (error) {
    console.error("branch yaratish/yangilashshda xatolik:", error);
    res.status(500).json({
      success: false,
      message:
        "Server xatosi branch yaratish/yangilashda xatolik yuz berdi",
    });
  }
};

const getBranch5ById = async (req, res) => {
  try {
    const branch5Id = req.params.id;

    const branch5 = await Branch5.findById(branch5Id);

    if (!branch5) {
      return res.status(404).json({ message: "Branch not found" });
    }
    res.json({ message: "Branch found", branch5 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteBranch5 = async (req, res) => {
  try {
    const branch5Id = req.params.id;

    const deletedBranch5 = await Branch5.findByIdAndDelete(branch5Id);

    if (!deleteBranch5) {
      return res.status(404).json({ message: "Branch not found" });
    }
    res.json({ message: "Branch delete sucsesfully", deletedBranch5 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = {
  branch5Register,
  getBranch5,
  upsertBranch5,
  getBranch5ById,
  deleteBranch5,
};
