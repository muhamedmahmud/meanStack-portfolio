const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// @desc Create new contact message
// @route POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = new Contact({ name, email, message });
    await contact.save();
    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// @desc Get all contact messages
// @route GET /api/contact
router.get("/", async (req, res) => {
  try {
    const messages = await Contact.find();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
