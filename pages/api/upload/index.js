import cloudinary from "../../../lib/cloudinary";
import { requireAdmin } from "../../../lib/auth";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "10mb",
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = await requireAdmin(req);
  if (!session) {
    return res.status(401).json({ error: "Not authenticated." });
  }

  try {
    const { image } = req.body || {};
    if (!image) {
      return res.status(400).json({ error: "No image data received." });
    }

    const result = await cloudinary.uploader.upload(image, {
      folder: "memoria-blooms",
      resource_type: "image",
    });

    return res.status(200).json({ url: result.secure_url, publicId: result.public_id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Image upload failed. Please try again." });
  }
}
