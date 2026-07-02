import mongoose from "mongoose";

const SiteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    phone: { type: String, default: "+91 90000 00000" },
    instagram: { type: String, default: "memoriablooms" },
    email: { type: String, default: "hello@memoriablooms.com" },
    address: { type: String, default: "Madurai, Tamil Nadu, India" },
    qrCodeImage: { type: String, default: "" }, // Cloudinary URL for UPI/payment QR
    heroHeadline: { type: String, default: "Forever Blooms, Lasting Memories" },
    heroSubtext: {
      type: String,
      default:
        "Handcrafted artificial flower bouquets that never wilt — made to keep your favourite moments blooming forever.",
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteSettings || mongoose.model("SiteSettings", SiteSettingsSchema);
