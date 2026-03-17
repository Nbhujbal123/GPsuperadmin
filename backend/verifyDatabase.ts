// @ts-nocheck
const mongoose = require("mongoose");
require("dotenv").config();

mongoose
  .connect(
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
  )
  .then(() => {
    console.log("Connected to MongoDB");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
    console.log("Port:", mongoose.connection.port);
    console.log("");

    return mongoose.connection.db.listCollections().toArray();
  })
  .then((collections) => {
    console.log("=== Available Collections ===");
    collections.forEach((col) => {
      console.log(`- ${col.name}`);
    });
    console.log("");

    // Check admin notices
    return mongoose.connection.db.collection("adminnotices").countDocuments();
  })
  .then((count) => {
    console.log(`Admin notices count: ${count}`);
    console.log("");

    // Get sample notice
    return mongoose.connection.db.collection("adminnotices").find({}).toArray();
  })
  .then((docs) => {
    if (docs.length > 0) {
      console.log("Sample notice:");
      console.log(JSON.stringify(docs[0], null, 2));
    } else {
      console.log("No notices found in adminnotices collection");
    }
    console.log("");
    console.log("=== How to view data in MongoDB ===");
    console.log("Option 1: Using MongoDB Compass (GUI)");
    console.log(`  1. Open MongoDB Compass`);
    console.log(`  2. Connect to: mongodb://127.0.0.1:27017`);
    console.log(`  3. Select database: panchayat_system`);
    console.log(
      `  4. Browse collections: adminnotices, adminschemes, admingalleries, etc.`,
    );
    console.log("");
    console.log("Option 2: Using MongoDB Shell (CLI)");
    console.log(`  1. Open terminal and run: mongo`);
    console.log(`  2. Run: use panchayat_system`);
    console.log(`  3. Run: db.adminnotices.find()`);
    console.log(`  4. Run: db.adminschemes.find()`);
    console.log(`  5. Run: db.admingalleries.find()`);

    process.exit(0);
  })
  .catch((err) => {
    console.error("Error:", err);
    process.exit(1);
  });
