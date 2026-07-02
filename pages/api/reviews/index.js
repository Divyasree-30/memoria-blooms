import { dbConnect } from "../../../lib/db";
import Review from "../../../models/Review";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const { all } = req.query;
      if (all) {
        const session = await requireAdmin(req);
        if (!session) return res.status(401).json({ error: "Not authenticated." });
        const reviews = await Review.find({}).sort({ createdAt: -1 });
        return res.status(200).json(reviews);
      }
      const reviews = await Review.find({ approved: true }).sort({ createdAt: -1 });
      return res.status(200).json(reviews);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not load reviews." });
    }
  }

  if (req.method === "POST") {
    try {
      const { name, rating, comment } = req.body || {};
      if (!name || !rating || !comment) {
        return res.status(400).json({ error: "Name, rating and comment are required." });
      }
      const review = await Review.create({ name, rating, comment, approved: false });
      return res.status(201).json(review);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not submit review." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
