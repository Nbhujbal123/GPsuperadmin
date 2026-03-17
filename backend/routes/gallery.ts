// @ts-nocheck
const express = require("express");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const Gallery = require("../models/Gallery");
const verifyToken = require("../middleware/auth");
const router = express.Router();

const resolveSiteCode = (req) => {
  let siteCode = req.query?.siteCode;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    try {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "your-secret-key",
      );
      if (decoded?.siteCode) {
        siteCode = decoded.siteCode;
      }
    } catch (error) {
      // Ignore invalid token for public route and fallback to query/default siteCode
    }
  }

  return siteCode || "gram-p";
};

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

  },
  
);

// Get all gallery items (public) - supports siteCode query parameter
router.get("/", async (req, res) => {
  try {
    const siteCode = resolveSiteCode(req);
    const filter = { siteCode };
    const gallery = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json(gallery);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Create gallery item (protected)
router.post("/", verifyToken, async (req, res) => {
  try {
    const galleryItem = new Gallery({
      ...req.body,
      siteCode: req.siteCode,
    });
    await galleryItem.save();
    res.status(201).json(galleryItem);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

// Update gallery item (protected)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const galleryItem = await Gallery.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      req.body,
      {
        new: true,
      },
    );
    if (!galleryItem)
      return res.status(404).json({ message: "Gallery item not found" });
    res.json(galleryItem);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

// Delete gallery item (protected)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const galleryItem = await Gallery.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!galleryItem)
      return res.status(404).json({ message: "Gallery item not found" });
    res.json({ message: "Gallery item deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
