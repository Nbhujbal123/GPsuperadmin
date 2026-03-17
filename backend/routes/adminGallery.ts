// @ts-nocheck
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const AdminGallery = require("../models/AdminGallery");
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

// GET all gallery images - Fetch only where siteCode === req.siteCode
router.get("/", verifyToken, async (req, res) => {
  try {
    console.log("Fetching gallery images for siteCode:", req.siteCode);
    const images = await AdminGallery.find({ siteCode: req.siteCode });
    console.log("Found images:", images.length);
    res.json(images);
  } catch (error) {
    console.error("Error fetching gallery images:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST upload image - Never accept siteCode from frontend, always use req.siteCode
router.post("/", verifyToken, upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  console.log("Uploading image:", {
    filename: req.file.filename,
    siteCode: req.siteCode,
  });
  try {
    const image = new AdminGallery({
      image: req.file.filename,
      siteCode: req.siteCode, // Always use req.siteCode from JWT
    });
    await image.save();
    console.log("Image saved successfully:", image);
    res.status(201).json(image);
  } catch (error) {
    console.error("Error uploading image:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// DELETE image
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const image = await AdminGallery.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!image) return res.status(404).json({ message: "Image not found" });
    // Delete file from uploads
    fs.unlink(path.join(__dirname, "../uploads", image.image), (err) => {
      if (err) console.log("Error deleting file:", err);
    });
    res.json({ message: "Image deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
