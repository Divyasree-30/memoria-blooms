import mongoose from "mongoose";

const OfferSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    highlight: { type: String, default: "" }, // e.g. "Flat 20% Off" or "Buy 1 Get 1"
    offerPrice: { type: Number, default: null }, // the highlighted discounted price, optional
    originalPrice: { type: Number, default: null }, // struck-through price, optional
    image: { type: String, default: "" }, // Cloudinary secure_url
    validTill: { type: Date, default: null },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 }, // for manual sort/display order
  },
  { timestamps: true }
);

export default mongoose.models.Offer || mongoose.model("Offer", OfferSchema);
