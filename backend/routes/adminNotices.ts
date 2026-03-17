// @ts-nocheck
const express = require("express");
const Notice = require("../models/Notice");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// GET all notices
router.get("/", verifyToken, async (req, res) => {
  try {
    console.log(
      "Fetching notices from public collection for siteCode:",
      req.siteCode,
    );
    const notices = await Notice.find({ siteCode: req.siteCode });
    console.log("Found notices:", notices.length);
    res.json(notices);
  } catch (error) {
    console.error("Error fetching notices:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST create notice - Save to public notices collection with siteCode
router.post("/", verifyToken, async (req, res) => {
  const { title, description, date, pdf } = req.body;
  console.log("Creating notice in public collection with siteCode:", {
    title,
    description,
    date,
    pdf,
    siteCode: req.siteCode,
  });
  try {
    const notice = new Notice({
      title,
      description,
      date: new Date(date),
      pdf,
      siteCode: req.siteCode, // Add siteCode from JWT token
    });
    await notice.save();
    console.log("Notice saved successfully to public collection:", notice);
    res.status(201).json(notice);
  } catch (error) {
    console.error("Error creating notice:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// PUT update notice
router.put("/:id", verifyToken, async (req, res) => {
  const { title, description, date, pdf } = req.body;
  try {
    const notice = await Notice.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      { title, description, date, pdf },
      { new: true },
    );
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE notice
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const notice = await Notice.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json({ message: "Notice deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
