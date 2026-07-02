import { dbConnect } from "../../../lib/db";
import Order from "../../../models/Order";
import { requireAdmin } from "../../../lib/auth";

function generateOrderId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `MB-${code}`;
}

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    const session = await requireAdmin(req);
    if (!session) return res.status(401).json({ error: "Not authenticated." });
    try {
      const orders = await Order.find({}).sort({ createdAt: -1 });
      return res.status(200).json(orders);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not load orders." });
    }
  }

  if (req.method === "POST") {
    try {
      const { customer, items, subtotal, paymentMethod, paymentNote } = req.body || {};

      if (!customer?.name || !customer?.phone || !customer?.address) {
        return res.status(400).json({ error: "Name, phone and address are required." });
      }
      if (!items || !items.length) {
        return res.status(400).json({ error: "Your cart is empty." });
      }
      if (paymentMethod !== "online") {
        return res.status(400).json({ error: "Only online payment is accepted." });
      }
      if (!paymentNote || !paymentNote.trim()) {
        return res.status(400).json({ error: "Please provide your UPI transaction reference number." });
      }

      let orderId;
      let attempts = 0;
      do {
        orderId = generateOrderId();
        attempts++;
        // eslint-disable-next-line no-await-in-loop
        var exists = await Order.findOne({ orderId });
      } while (exists && attempts < 5);

      const order = await Order.create({
        orderId,
        customer,
        items,
        subtotal,
        paymentMethod,
        paymentNote: paymentNote || "",
      });

      return res.status(201).json(order);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not place order. Please try again." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
