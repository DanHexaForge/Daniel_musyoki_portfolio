export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950">
      <div className="flex flex-col items-center gap-6">

        <div className="h-16 w-16 rounded-full border-4 border-zinc-700 border-t-emerald-400 animate-spin" />

        <h2 className="text-2xl font-semibold text-white">
          Daniel<span className="text-emerald-400">.</span>
        </h2>

        <p className="text-zinc-500">
          Loading portfolio...
        </p>

      </div>
    </main>
  );
}