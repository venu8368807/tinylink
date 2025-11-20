import { useEffect, useState } from "react";
import Header from "../components/Header";

export default function Home() {
  const [links, setLinks] = useState([]);
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/links")
      .then((res) => res.json())
      .then((data) => setLinks(data));
  }, []);

  async function createLink(e) {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, code }),
    });

    if (res.status === 201) {
      const newLink = await res.json();
      setLinks([newLink, ...links]);
      setUrl("");
      setCode("");
    } else if (res.status === 409) {
      setError("Code already exists!");
    } else {
      setError("Invalid URL");
    }
  }

  async function remove(code) {
    await fetch(`/api/links/${code}`, { method: "DELETE" });
    setLinks(links.filter((x) => x.code !== code));
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-4xl mx-auto p-4">
        <form onSubmit={createLink} className="bg-white p-4 rounded shadow mb-4">
          <input
            className="w-full border p-2 rounded mb-2"
            placeholder="Enter URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />

          <input
            className="w-full border p-2 rounded mb-2"
            placeholder="Custom Code (optional)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          {error && <p className="text-red-600 mb-2">{error}</p>}

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Create
          </button>
        </form>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">All Links</h2>

          {links.length === 0 ? (
            <p>No links yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>URL</th>
                  <th>Clicks</th>
                  <th>Last Clicked</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {links.map((l) => (
                  <tr key={l.code} className="border-t">
                    <td>
                      <a href={`/code/${l.code}`} className="text-blue-600">
                        {l.code}
                      </a>
                    </td>
                    <td className="truncate max-w-xs">{l.url}</td>
                    <td>{l.clicks}</td>
                    <td>
                      {l.lastClicked
                        ? new Date(l.lastClicked).toLocaleString()
                        : "-"}
                    </td>
                    <td>
                      <button
                        className="text-red-600"
                        onClick={() => remove(l.code)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
    