// @ts-nocheck
const mongoose = require("mongoose");
const AdminNotice = require("./models/AdminNotice");
const AdminScheme = require("./models/AdminScheme");
const AdminGallery = require("./models/AdminGallery");
require("dotenv").config();

async function testAddData() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
    );
    console.log("✅ Connected to MongoDB successfully!");

    const siteCode = "gram-p";

    // Test adding a notice
    console.log("\n=== Testing Add Notice ===");
    const notice = new AdminNotice({
      title: "Test Notice",
      description: "This is a test notice",
      date: new Date(),
      pdf: "test.pdf",
      siteCode: siteCode,
    });
    await notice.save();
    console.log("✅ Notice saved:", notice._id);

    // Test adding a scheme
    console.log("\n=== Testing Add Scheme ===");
    const scheme = new AdminScheme({
      title: "Test Scheme",
      description: "This is a test scheme",
      date: new Date(),
      status: "Active",
      siteCode: siteCode,
    });
    await scheme.save();
    console.log("✅ Scheme saved:", scheme._id);

    // Test adding a gallery image
    console.log("\n=== Testing Add Gallery Image ===");
    const gallery = new AdminGallery({
      image: "test-image.jpg",
      siteCode: siteCode,
    });
    await gallery.save();
    console.log("✅ Gallery image saved:", gallery._id);

    // Verify data was saved
    console.log("\n=== Verification ===");
    const notices = await AdminNotice.find({ siteCode });
    const schemes = await AdminScheme.find({ siteCode });
    const galleries = await AdminGallery.find({ siteCode });

    console.log(`Notices with siteCode '${siteCode}': ${notices.length}`);
    console.log(`Schemes with siteCode '${siteCode}': ${schemes.length}`);
    console.log(
      `Gallery images with siteCode '${siteCode}': ${galleries.length}`,
    );

    console.log("\n✅ All tests passed! Data is being saved correctly.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

testAddData();
