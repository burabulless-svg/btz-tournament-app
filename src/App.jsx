export default function App() {
  const tournaments = [
    { id: 1, game: "BTZ Tournament" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4">
      <header className="mb-6">
        <h1 className="text-xl font-bold">BTZ Tournament App</h1>
      </header>

      <main className="space-y-3">
        {tournaments.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 p-3"
          >
            <span className="inline-block h-3 w-3 rounded-full bg-red-400" />
            <h3 className="font-bold text-sm">{t.game}</h3>
          </div>
        ))}
      </main>
    </div>
  );
}
