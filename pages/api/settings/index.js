import { dbConnect } from "../../../lib/db";
import SiteSettings from "../../../models/SiteSettings";
import { requireAdmin } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      let settings = await SiteSettings.findOne({ key: "main" });
      if (!settings) {
        settings = await SiteSettings.create({ key: "main" });
      }
      return res.status(200).json(settings);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not load settings." });
    }
  }

  if (req.method === "PUT") {
    const session = await requireAdmin(req);
    if (!session) return res.status(401).json({ error: "Not authenticated." });
    try {
      const update = { ...req.body };
      delete update._id;
      delete update.key;
      const settings = await SiteSettings.findOneAndUpdate({ key: "main" }, update, {
        new: true,
        upsert: true,
      });
      return res.status(200).json(settings);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not update settings." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
