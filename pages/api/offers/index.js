import { dbConnect } from "../../../lib/db";
import Offer from "../../../models/Offer";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const { all } = req.query;
      if (all) {
        const session = await requireAdmin(req);
        if (!session) return res.status(401).json({ error: "Not authenticated." });
        const offers = await Offer.find({}).sort({ order: 1, createdAt: -1 });
        return res.status(200).json(offers);
      }
      const offers = await Offer.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
      return res.status(200).json(offers);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not load offers." });
    }
  }

  if (req.method === "POST") {
    const session = await requireAdmin(req);
    if (!session) return res.status(401).json({ error: "Not authenticated." });
    try {
      const { title, description, highlight, offerPrice, originalPrice, image, validTill, isActive, order } =
        req.body || {};
      if (!title) {
        return res.status(400).json({ error: "Offer title is required." });
      }
      const offer = await Offer.create({
        title,
        description,
        highlight,
        offerPrice: offerPrice || null,
        originalPrice: originalPrice || null,
        image: image || "",
        validTill: validTill || null,
        isActive: isActive !== false,
        order: order || 0,
      });
      return res.status(201).json(offer);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not create offer." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
