// @ts-nocheck
const express = require("express");
const multer = require("multer");
const path = require("path");
const WardMembers = require("../models/WardMembers");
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

// Get ward members (protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    let members = await WardMembers.findOne({ siteCode: req.siteCode });
    if (!members) {
      // Create default data if none exists
      members = new WardMembers({
        siteCode: req.siteCode,
        members: [
          {
            ward: "Ward 1",
            name: "Member One",
            contact: "+91 9876543214",
            email: "ward1@tandgaon.com",
            image: "/assets/images/Ward-1.png",
          },
          {
            ward: "Ward 2",
            name: "Member Two",
            contact: "+91 9876543215",
            email: "ward2@tandgaon.com",
            image: "/assets/images/ward-2.jpeg",
          },
          {
            ward: "Ward 3",
            name: "Member Three",
            contact: "+91 9876543216",
            email: "ward3@tandgaon.com",
            image: "/assets/images/ward-3.png",
          },
          {
            ward: "Ward 4",
            name: "Member Four",
            contact: "+91 9876543217",
            email: "ward4@tandgaon.com",
            image: "/assets/images/ward-4.jpeg",
          },
          {
            ward: "Ward 5",
            name: "Member Five",
            contact: "+91 9876543218",
            email: "ward5@tandgaon.com",
            image: "/assets/images/ward-5.png",
          },
        ],
      });
      await members.save();
    }
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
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

// Update ward members (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    const members = await WardMembers.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
    });
    res.json(members);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
