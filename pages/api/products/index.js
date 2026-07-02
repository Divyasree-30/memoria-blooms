import { dbConnect } from "../../../lib/db";
import Product from "../../../models/Product";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const { all } = req.query;
      const session = all ? await requireAdmin(req) : null;
      const filter = all && session ? {} : { isActive: true };
      const products = await Product.find(filter).sort({ createdAt: -1 });
      return res.status(200).json(products);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not load products." });
    }
  }

  if (req.method === "POST") {
    const session = await requireAdmin(req);
    if (!session) return res.status(401).json({ error: "Not authenticated." });
    try {
      const { name, description, price, compareAtPrice, category, images, stock, featured, isActive } =
        req.body || {};
      if (!name || price === undefined) {
        return res.status(400).json({ error: "Name and price are required." });
      }
      const product = await Product.create({
        name,
        description,
        price,
        compareAtPrice: compareAtPrice || null,
        category,
        images: images || [],
        stock: stock ?? 999,
        featured: !!featured,
        isActive: isActive !== false,
      });
      return res.status(201).json(product);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not create product." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
