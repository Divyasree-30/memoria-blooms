import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  const session = await requireAdmin(req);
  if (!session) {
    return res.status(401).json({ error: "Not authenticated." });
  }
  return res.status(200).json({ username: session.username });
}
