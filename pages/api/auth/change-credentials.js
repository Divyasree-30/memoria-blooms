import { dbConnect } from "../../../lib/db";
import Admin from "../../../models/Admin";
import bcrypt from "bcryptjs";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = await requireAdmin(req);
  if (!session) {
    return res.status(401).json({ error: "Not authenticated." });
  }

  try {
    const { currentPassword, newUsername, newPassword } = req.body || {};
    if (!currentPassword) {
      return res.status(400).json({ error: "Current password is required to make changes." });
    }

    await dbConnect();
    const admin = await Admin.findById(session.adminId);
    if (!admin) {
      return res.status(404).json({ error: "Admin account not found." });
    }

    const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: "Current password is incorrect." });
    }

    if (newUsername && newUsername.trim()) {
      admin.username = newUsername.trim();
    }
    if (newPassword && newPassword.trim()) {
      if (newPassword.length < 6) {
        return res.status(400).json({ error: "New password must be at least 6 characters." });
      }
      admin.passwordHash = await bcrypt.hash(newPassword, 10);
    }

    await admin.save();
    return res.status(200).json({ ok: true, username: admin.username });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res.status(409).json({ error: "That username is already taken." });
    }
    return res.status(500).json({ error: "Server error. Please try again." });
  }
}
