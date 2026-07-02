/**
 * Run once with: npm run seed
 * Creates the first admin account (from .env) if one doesn't exist yet,
 * and creates the default site settings document.
 */
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI missing. Add it to .env first.");
    process.exit(1);
  }
  await mongoose.connect(uri);

  const AdminSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
  });
  const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

  const SettingsSchema = new mongoose.Schema({
    key: { type: String, default: "main", unique: true },
    phone: String,
    instagram: String,
    email: String,
    address: String,
    qrCodeImage: String,
    heroHeadline: String,
    heroSubtext: String,
  });
  const SiteSettings =
    mongoose.models.SiteSettings || mongoose.model("SiteSettings", SettingsSchema);

  const existing = await Admin.findOne({});
  if (existing) {
    console.log(`Admin account already exists (username: "${existing.username}"). Skipping.`);
  } else {
    const username = process.env.DEFAULT_ADMIN_USERNAME || "admin";
    const password = process.env.DEFAULT_ADMIN_PASSWORD || "ChangeMe123!";
    const passwordHash = await bcrypt.hash(password, 10);
    await Admin.create({ username, passwordHash });
    console.log(`Admin account created. Username: "${username}" Password: "${password}"`);
    console.log("IMPORTANT: log in and change this from Admin > Settings immediately.");
  }

  const existingSettings = await SiteSettings.findOne({ key: "main" });
  if (!existingSettings) {
    await SiteSettings.create({ key: "main" });
    console.log("Default site settings created.");
  } else {
    console.log("Site settings already exist. Skipping.");
  }

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
