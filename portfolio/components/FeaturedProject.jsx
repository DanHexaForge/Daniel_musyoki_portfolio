"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/SectionReveal";

const technologies = [
  "Next.js",
  "React",
  "Fastify",
  "Node.js",
  "Socket.IO",
  "PostgreSQL",
  "Neon",
  "Docker",
  "Tailwind CSS",
  "Render",
  "Vercel",
  "GitHub",
];

const features = [
  "Live infrastructure monitoring",
  "Real-time Socket.IO updates",
  "Docker container monitoring",
  "Alert engine",
  "JWT authentication",
  "PostgreSQL + Neon",
  "Production deployment",
];

const stats = [
  ["Architecture", "Event Driven"],
  ["Updates", "Real-Time"],
  ["Database", "PostgreSQL"],
  ["Deployment", "Production"],
];

const screenshots = [
  {
    title: "Dashboard",
    description: "Real-time monitoring overview",
    src: "/projects/monitorx/dashboard-overview.png",
  },
  {
    title: "Live Metrics",
    description: "Infrastructure performance metrics",
    src: "/projects/monitorx/metrics.png",
  },
  {
    title: "Infrastructure",
    description: "Server and container monitoring",
    src: "/projects/monitorx/infrastructure.png",
  },
  {
    title: "Alerts",
    description: "Monitoring rules and alert management",
    src: "/projects/monitorx/alerts.png",
  },
];

export default function FeaturedProject() {
  return (
    <SectionReveal>
      <section
        id="featured"
        className="bg-zinc-950 px-6 py-32 text-white"
      >
        <div className="mx-auto max-w-7xl">

          {/* PROJECT HEADER */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <span className="font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Featured Project
            </span>

            <h2 className="mt-5 text-5xl font-bold md:text-7xl">
              MonitorX
            </h2>

            <p className="mt-6 text-xl leading-8 text-zinc-400 md:text-2xl">
              Production infrastructure monitoring SaaS built to
              collect, process and visualize live infrastructure
              telemetry.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <motion.a
                href="https://app.danrow.tech"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-full bg-emerald-500 px-7 py-3 font-semibold text-black transition-shadow duration-300 hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/20"
              >
                Live Demo →
              </motion.a>

              <motion.a
                href="https://github.com/DanHexaForge/monitoring-saas"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-full border border-zinc-700 px-7 py-3 font-semibold transition-all duration-300 hover:border-emerald-400 hover:text-emerald-400"
              >
                View Source
              </motion.a>

            </div>
          </motion.div>

          {/* SCREENSHOT SHOWCASE */}

          <div className="mt-20 grid gap-6 md:grid-cols-2">

            {screenshots.map((shot, index) => (
              <motion.div
                key={shot.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10"
              >

                <div className="aspect-video overflow-hidden bg-zinc-900">

                  <img
                    src={shot.src}
                    alt={`${shot.title} screenshot of MonitorX`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                </div>

                <div className="p-6">

                  <h3 className="text-xl font-semibold">
                    {shot.title}
                  </h3>

                  <p className="mt-2 text-zinc-500">
                    {shot.description}
                  </p>

                </div>

              </motion.div>
            ))}

          </div>

          {/* OVERVIEW */}

          <div className="mt-24 grid gap-12 lg:grid-cols-2">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                Engineering
              </span>

              <h3 className="mt-4 text-4xl font-bold">
                Built for real infrastructure
              </h3>

              <p className="mt-6 leading-8 text-zinc-300">
                MonitorX continuously collects infrastructure
                metrics, processes monitoring data, evaluates
                alert rules and stores historical information in
                PostgreSQL.
              </p>

              <p className="mt-5 leading-8 text-zinc-400">
                Real-time updates are delivered through Socket.IO
                while the Next.js dashboard provides operators
                with a centralized view of infrastructure health.
              </p>
            </motion.div>

            {/* FEATURES */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8"
            >
              <h3 className="text-2xl font-semibold">
                Key Features
              </h3>

              <div className="mt-7 space-y-4">

                {features.map((feature) => (
                  <motion.div
                    key={feature}
                    whileHover={{ x: 8 }}
                    className="flex items-center gap-3 text-zinc-300"
                  >
                    <span className="text-emerald-400">
                      ✓
                    </span>

                    {feature}
                  </motion.div>
                ))}

              </div>
            </motion.div>

          </div>

          {/* TECHNOLOGY */}

          <div className="mt-24">

            <h3 className="text-3xl font-bold">
              Technology Stack
            </h3>

            <div className="mt-8 flex flex-wrap gap-3">

              {technologies.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400 transition-all duration-300 hover:bg-emerald-500 hover:text-black"
                >
                  {tech}
                </motion.span>
              ))}

            </div>

          </div>

          {/* PROJECT STATS */}

          <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-4">

            {stats.map(([title, value]) => (
              <motion.div
                key={title}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-300 hover:border-emerald-500/40"
              >
                <p className="text-sm text-zinc-500">
                  {title}
                </p>

                <p className="mt-2 text-xl font-bold">
                  {value}
                </p>
              </motion.div>
            ))}

          </div>

          {/* ARCHITECTURE PLACEHOLDER */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900"
          >

            <div className="p-8">

              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                Architecture
              </span>

              <h3 className="mt-3 text-3xl font-bold">
                MonitorX System Architecture
              </h3>

              <p className="mt-4 max-w-3xl text-zinc-400">
                The architecture diagram will be added here as
                part of the project case study.
              </p>

            </div>

            <div className="aspect-[16/7] bg-zinc-950">

              <img
                src="/projects/monitorx/architecture.png"
                alt="MonitorX system architecture"
                className="h-full w-full object-contain"
              />

            </div>

          </motion.div>

        </div>
      </section>
    </SectionReveal>
  );
}