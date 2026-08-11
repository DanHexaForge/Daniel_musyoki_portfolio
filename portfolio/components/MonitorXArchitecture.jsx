"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/SectionReveal";

const layers = [
  {
    title: "Infrastructure",
    items: ["Servers", "Docker Containers", "Monitoring Agent"],
  },
  {
    title: "Ingestion",
    items: ["Fastify API", "REST Endpoints", "Metrics Collection"],
  },
  {
    title: "Processing",
    items: ["Monitoring Engine", "Alert Engine", "Background Cycles"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "Neon", "Historical Metrics"],
  },
  {
    title: "Realtime",
    items: ["Socket.IO", "Live Events", "Dashboard Updates"],
  },
  {
    title: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
];

export default function MonitorXArchitecture() {
  return (
    <SectionReveal>
      <section
        id="architecture"
        className="bg-zinc-950 px-6 py-28 text-white"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <span className="font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Engineering
            </span>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              MonitorX Architecture
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              MonitorX separates infrastructure collection, backend
              processing, persistence, real-time communication and
              presentation into distinct layers.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {layers.map((layer, index) => (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -6 }}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-zinc-900
                  p-7
                  transition-all
                  duration-300
                  hover:border-emerald-500/50
                  hover:shadow-xl
                  hover:shadow-emerald-500/10
                "
              >
                <div className="flex items-center gap-4">

                  <span
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      bg-emerald-500/10
                      font-bold
                      text-emerald-400
                    "
                  >
                    {index + 1}
                  </span>

                  <h3 className="text-xl font-semibold">
                    {layer.title}
                  </h3>

                </div>

                <div className="mt-6 space-y-3">

                  {layer.items.map((item) => (
                    <div
                      key={item}
                      className="
                        rounded-xl
                        bg-zinc-950
                        px-4
                        py-3
                        text-sm
                        text-zinc-300
                      "
                    >
                      {item}
                    </div>
                  ))}

                </div>

              </motion.div>
            ))}

          </div>

          {/* FLOW */}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              mt-16
              overflow-x-auto
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-900
              p-8
            "
          >

            <h3 className="text-2xl font-semibold">
              Data Flow
            </h3>

            <div className="mt-10 flex min-w-[900px] items-center justify-center gap-3">

              {[
                "Servers",
                "Agent",
                "Fastify API",
                "Monitoring Engine",
                "PostgreSQL",
                "Socket.IO",
                "Next.js",
              ].map((item, index, array) => (
                <div key={item} className="flex items-center gap-3">

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="
                      rounded-2xl
                      border
                      border-emerald-500/30
                      bg-zinc-950
                      px-5
                      py-4
                      text-center
                      text-sm
                      font-semibold
                      text-emerald-400
                    "
                  >
                    {item}
                  </motion.div>

                  {index < array.length - 1 && (
                    <span className="text-xl text-zinc-600">
                      →
                    </span>
                  )}

                </div>
              ))}

            </div>

          </motion.div>

        </div>
      </section>
    </SectionReveal>
  );
}