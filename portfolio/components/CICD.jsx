"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/SectionReveal";

const pipeline = [
  {
    title: "Development",
    description: "Changes are developed and tested locally.",
    tool: "Git",
  },
  {
    title: "Version Control",
    description: "Production-ready changes are committed and pushed.",
    tool: "GitHub",
  },
  {
    title: "Build",
    description: "The application is installed, compiled and validated.",
    tool: "Next.js",
  },
  {
    title: "Deployment",
    description: "Successful changes are automatically deployed.",
    tool: "Vercel / Render",
  },
  {
    title: "Production",
    description: "The application is available to users.",
    tool: "danrow.tech",
  },
];

export default function CICD() {
  return (
    <SectionReveal>
      <section
        id="cicd"
        className="bg-zinc-900 px-6 py-28 text-white"
      >
        <div className="mx-auto max-w-7xl">

          <div className="max-w-4xl">

            <span className="font-semibold uppercase tracking-[0.3em] text-emerald-400">
              DevOps
            </span>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Production CI/CD Workflow
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              The portfolio and MonitorX follow a Git-based deployment
              workflow where changes move from development to production
              through version control and automated deployment pipelines.
            </p>

          </div>

          <div className="mt-16 space-y-5">

            {pipeline.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="flex flex-col gap-5 rounded-3xl border border-zinc-800 bg-zinc-950 p-6 md:flex-row md:items-center"
              >

                <div className="flex items-center gap-4 md:w-64">

                  <span
                    className="
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-emerald-500
                      font-bold
                      text-black
                    "
                  >
                    {index + 1}
                  </span>

                  <h3 className="text-xl font-semibold">
                    {step.title}
                  </h3>

                </div>

                <p className="flex-1 text-zinc-400">
                  {step.description}
                </p>

                <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
                  {step.tool}
                </span>

              </motion.div>
            ))}

          </div>

          <div className="mt-12 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-8">

            <p className="font-mono text-sm leading-8 text-zinc-300">
              git add .<br />
              git commit -m "production change"<br />
              git push origin main
            </p>

            <p className="mt-6 text-zinc-400">
              Pushes to the production branch trigger the deployment
              pipeline, reducing manual deployment steps and keeping
              production synchronized with the repository.
            </p>

          </div>

        </div>
      </section>
    </SectionReveal>
  );
}