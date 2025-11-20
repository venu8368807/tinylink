import { connectDB } from "../../../lib/db";
import Link from "../../../models/Link";

export default async function handler(req, res) {
  await connectDB();
  const { code } = req.query;

  if (req.method === "GET") {
    const link = await Link.findOne({ code });
    if (!link) return res.status(404).end();
    return res.json(link);
  }

  if (req.method === "DELETE") {
    await Link.deleteOne({ code });
    return res.status(204).end();
  }

  res.status(405).end();
}
