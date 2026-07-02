import { dbConnect } from "../../../lib/db";
import Message from "../../../models/Message";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    const session = await requireAdmin(req);
    if (!session) return res.status(401).json({ error: "Not authenticated." });
    try {
      const messages = await Message.find({}).sort({ createdAt: -1 });
      return res.status(200).json(messages);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not load messages." });
    }
  }

  if (req.method === "POST") {
    try {
      const { name, whatsapp, productInterest, message } = req.body || {};
      if (!name || !whatsapp || !message) {
        return res.status(400).json({ error: "Name, WhatsApp number and message are required." });
      }
      const doc = await Message.create({ name, whatsapp, productInterest: productInterest || "", message });
      return res.status(201).json(doc);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not send message." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
