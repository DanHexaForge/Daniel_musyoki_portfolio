"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/SectionReveal";

const experience = [
  {
    role: "Independent Software Engineer",
    period: "2025 — Present",
    company: "Self-Directed Engineering Projects",
    achievements: [
      "Designed and built MonitorX, a production-ready infrastructure monitoring SaaS.",
      "Architected scalable REST APIs using Node.js and Fastify.",
      "Implemented real-time metrics streaming with Socket.IO.",
      "Designed PostgreSQL databases hosted on Neon with production deployment.",
      "Deployed production services using Render and Vercel with GitHub-based CI/CD.",
    ],
  },
  {
    role: "Cloud Native & DevOps Engineer",
    period: "2025 — Present",
    company: "Personal Engineering Lab",
    achievements: [
      "Containerized applications using Docker.",
      "Worked with Kubernetes Deployments, Pods, Services and ConfigMaps.",
      "Automated Linux workflows using Bash, Python and Ansible.",
      "Implemented cloud-native deployment workflows and observability practices.",
      "Managed production-ready environments following DevOps best practices.",
    ],
  },
];

const certifications = [
  {
    title: "KCNA",
    subtitle: "Kubernetes & Cloud Native Associate",
  },
  {
    title: "CKAD",
    subtitle: "Certified Kubernetes Application Developer",
  },
];

export default function Experience() {
  return (
    <SectionReveal>
      <section
        id="experience"
        className="min-h-screen bg-zinc-950 px-6 py-28 text-white"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-20 text-center">

            <span className="uppercase tracking-[0.3em] text-emerald-400">
              Experience
            </span>

            <h2 className="mt-4 text-5xl font-bold">
              Engineering Experience
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 text-zinc-400">
              Building production software across full-stack development,
              backend engineering, cloud infrastructure, DevOps automation
              and modern deployment workflows.
            </p>

          </div>

          <div className="space-y-12">

            {experience.map((job) => (

              <motion.div
                key={job.role}
                whileHover={{ y: -6 }}
                transition={{ duration: .25 }}
                className="rounded-3xl border border-zinc-800 bg-zinc-900 p-10 transition hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/10"
              >

                <div className="flex flex-col justify-between gap-4 md:flex-row">

                  <div>

                    <h3 className="text-3xl font-bold">
                      {job.role}
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      {job.company}
                    </p>

                  </div>

                  <div className="rounded-full bg-emerald-500/10 px-5 py-2 text-emerald-400 h-fit">
                    {job.period}
                  </div>

                </div>

                <ul className="mt-8 space-y-4">

                  {job.achievements.map((item) => (

                    <motion.li
                      key={item}
                      whileHover={{ x: 6 }}
                      className="flex gap-4 text-zinc-300"
                    >

                      <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400" />

                      <span>{item}</span>

                    </motion.li>

                  ))}

                </ul>

              </motion.div>

            ))}

          </div>

          {/* Engineering Highlights */}

          <div className="mt-24">

            <h3 className="mb-10 text-3xl font-bold">
              Engineering Highlights
            </h3>

            <div className="grid gap-8 md:grid-cols-4">

              {[
                {
                  number: "6+",
                  label: "Production Projects",
                },
                {
                  number: "100%",
                  label: "Cloud Deployed",
                },
                {
                  number: "Docker",
                  label: "Containerized",
                },
                {
                  number: "CI/CD",
                  label: "Automated Delivery",
                },
              ].map((item) => (

                <motion.div
                  key={item.label}
                  whileHover={{
                    y: -6,
                    scale: 1.03,
                  }}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center"
                >

                  <h4 className="text-4xl font-black text-emerald-400">
                    {item.number}
                  </h4>

                  <p className="mt-3 text-zinc-400">
                    {item.label}
                  </p>

                </motion.div>

              ))}

            </div>

          </div>

          {/* Certifications */}

          <div className="mt-24">

            <h3 className="mb-10 text-3xl font-bold">
              Certifications
            </h3>

            <div className="grid gap-8 md:grid-cols-2">

              {certifications.map((cert) => (

                <motion.div
                  key={cert.title}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-8 transition"
                >

                  <h4 className="text-3xl font-bold text-emerald-400">
                    {cert.title}
                  </h4>

                  <p className="mt-3 text-zinc-300">
                    {cert.subtitle}
                  </p>

                </motion.div>

              ))}

            </div>

          </div>

        </div>
      </section>
    </SectionReveal>
  );
}