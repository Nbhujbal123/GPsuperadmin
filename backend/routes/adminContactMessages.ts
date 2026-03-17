// @ts-nocheck
const express = require("express");
const AdminContactMessage = require("../models/AdminContactMessage");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// GET all contact messages
router.get("/", verifyToken, async (req, res) => {
  try {
    const messages = await AdminContactMessage.find({
      siteCode: req.siteCode,
    });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE message
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const message = await AdminContactMessage.findOneAndDelete({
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
