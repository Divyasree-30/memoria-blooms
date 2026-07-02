import { dbConnect } from "../../../lib/db";
import Order from "../../../models/Order";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query; // this is the human-readable orderId, e.g. MB-7K2P9X

  if (req.method === "GET") {
    try {
      const order = await Order.findOne({ orderId: id.toUpperCase() });
      if (!order) return res.status(404).json({ error: "No order found with that ID." });
      return res.status(200).json(order);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not look up order." });
    }
  }

  if (req.method === "PUT") {
    const session = await requireAdmin(req);
    if (!session) return res.status(401).json({ error: "Not authenticated." });
    try {
      const { status, paymentStatus, adminNote } = req.body || {};
      const update = {};
      if (status) update.status = status;
      if (paymentStatus) update.paymentStatus = paymentStatus;
      if (adminNote !== undefined) update.adminNote = adminNote;

      const order = await Order.findOneAndUpdate({ orderId: id.toUpperCase() }, update, { new: true });
      if (!order) return res.status(404).json({ error: "Order not found." });
      return res.status(200).json(order);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not update order." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
