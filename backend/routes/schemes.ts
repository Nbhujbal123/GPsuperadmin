// @ts-nocheck
const express = require("express");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const Schemes = require("../models/Schemes");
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

// Get schemes (public) - supports siteCode query parameter
router.get("/", async (req, res) => {
  try {
    const siteCode = resolveSiteCode(req);
    const filter = { siteCode };
    let schemes = await Schemes.findOne(filter);
    if (!schemes) {
      // Create default data
      schemes = new Schemes({
        siteCode,
        heroTitle: "Schemes",
        heroSubtitle: "Government schemes for village development",
        projectsTitle: "Projects",
        ongoingTab: "Ongoing",
        completedTab: "Completed",
        plannedTab: "Planned",
        ongoingProjects: [
          {
            title: "Road Construction",
            description: "Building new roads in the village",
            status: "Ongoing",
          },
          {
            title: "Water Pipeline",
            description: "Installing water supply pipelines",
            status: "Ongoing",
          },
          {
            title: "Community Hall",
            description: "Constructing a new community hall",
            status: "Ongoing",
          },
        ],
        completedProjects: [
          {
            title: "Solar Lights",
            description: "Installation of solar street lights",
            status: "Completed",
          },
          {
            title: "Anganwadi",
            description: "Upgradation of Anganwadi center",
            status: "Completed",
          },
          {
            title: "Drainage System",
            description: "Improvement of drainage system",
            status: "Completed",
          },
        ],
        plannedProjects: [
          {
            title: "School Upgrade",
            description: "Upgrading the village school",
            status: "Planned",
          },
          {
            title: "Digital Village",
            description: "Implementing digital infrastructure",
            status: "Planned",
          },
          {
            title: "Green Village",
            description: "Developing green spaces",
            status: "Planned",
          },
        ],
        availableSchemesTitle: "Available Schemes",
        schemes: [
          {
            title: "Pradhan Mantri Awas Yojana",
            description: "Housing scheme for rural areas",
            eligibility: "Eligibility",
            eligibilityValue: "Low income families",
            benefits: "Benefits",
            benefitsValue: "Financial assistance for housing",
            application: "Application",
            applicationValue: "Through local panchayat",
            moreInfo: "More Info",
            moreInfoLink: "#",
          },
          {
            title: "Swachh Bharat Mission",
            description: "Clean India initiative",
            eligibility: "Eligibility",
            eligibilityValue: "All citizens",
            benefits: "Benefits",
            benefitsValue: "Improved sanitation",
            application: "Application",
            applicationValue: "Community participation",
            moreInfo: "More Info",
            moreInfoLink: "#",
          },
          {
            title: "MGNREGA",
            description: "Employment guarantee scheme",
            eligibility: "Eligibility",
            eligibilityValue: "Rural adults",
            benefits: "Benefits",
            benefitsValue: "100 days employment",
            application: "Application",
            applicationValue: "At panchayat office",
            moreInfo: "More Info",
            moreInfoLink: "#",
          },
          {
            title: "Pradhan Mantri Jan Dhan Yojana",
            description: "Financial inclusion scheme",
            eligibility: "Eligibility",
            eligibilityValue: "All citizens",
            benefits: "Benefits",
            benefitsValue: "Bank accounts and insurance",
            application: "Application",
            applicationValue: "At bank branches",
            moreInfo: "More Info",
            moreInfoLink: "#",
          },
          {
            title: "Ayushman Bharat",
            description: "Health insurance scheme",
            eligibility: "Eligibility",
            eligibilityValue: "Low income families",
            benefits: "Benefits",
            benefitsValue: "Free medical treatment",
            application: "Application",
            applicationValue: "Through health centers",
            moreInfo: "More Info",
            moreInfoLink: "#",
          },
          {
            title: "PM Kisan",
            description: "Farmer welfare scheme",
            eligibility: "Eligibility",
            eligibilityValue: "Small farmers",
            benefits: "Benefits",
            benefitsValue: "Financial assistance",
            application: "Application",
            applicationValue: "Online registration",
            moreInfo: "More Info",
            moreInfoLink: "#",
          },
        ],
        progressPhotosTitle: "Progress Photographs",
        progressPhotos: [
          {
            image: "/assets/images/scheme-road.jpeg",
            title: "Road Construction",
            description: "Ongoing road development project",
          },
          {
            image: "/assets/images/scheme-pipe-line.png",
            title: "Water Pipeline",
            description: "Water supply installation",
          },
          {
            image: "/assets/images/scheme-hall.png",
            title: "Community Hall",
            description: "New community hall construction",
          },
          {
            image: "/assets/images/scheme-solar-light.png",
            title: "Solar Lights",
            description: "Solar street lighting project",
          },
          {
            image: "/assets/images/scheme-aganwadi.png",
            title: "Anganwadi",
            description: "Anganwadi center upgradation",
          },
          {
            image: "/assets/images/scheme-drainage-sys.jpeg",
            title: "Drainage System",
            description: "Drainage improvement work",
          },
        ],
      });
      await schemes.save();
    }
    res.json(schemes);
  } catch (error) {
    console.error("Schemes route error:", error);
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
  },
);

// Update schemes (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    // Remove _id from req.body to avoid immutable field error
    const updateData = { ...req.body };
    delete updateData._id;

    const schemes = await Schemes.findOneAndUpdate(
      { siteCode: req.siteCode },
      updateData,
      {
        new: true,
        upsert: true,
      },
    );
    res.json(schemes);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
