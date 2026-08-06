export default function TechStack() {
  const tech = [
    "Next.js",
    "React",
    "Node.js",
    "Fastify",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "Socket.IO",
    "Tailwind CSS",
    "GitHub",
    "Vercel",
    "Render",
    "Neon",
  ];

  return (
    <section className=" border-y border-zinc-800 bg-zinc-900 py-6">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center text-sm uppercase tracking-[0.3em] text-zinc-500 mb-5">
          Trusted Technologies
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:border-emerald-500 hover:text-emerald-400 transition"
            >
              {item}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}