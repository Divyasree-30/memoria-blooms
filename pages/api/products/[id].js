import { dbConnect } from "../../../lib/db";
import Product from "../../../models/Product";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === "GET") {
    try {
      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ error: "Product not found." });
      return res.status(200).json(product);
    } catch (err) {
      return res.status(404).json({ error: "Product not found." });
    }
  }

  const session = await requireAdmin(req);
  if (!session) return res.status(401).json({ error: "Not authenticated." });

  if (req.method === "PUT") {
    try {
      const update = { ...req.body };
      delete update._id;
      const product = await Product.findByIdAndUpdate(id, update, { new: true });
      if (!product) return res.status(404).json({ error: "Product not found." });
      return res.status(200).json(product);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not update product." });
    }
  }

  if (req.method === "DELETE") {
    try {
      await Product.findByIdAndDelete(id);
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not delete product." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
