import { connectDB } from "../lib/db";
import Link from "../models/Link";

export async function getServerSideProps({ params, res }) {
  await connectDB();

  const { code } = params;

  const link = await Link.findOne({ code });

  if (!link) {
    res.statusCode = 404;
    return { props: {} };
  }

  await Link.updateOne(
    { code },
    { $inc: { clicks: 1 }, $set: { lastClicked: new Date() } }
  );

  res.setHeader("Location", link.url);
  res.statusCode = 302;
  res.end();

  return { props: {} };
}

export default function Redirect() {
  return null;
}
