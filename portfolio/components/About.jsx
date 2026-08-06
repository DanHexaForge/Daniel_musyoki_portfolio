"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/SectionReveal";

const timeline = [
  {
    title: "Frontend Foundations",
    description:
      "Started with responsive web development, modern JavaScript, React and Next.js, building clean user experiences and reusable component architectures.",
  },
  {
    title: "Backend Engineering",
    description:
      "Expanded into API development with Node.js, Fastify and PostgreSQL, designing secure authentication, scalable services and production-ready databases.",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Adopted Docker, Kubernetes, CI/CD workflows, Linux automation, Bash scripting and cloud-native deployment practices to build resilient systems.",
  },
  {
    title: "Today",
    description:
      "Building production SaaS platforms like MonitorX with real-time monitoring, alerting, infrastructure observability and scalable cloud architecture.",
  },
];

export default function About() {
  return (
    <SectionReveal>
      <section
        id="about"
        className="min-h-screen flex items-center bg-zinc-950 px-6 py-28 text-white"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="mb-16"
          >
            <span className="uppercase tracking-[0.3em] text-emerald-400">
              About
            </span>

            <h2 className="mt-4 text-5xl font-bold">
              Building Software That Scales
            </h2>

            <p className="mt-6 max-w-3xl text-xl leading-8 text-zinc-400">
              My focus is designing reliable software systems—from
              intuitive frontend experiences to scalable backend
              services, cloud infrastructure and production
              deployments. I enjoy solving engineering problems that
              require performance, reliability and clean architecture.
            </p>
          </motion.div>

          <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">

            {/* Left */}

            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .7 }}
            >

              <h3 className="mb-10 text-3xl font-semibold">
                Engineering Journey
              </h3>

              <div className="space-y-10">

                {timeline.map((item, index) => (

                  <motion.div
                    key={item.title}
                    whileHover={{ x: 8 }}
                    className="relative pl-10"
                  >

                    <div className="absolute left-0 top-2 h-full w-px bg-zinc-800" />

                    <div className="absolute left-[-7px] top-2 h-4 w-4 rounded-full bg-emerald-400" />

                    <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
                      Step {index + 1}
                    </span>

                    <h4 className="mt-2 text-2xl font-semibold">
                      {item.title}
                    </h4>

                    <p className="mt-3 leading-8 text-zinc-400">
                      {item.description}
                    </p>

                  </motion.div>

                ))}

              </div>

            </motion.div>

            {/* Right */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .7 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8"
            >

              <h3 className="text-2xl font-semibold">
                Core Expertise
              </h3>

              <div className="mt-8 space-y-5">

                {[
                  "Production SaaS Development",
                  "REST APIs & Backend Architecture",
                  "Real-Time Systems & WebSockets",
                  "Docker & Kubernetes",
                  "CI/CD & GitHub Actions",
                  "Linux & Bash Automation",
                  "Infrastructure Monitoring",
                  "Cloud-Native Workflows",
                ].map((skill) => (

                  <motion.div
                    key={skill}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 rounded-xl border border-zinc-800 px-5 py-4 transition-colors hover:border-emerald-500"
                  >

                    <div className="h-2 w-2 rounded-full bg-emerald-400" />

                    <span className="text-zinc-300">
                      {skill}
                    </span>

                  </motion.div>

                ))}

              </div>

              <motion.a
                href="#experience"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: .97 }}
                className="mt-10 inline-flex rounded-full bg-emerald-500 px-7 py-3 font-semibold text-black transition hover:bg-emerald-400"
              >
                View Experience →
              </motion.a>

            </motion.div>

          </div>

        </div>
      </section>
    </SectionReveal>
  );
}