import { connectDB } from "../../../lib/db";
import Link from "../../../models/Link";
import { customAlphabet } from "nanoid";

const nano = customAlphabet(
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  6
);

export default async function handler(req, res) {
  await connectDB();

  if (req.method === "GET") {
    const links = await Link.find().sort({ createdAt: -1 });
    return res.json(links);
  }

  if (req.method === "POST") {
    const { url, code } = req.body;

    try {
      new URL(url);
    } catch {
      return res.status(400).send("Invalid URL");
    }

    let finalCode = code || nano();

    const exists = await Link.findOne({ code: finalCode });
    if (exists) return res.status(409).send("Code exists");

    const link = await Link.create({ code: finalCode, url });

    return res.status(201).json(link);
  }

  res.status(405).end();
}
