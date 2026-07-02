import { dbConnect } from "../../../lib/db";
import Message from "../../../models/Message";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  const session = await requireAdmin(req);
  if (!session) return res.status(401).json({ error: "Not authenticated." });

  if (req.method === "PUT") {
    try {
      const { read } = req.body || {};
      const doc = await Message.findByIdAndUpdate(id, { read: !!read }, { new: true });
      if (!doc) return res.status(404).json({ error: "Message not found." });
      return res.status(200).json(doc);
    } catch (err) {
      return res.status(500).json({ error: "Could not update message." });
    }
  }

  if (req.method === "DELETE") {
    try {
      await Message.findByIdAndDelete(id);
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: "Could not delete message." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
