const { Stage4 } = require("../model/stage4Schema");
const stage4Register = async (req, res) => {
  try {
    const { name } = req.body;

    const newStage4 = new Stage4({
      name,
    });
    await newStage4.save();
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

const getStage4 = async (req, res) => {
  try {
    const stage4 = await Stage4.find({});
    res.json({
      succes: true,
      message: "Barcha stagelar ro'yxati olingan",
      innerData: stage4,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      succes: false,
      message: "Server xatosi stagelar olishda xatolik yuz berdi",
    });
  }
};

const upsertStage4 = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedOrNewStage4 = await Stage4.findByIdAndUpdate(id, updates, {
      new: true,
      upsert: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: updatedOrNewStage4.isNew
        ? "Yangi Role qo'shildi"
        : "Role ma'lumotlari yangilandi",
      innerData: updatedOrNewStage4,
    });
  } catch (error) {
    console.error("stagelar yaratish/yangilashshda xatolik:", error);
    res.status(500).json({
      success: false,
      message:
        "Server xatosi stagelar yaratish/yangilashda xatolik yuz berdi",
    });
  }
};

const getStage4ById = async (req, res) => {
  try {
    const stage4Id = req.params.id;

    const stage4 = await Stage4.findById(stage4Id);

    if (!stage4) {
      return res.status(404).json({ message: "Stage not found" });
    }
    res.json({ message: "Stage found", stage4 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteStage4 = async (req, res) => {
  try {
    const stage4Id = req.params.id;

    const deletedStage4 = await Stage4.findByIdAndDelete(stage4Id);

    if (!deletedStage4) {
      return res.status(404).json({ message: "Stage not found" });
    }
    res.json({ message: "Stage delete sucsesfully", deletedStage4 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = {
  stage4Register,
  getStage4,
  upsertStage4,
  getStage4ById,
  deleteStage4,
};
