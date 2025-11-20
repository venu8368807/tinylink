import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Header from "../../components/Header";

export default function Stats() {
  const router = useRouter();
  const { code } = router.query;
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!code) return;
    fetch(`/api/links/${code}`).then((res) => res.json()).then(setData);
  }, [code]);

  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <Header />

      <main className="max-w-4xl mx-auto bg-white p-4 rounded mt-4 shadow">
        <h2 className="text-xl font-semibold">Stats for {data.code}</h2>

        <p><b>URL:</b> {data.url}</p>
        <p><b>Clicks:</b> {data.clicks}</p>
        <p><b>Last Clicked:</b> {data.lastClicked ?
          new Date(data.lastClicked).toString() : "-"}</p>

        <a href="/" className="text-blue-600 text-sm mt-3 inline-block">
          ← Back
        </a>
      </main>
    </div>
  );
}
