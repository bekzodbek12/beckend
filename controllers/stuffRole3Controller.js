const { StuffRole3 } = require("../model/stuffRole3Schema");

const stuffRole3Register = async (req, res) => {
  try {
    const { stuff_id, role_id } = req.body;

    const newStuffRole3 = new StuffRole3({
      stuff_id,
      role_id,
    });
    await newStuffRole3.save();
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

const getStuffRole3 = async (req, res) => {
  try {
    const stuffRole3 = await StuffRole3.find({});
    res.json({
      success: true,
      message: "Barcha SruffRole ro'yxati olingan",
      data: stuffRole3,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi StuffRole olishda xatolik yuz berdi",
    });
  }
};

const upsertStuffRole3 = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedOrNewStuffRole3 = await StuffRole3.findByIdAndUpdate(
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
      message: updatedOrNewStuffRole3.isNew
        ? "Yangi StuffRole qo'shildi"
        : "StuffRole ma'lumotlari yangilandi",
      innerData: updatedOrNewStuffRole3,
    });
  } catch (error) {
    console.error("StuffRole yaratish/yangilashda xatolik:", error);
    res.status(500).json({
      success: false,
      message:
        "Server xatosi StuffRole yaratish/yangilashda xatolik yuz berdi",
    });
  }
};

const getStuffRole3ById = async (req, res) => {
  try {
    const stuffRole3Id = req.params.id;

    const stuffRole3 = await StuffRole3.findById(stuffRole3Id).populate(
      "role_id stuff_id"
    );

    if (!stuffRole3) {
      return res.status(404).json({ message: "StuffRole not found" });
    }
    res.json({ message: "StuffRole found", stuffRole3 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteStuffRole3 = async (req, res) => {
  try {
    const stuffRole3Id = req.params.id;

    const deletedStuffRole3 = await Stuff2.findByIdAndDelete(stuffRole3Id);

    if (!deletedStuffRole3) {
      return res.status(404).json({ message: "StuffRole not found" });
    }
    res.json({ message: "StuffRole deleted successfully", deletedStuffRole3 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  stuffRole3Register,
  getStuffRole3,
  upsertStuffRole3,
  getStuffRole3ById,
  deleteStuffRole3,
};
