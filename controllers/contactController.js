const { Contact } = require("../models/ContactModel");

// POST /contact → create new contact
const createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const newContact = await Contact.create({ name, email, phone, message });
    res.status(201).json({
      success: true,
      message: "Message saved successfully",
      data: newContact,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// GET /contact → fetch all contact submissions
const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// Export controllers
module.exports = {
  createContact,
  getAllContacts,
};
