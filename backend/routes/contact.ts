// @ts-nocheck
const express = require("express");
const Contact = require("../models/Contact");
const Message = require("../models/Message");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// Get contact info (protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    const filter = { siteCode: req.siteCode };
    let contact = await Contact.findOne(filter);
    if (!contact) {
      // Create default data
      contact = new Contact({
        siteCode: req.siteCode,
        heroTitle: "Contact Us",
        heroSubtitle: "Get in touch with us",
        formTitle: "Send Us a Message",
        formDescription:
          "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
        contactInfoTitle: "Contact Information",
        addressTitle: "Address",
        addressText:
          "Gram Panchayat Nandini, Village Nandini, District Nandini, State, PIN 123456",
        phoneTitle: "Phone",
        phoneText: "+91 12345 67890",
        emailTitle: "Email",
        emailText: "info@nandini-grampanchayat.com",
        officeHoursTitle: "Office Hours",
        officeHoursText: "Monday to Friday: 9:00 AM - 5:00 PM",
      });
      await contact.save();
    }
    res.json(contact);
  } catch (error) {
    console.error("Contact route error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Update contact info (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData._id;

    const contact = await Contact.findOneAndUpdate(
      { siteCode: req.siteCode },
      updateData,
      {
        new: true,
        upsert: true,
      },
    );
    res.json(contact);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

// Submit message (public) - supports siteCode query parameter
router.post("/message", async (req, res) => {
  try {
    const { name, email, phone, subject, message, siteCode } = req.body;
    const newMessage = new Message({
      name,
      email,
      phone,
      subject,
      message,
      siteCode: siteCode || "gram-p", // Default to gram-p if not provided
    });
    await newMessage.save();
    res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to send message" });
  }
});

// Get all messages (protected)
router.get("/messages", verifyToken, async (req, res) => {
  try {
    const messages = await Message.find({ siteCode: req.siteCode }).sort({
      createdAt: -1,
    });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Mark message as read (protected)
router.put("/messages/:id/read", verifyToken, async (req, res) => {
  try {
    const message = await Message.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      { isRead: true },
      { new: true },
    );
    if (!message) return res.status(404).json({ message: "Message not found" });
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Delete message (protected)
router.delete("/messages/:id", verifyToken, async (req, res) => {
  try {
    const message = await Message.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!message) return res.status(404).json({ message: "Message not found" });
    res.json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
