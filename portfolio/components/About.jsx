export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-zinc-950 text-white"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold mb-8">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <p className="text-zinc-300 text-lg leading-relaxed">
              I am a full-stack developer focused on building
              reliable, scalable web applications and cloud-ready
              systems.
            </p>

            <p className="text-zinc-300 text-lg leading-relaxed mt-6">
              My work spans modern frontend interfaces, backend APIs,
              databases, infrastructure monitoring, and deployment
              workflows.
            </p>
          </div>


          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

            <h3 className="text-xl font-semibold mb-5">
              Current Focus
            </h3>

            <ul className="space-y-4 text-zinc-300">

              <li>
                ⚡ Full-stack SaaS applications
              </li>

              <li>
                ⚡ Backend architecture and APIs
              </li>

              <li>
                ⚡ Cloud deployment and DevOps workflows
              </li>

              <li>
                ⚡ Monitoring and infrastructure tooling
              </li>

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}