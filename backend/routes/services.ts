// @ts-nocheck
const express = require("express");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const Services = require("../models/Services");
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

// Get services (public) - supports siteCode query parameter
router.get("/", async (req, res) => {
  try {
    const siteCode = resolveSiteCode(req);
    const filter = { siteCode };
    let services = await Services.findOne(filter);
    if (!services) {
      // Create default data
      services = new Services({
        siteCode,
        heroTitle: "Our Services",
        heroSubtitle: "Comprehensive services for village development",
        sectionTitle: "Our Services",
        descriptionTitle: "Services Details",
        galleryTitle: "Services Gallery",
        serviceCards: [
          {
            title: "Road Development",
            description: "Building and maintaining village roads",
          },
          {
            title: "Water Supply",
            description: "Providing clean water supply systems",
          },
          {
            title: "Sanitation",
            description: "Maintaining sanitation and hygiene",
          },
          {
            title: "Certificates",
            description: "Issuing various certificates",
          },
          {
            title: "Welfare Schemes",
            description: "Implementing welfare programs",
          },
          { title: "Health Programs", description: "Healthcare initiatives" },
          {
            title: "Education Support",
            description: "Supporting education programs",
          },
          {
            title: "Grievance Cell",
            description: "Handling public grievances",
          },
        ],
        serviceDetails: [
          {
            title: "Water & Sanitation",
            description: "Ensuring clean water and sanitation facilities",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Health & Medical",
            description: "Medical services and health programs",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Education & Literacy",
            description: "Education support and literacy programs",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Infrastructure Development",
            description: "Developing village infrastructure",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Women & Child Welfare",
            description: "Welfare programs for women and children",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Finance & Planning",
            description: "Financial planning and management",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Agriculture & Livelihood",
            description: "Agriculture support and livelihood programs",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Social Welfare & Community",
            description: "Community welfare services",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
          {
            title: "Environmental Protection",
            description: "Environmental conservation efforts",
            processingTime: "Processing Time",
            fees: "Fees",
            procedure: "Procedure",
            forms: "Forms",
            online: "Online",
          },
        ],
        galleryItems: [
          {
            image: "/assets/images/service-gal-water.jpeg",
            title: "Water & Sanitation",
            description: "Clean water initiatives",
          },
          {
            image: "/assets/images/service-gal-health.jpeg",
            title: "Health & Medical",
            description: "Healthcare services",
          },
          {
            image: "/assets/images/service-gal-education.jpeg",
            title: "Education & Literacy",
            description: "Education programs",
          },
          {
            image: "/assets/images/service-gal-infra.jpeg",
            title: "Infrastructure Development",
            description: "Infrastructure projects",
          },
          {
            image: "/assets/images/service-gal-women.jpeg",
            title: "Women & Child Welfare",
            description: "Welfare programs",
          },
          {
            image: "/assets/images/service-gal-finance.jpeg",
            title: "Finance & Planning",
            description: "Financial services",
          },
          {
            image: "/assets/images/service-gal-agri.png",
            title: "Agriculture & Livelihood",
            description: "Agricultural support",
          },
          {
            image: "/assets/images/service-gal-social-welfare.jpeg",
            title: "Social Welfare & Community",
            description: "Community services",
          },
          {
            image: "/assets/images/service-gal-Social Welfare.jpeg",
            title: "Environmental Protection",
            description: "Environmental efforts",
          },
        ],
      });
      await services.save();
    }
    res.json(services);
  } catch (error) {
    console.error("Services route error:", error);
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

// Update services (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    // Remove _id from req.body to avoid immutable field error
    const updateData = { ...req.body };
    delete updateData._id;

    const services = await Services.findOneAndUpdate(
      { siteCode: req.siteCode },
      updateData,
      {
        new: true,
        upsert: true,
      },
    );
    res.json(services);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
