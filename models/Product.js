import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number, default: null },
    category: {
      type: String,
      default: "Bouquet",
      enum: ["All" , "Bouquet", "Key Chain", "Hair Accessories", "Decor Items", "Other"],
    },
    images: [{ type: String }], // Cloudinary secure_url list
    stock: { type: Number, default: 999 },
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
