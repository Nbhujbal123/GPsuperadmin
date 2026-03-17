// @ts-nocheck
const fs = require("fs");
const path = require("path");

const routesDir = path.join(__dirname, "routes");

// Get all JS files in routes directory
const files = fs.readdirSync(routesDir).filter((file) => file.endsWith(".js"));

console.log("Fixing req.user.siteCode to req.siteCode in route files...\n");

let totalFixes = 0;

files.forEach((file) => {
  const filePath = path.join(routesDir, file);
  let content = fs.readFileSync(filePath, "utf8");

  // Count occurrences
  const matches = content.match(/req\.user\.siteCode/g);
  const count = matches ? matches.length : 0;

  if (count > 0) {
    // Replace req.user.siteCode with req.siteCode
    content = content.replace(/req\.user\.siteCode/g, "req.siteCode");

    // Write back to file
    fs.writeFileSync(filePath, content, "utf8");

    console.log(`✅ Fixed ${count} occurrence(s) in ${file}`);
    totalFixes += count;
  }
});

console.log(
  `\n✅ Total fixes: ${totalFixes} occurrence(s) across ${files.length} files`,
);
console.log("\nAll route files have been updated!");
