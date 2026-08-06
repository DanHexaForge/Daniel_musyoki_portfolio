import SectionReveal from "@/components/SectionReveal";
export default function Skills() {
  const categories = [
    {
      title: "Frontend",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "React",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Fastify",
        "Express",
        "REST APIs",
        "Socket.IO",
      ],
    },
    {
      title: "Database",
      skills: [
        "PostgreSQL",
        "Neon",
        "SQL",
      ],
    },
    {
      title: "DevOps & Cloud",
      skills: [
        "Docker",
        "Git",
        "GitHub",
        "Vercel",
        "Render",
        "Linux",
      ],
    },
  ];

  return (
    <SectionReveal>
    <section
      id="skills"
      className="min-h-screen flex items-center py-28 px-6 bg-zinc-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-4">
          Technical Skills
        </h2>

        <p className="text-zinc-400 mb-12 max-w-2xl">
          Technologies I use to build scalable web
          applications, cloud services, and monitoring
          platforms.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {categories.map((category) => (
            <div
              key={category.title}
              className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6"
            >
              <h3 className="text-xl font-semibold mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm"
                  >
                    {skill}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
    </SectionReveal>
  );
}