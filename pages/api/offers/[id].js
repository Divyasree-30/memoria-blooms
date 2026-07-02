import { dbConnect } from "../../../lib/db";
import Offer from "../../../models/Offer";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === "GET") {
    try {
      const offer = await Offer.findById(id);
      if (!offer) return res.status(404).json({ error: "Offer not found." });
      return res.status(200).json(offer);
    } catch (err) {
      return res.status(404).json({ error: "Offer not found." });
    }
  }

  const session = await requireAdmin(req);
  if (!session) return res.status(401).json({ error: "Not authenticated." });

  if (req.method === "PUT") {
    try {
      const update = { ...req.body };
      delete update._id;
      const offer = await Offer.findByIdAndUpdate(id, update, { new: true });
      if (!offer) return res.status(404).json({ error: "Offer not found." });
      return res.status(200).json(offer);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not update offer." });
    }
  }

  if (req.method === "DELETE") {
    try {
      await Offer.findByIdAndDelete(id);
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not delete offer." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
