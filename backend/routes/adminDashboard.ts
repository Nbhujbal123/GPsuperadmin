// @ts-nocheck
const express = require("express");
const AdminScheme = require("../models/AdminScheme");
const AdminNotice = require("../models/AdminNotice");
const AdminGallery = require("../models/AdminGallery");
const AdminContactMessage = require("../models/AdminContactMessage");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// GET dashboard counts
router.get("/", verifyToken, async (req, res) => {
  try {
    const [schemesCount, noticesCount, galleryCount, messagesCount] =
      await Promise.all([
        AdminScheme.countDocuments({ siteCode: req.siteCode }),
        AdminNotice.countDocuments({ siteCode: req.siteCode }),
        AdminGallery.countDocuments({ siteCode: req.siteCode }),
        AdminContactMessage.countDocuments({ siteCode: req.siteCode }),
      ]);
    res.json({
      totalSchemes: schemesCount,
      totalNotices: noticesCount,
      totalGalleryImages: galleryCount,
      totalContactMessages: messagesCount,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
