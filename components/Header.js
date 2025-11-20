export default function Header() {
  return (
    <header className="bg-white border-b p-4">
      <div className="max-w-4xl mx-auto flex justify-between">
        <h1 className="font-bold text-xl">TinyLink</h1>
        <a href="/" className="text-gray-700">Dashboard</a>
      </div>
    </header>
  );
}
