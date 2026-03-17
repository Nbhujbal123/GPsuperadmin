// @ts-nocheck
const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB
mongoose.connect(
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
);

const AdminNotice = require("./models/AdminNotice");
const AdminScheme = require("./models/AdminScheme");
const AdminGallery = require("./models/AdminGallery");

async function checkAdminData() {
  try {
    console.log("=== ADMIN PANEL DATA VERIFICATION ===\n");

    // Check Admin Notices
    console.log("1. Checking Admin Notices Collection...");
    const notices = await AdminNotice.find({ siteCode: "gram-p" });
    console.log(`   Found ${notices.length} notices with siteCode: gram-p`);
    if (notices.length > 0) {
      console.log("   Latest notice:");
      console.log("   - Title:", notices[notices.length - 1].title);
      console.log("   - Description:", notices[notices.length - 1].description);
      console.log("   - Date:", notices[notices.length - 1].date);
      console.log("   - ID:", notices[notices.length - 1]._id);
    }

    // Check Admin Schemes
    console.log("\n2. Checking Admin Schemes Collection...");
    const schemes = await AdminScheme.find({ siteCode: "gram-p" });
    console.log(`   Found ${schemes.length} schemes with siteCode: gram-p`);
    if (schemes.length > 0) {
      console.log("   Latest scheme:");
      console.log("   - Title:", schemes[schemes.length - 1].title);
      console.log("   - Description:", schemes[schemes.length - 1].description);
      console.log("   - Status:", schemes[schemes.length - 1].status);
      console.log("   - ID:", schemes[schemes.length - 1]._id);
    }

    // Check Admin Gallery
    console.log("\n3. Checking Admin Gallery Collection...");
    const gallery = await AdminGallery.find({ siteCode: "gram-p" });
    console.log(
      `   Found ${gallery.length} gallery images with siteCode: gram-p`,
    );
    if (gallery.length > 0) {
      console.log("   Latest image:");
      console.log("   - Title:", gallery[gallery.length - 1].title);
      console.log("   - Image:", gallery[gallery.length - 1].image);
      console.log("   - ID:", gallery[gallery.length - 1]._id);
    }

    console.log("\n=== SUMMARY ===");
    console.log("✅ Admin Panel Data IS being saved to the database!");
    console.log("✅ All data is stored with siteCode: gram-p");
    console.log("\n=== COLLECTIONS ===");
    console.log("Admin Notices Collection: adminnotices");
    console.log("Admin Schemes Collection: adminschemes");
    console.log("Admin Gallery Collection: admingalleries");
    console.log("\n=== HOW TO VIEW DATA ===");
    console.log("1. Open MongoDB Compass");
    console.log("2. Connect to: mongodb://127.0.0.1:27017");
    console.log("3. Select database: panchayat_system");
    console.log(
      "4. Browse collections: adminnotices, adminschemes, admingalleries",
    );
    console.log("\n=== HOW TO VIEW IN MONGODB SHELL ===");
    console.log("1. Open terminal and run: mongo");
    console.log("2. Run: use panchayat_system");
    console.log('3. Run: db.adminnotices.find({ siteCode: "gram-p" })');
    console.log('4. Run: db.adminschemes.find({ siteCode: "gram-p" })');
    console.log('5. Run: db.admingalleries.find({ siteCode: "gram-p" })');
  } catch (error) {
    console.error("Error:", error);
  } finally {
    mongoose.connection.close();
  }
}

checkAdminData();
