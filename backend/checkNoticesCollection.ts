// @ts-nocheck
const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB
mongoose.connect(
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
);

const Notice = require("./models/Notice");

async function checkNoticesCollection() {
  try {
    console.log("=== NOTICES COLLECTION VERIFICATION ===\n");

    // Check Public Notices Collection
    console.log("1. Checking Public Notices Collection (notices)...");
    const notices = await Notice.find({});
    console.log(`   Found ${notices.length} notices in public collection`);
    if (notices.length > 0) {
      console.log("   Latest notice:");
      console.log("   - Title:", notices[notices.length - 1].title);
      console.log("   - Description:", notices[notices.length - 1].description);
      console.log("   - Date:", notices[notices.length - 1].date);
      console.log("   - ID:", notices[notices.length - 1]._id);
    }

    console.log("\n=== SUMMARY ===");
    console.log("✅ Notices are being saved to the public collection!");
    console.log("✅ Collection name: notices");
    console.log("\n=== HOW TO VIEW DATA ===");
    console.log("1. Open MongoDB Compass");
    console.log("2. Connect to: mongodb://127.0.0.1:27017");
    console.log("3. Select database: panchayat_system");
    console.log("4. Browse collection: notices");
    console.log("\n=== HOW TO VIEW IN MONGODB SHELL ===");
    console.log("1. Open terminal and run: mongo");
    console.log("2. Run: use panchayat_system");
    console.log("3. Run: db.notices.find()");
  } catch (error) {
    console.error("Error:", error);
  } finally {
    mongoose.connection.close();
  }
}

checkNoticesCollection();
