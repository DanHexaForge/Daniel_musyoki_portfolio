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
  "JWT Authentication",
  "PostgreSQL + Neon database",
  "Production deployment",
];

const stats = [
  {
    title: "Architecture",
    value: "Event Driven",
  },
  {
    title: "Deployment",
    value: "Production",
  },
  {
    title: "Updates",
    value: "Real-Time",
  },
  {
    title: "Database",
    value: "PostgreSQL",
  },
];

export default function FeaturedProject() {
  return (
    <SectionReveal>
    <section
      id="featured"
      className="min-h-screen bg-zinc-950 px-6 py-28 text-white"
    >
  
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mb-16"
        >
          <span className="uppercase tracking-[0.3em] font-semibold text-emerald-400">
            Featured Project
          </span>

          <h2 className="mt-4 text-5xl font-bold transition-transform duration-300 hover:scale-[1.02]">
            MonitorX
          </h2>

          <p className="mt-5 max-w-3xl text-xl leading-8 text-zinc-400">
            A production-grade infrastructure monitoring platform
            delivering live server metrics, container monitoring,
            intelligent alerting, authentication and real-time
            dashboards.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            className="space-y-10"
          >

            <div>

              <h3 className="mb-5 text-2xl font-semibold">
                Overview
              </h3>
    {/* Screenshots */}

<div className="mb-14">

  <h3 className="mb-6 text-2xl font-semibold">
    Application Preview
  </h3>

  <div className="grid gap-6 md:grid-cols-2">

    <motion.img
      whileHover={{ scale: 1.02 }}
      src="/images/monitorx/dashboard-overview.png"
      alt="MonitorX Dashboard"
      className="rounded-2xl border border-zinc-800 shadow-xl"
    />

    <motion.img
      whileHover={{ scale: 1.02 }}
      src="/images/monitorx/metrics.png"
      alt="Live Metrics"
      className="rounded-2xl border border-zinc-800 shadow-xl"
    />

  </div>

</div>
              <p className="leading-8 text-zinc-300">
                MonitorX continuously collects infrastructure
                metrics from monitored systems, evaluates alert
                rules, stores data in PostgreSQL and streams
                updates to a modern monitoring dashboard using
                WebSockets.
              </p>

            </div>

            <div>

              <h3 className="mb-5 text-2xl font-semibold">
                Key Features
              </h3>
<div className="mt-14">

  <h3 className="mb-6 text-2xl font-semibold">
    System Architecture
  </h3>

  <img
    src="/images/monitorx/architecture.png"
    alt="MonitorX Architecture"
    className="rounded-2xl border border-zinc-800"
  />

</div>
              <div className="space-y-4">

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

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            whileHover={{
              y: -6,
            }}
            className="
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-900
              p-8
              transition-all
              duration-500
              hover:border-emerald-500
              hover:shadow-2xl
              hover:shadow-emerald-500/10
            "
          >

            <h3 className="mb-8 text-2xl font-semibold">
              Technology Stack
            </h3>
<div className="mb-8 flex flex-wrap gap-3">

  {[
    "Production",
    "Cloud Native",
    "Real-Time",
    "Docker",
    "CI/CD",
    "WebSockets",
  ].map((badge) => (

    <span
      key={badge}
      className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400"
    >
      {badge}
    </span>

  ))}

</div>
            <div className="flex flex-wrap gap-3">

              {technologies.map((tech) => (

                <motion.span
                  key={tech}
                  whileHover={{
                    scale: 1.08,
                  }}
                  whileTap={{
                    scale: .95,
                  }}
                  className="
                    rounded-full
                    bg-emerald-500/10
                    px-4
                    py-2
                    text-sm
                    text-emerald-400
                    transition-all
                    duration-300
                    hover:bg-emerald-500
                    hover:text-black
                  "
                >
                  {tech}
                </motion.span>

              ))}

            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">

              {stats.map((item) => (

                <motion.div
                  key={item.title}
                  whileHover={{
                    y: -5,
                    scale: 1.03,
                  }}
                  className="
                    rounded-2xl
                    bg-zinc-950
                    p-6
                    transition-all
                    duration-300
                    hover:ring-1
                    hover:ring-emerald-500/30
                  "
                >

                  <p className="text-zinc-500">
                    {item.title}
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    {item.value}
                  </p>

                </motion.div>

              ))}

            </div>

            <div className="mt-10 flex flex-wrap gap-5">

              <motion.a
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: .96,
                }}
                href="https://app.danrow.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  rounded-full
                  bg-emerald-500
                  px-6
                  py-3
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  hover:bg-emerald-400
                "
              >
                Live Demo →
              </motion.a>

              <motion.a
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: .96,
                }}
                href="https://github.com/DanHexaForge/monitoring-saas.git"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  rounded-full
                  border
                  border-zinc-700
                  px-6
                  py-3
                  font-semibold
                  transition-all
                  duration-300
                  hover:border-emerald-400
                  hover:text-emerald-400
                "
              >
                GitHub
              </motion.a>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
    </SectionReveal>
  );
}