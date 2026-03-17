// @ts-nocheck
const express = require("express");
const multer = require("multer");
const path = require("path");
const OfficeBearers = require("../models/OfficeBearers");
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

// Get office bearers (protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    const filter = { siteCode: req.siteCode };
    let bearers = await OfficeBearers.findOne(filter);
    if (!bearers) {
      // Create default data if none exists
      bearers = new OfficeBearers({
        siteCode: req.siteCode,
        bearers: [
          {
            title: "Sarpanch",
            name: "John Doe",
            contact: "+91 9876543210",
            email: "sarpanch@tandgaon.com",
            image: "/assets/images/about-sarpanch.jpeg",
          },
          {
            title: "Deputy Sarpanch",
            name: "Jane Smith",
            contact: "+91 9876543211",
            email: "deputy@tandgaon.com",
            image: "/assets/images/about-deupy-sar.png",
          },
          {
            title: "Gram Sevak",
            name: "Bob Johnson",
            contact: "+91 9876543212",
            email: "gramsevak@tandgaon.com",
            image: "/assets/images/about-gram-sevak.png",
          },
          {
            title: "Village Officer",
            name: "Alice Brown",
            contact: "+91 9876543213",
            email: "officer@tandgaon.com",
            image: "/assets/images/About-administrative.png",
          },
        ],
      });
      await bearers.save();
    }
    res.json(bearers);
  } catch (error) {
    console.error("OfficeBearers route error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Upload image (protected)
router.post(
  "/upload",
  verifyToken,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file)
        return res.status(400).json({ message: "No image uploaded" });
      res.json({ imageUrl: `/uploads/${req.file.filename}` });
    } catch (error) {
      res.status(500).json({ message: "Upload failed" });
    }
  }
);

// Update office bearers (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    const bearers = await OfficeBearers.findOneAndUpdate(
      { siteCode: req.siteCode },
      req.body,
      {
        new: true,
        upsert: true,
      }
    );
    res.json(bearers);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
