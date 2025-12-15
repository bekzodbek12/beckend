const { GroupStuff7 } = require("../model/group_stuff7Schema");
const groupStuff7Register = async (req, res) => {
  try {
    const { group_id, stuff_id } = req.body;

    const newgroupStuff7 = new GroupStuff7({
      group_id,
      stuff_id,
    });
    await newgroupStuff7.save();
    return res.status(201).json({
      success: true,
      message: "Ro'yhatdan o'tish muvaffaqiyatli yakunlandi ",
    });
  } catch (error) {
    console.error("Xato", error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi Ro'yxatdan o'tish jarayonida xatolik yuz berdi",
    });
  }
};

const getGroupStuff7 = async (req, res) => {
  try {
    const groupStuff7 = await GroupStuff7.find({});
    res.json({
      success: true,
      message: "Barcha group_stuff ro'yxati olingan",
      innerData: groupStuff7,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi group_stuff olishda xatolik yuz berdi",
    });
  }
};

const upsertGroupStuff7 = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check if document exists before update
    const existingDoc = await GroupStuff7.findById(id);
    const isNew = !existingDoc;

    const updatedOrNewGroupStuff7 = await GroupStuff7.findByIdAndUpdate(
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
      message: isNew
        ? "Yangi GroupStuff7 qo'shildi"
        : "GroupStuff7 ma'lumotlari yangilandi",
      innerData: updatedOrNewGroupStuff7,
    });
  } catch (error) {
    console.error("group_stuff yaratish/yangilashshda xatolik:", error);
    res.status(500).json({
      success: false,
      message:
        "Server xatosi group_stuff yaratish/yangilashda xatolik yuz berdi",
    });
  }
};

const getGroupStuff7ById = async (req, res) => {
  try {
    const groupStuff7Id = req.params.id;

    const groupStuff7 = await GroupStuff7.findById(groupStuff7Id)
      .populate("group_id")
      .populate("stuff_id");

    if (!groupStuff7) {
      return res.status(404).json({ message: "Group_stuff not found" });
    }
    res.json({ message: "Group_stuff found", groupStuff7 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteGroupStuff7 = async (req, res) => {
  try {
    const groupStuff7Id = req.params.id;

    const deletedGroupStuff7 = await GroupStuff7.findByIdAndDelete(
      groupStuff7Id
    );

    if (!deletedGroupStuff7) {
      return res.status(404).json({ message: "Group_stuff not found" });
    }
    res.json({ message: "Group_stuff delete successfully", deletedGroupStuff7 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = {
  groupStuff7Register,
  getGroupStuff7,
  upsertGroupStuff7,
  getGroupStuff7ById,
  deleteGroupStuff7,
};
