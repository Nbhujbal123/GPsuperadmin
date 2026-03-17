// @ts-nocheck
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Media = require("../models/Media");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Get all media (protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    const filter = { siteCode: req.siteCode };
    const media = await Media.find(filter).sort({ createdAt: -1 });
    res.json(media);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Upload file (protected)
router.post("/upload", verifyToken, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const type = req.file.mimetype.startsWith("image/") ? "image" : "pdf";
    const media = new Media({
      name: req.file.originalname,
      url: `/uploads/${req.file.filename}`,
      type,
      siteCode: req.siteCode,
    });
    await media.save();
    res.status(201).json(media);
  } catch (error) {
    res.status(500).json({ message: "Upload failed" });
  }
});

// Delete media (protected)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const media = await Media.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!media) return res.status(404).json({ message: "Media not found" });
    // Delete file from filesystem
    const filename = media.url.split("/")[2];
    fs.unlink(`uploads/${filename}`, (err) => {
      if (err) console.error("Error deleting file:", err);
    });
    res.json({ message: "Media deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
