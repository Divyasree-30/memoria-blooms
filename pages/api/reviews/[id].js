import { dbConnect } from "../../../lib/db";
import Review from "../../../models/Review";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  const session = await requireAdmin(req);
  if (!session) return res.status(401).json({ error: "Not authenticated." });

  if (req.method === "PUT") {
    try {
      const { approved } = req.body || {};
      const review = await Review.findByIdAndUpdate(id, { approved: !!approved }, { new: true });
      if (!review) return res.status(404).json({ error: "Review not found." });
      return res.status(200).json(review);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not update review." });
    }
  }

  if (req.method === "DELETE") {
    try {
      await Review.findByIdAndDelete(id);
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not delete review." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
