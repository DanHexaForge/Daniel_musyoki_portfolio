"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/SectionReveal";

const projects = [
  {
    title: "MonitorX",
    description:
      "Production-grade infrastructure monitoring SaaS featuring real-time metrics, WebSocket updates, container monitoring, intelligent alerting, JWT authentication, PostgreSQL, Docker, and cloud deployment.",
    stack: [
      "Next.js",
      "Fastify",
      "Socket.IO",
      "PostgreSQL",
      "Docker",
      "Neon",
      "JWT",
      "Render",
    ],
    live: "https://app.danrow.tech",
    github: "https://github.com/DanHexaForge/monitoring-saas",
    featured: true,
  },

  {
    title: "Js Calculator",
    description:
      "A react-based calculator application with a modern UI and responsive design.",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    live: "https://codepen.io/DanHexaForge/pen/LEVPmwM",
    github: "https://github.com/DanHexaForge/DanHexaForge.github.io",
    featured: true,
  },



  {
    title: "American–British Translator",
    description:
      "Cloud-native translation service containerized with Docker and deployed using Kubernetes while following modern DevOps workflows.",
    stack: [
      "Docker",
      "Kubernetes",
      "Linux",
      "Cloud Native",
    ],
    github: "https://github.com/DanHexaForge/american-british-translator",
  },

  {
    title: "Data Visualization Applications",
    description:
      "Interactive dashboards and visualizations built with D3.js, SVG and JavaScript for exploring complex datasets.",
    stack: [
      "JavaScript",
      "D3.js",
      "SVG",
    ],
  },

  {
    title: "React Applications",
    description:
      "Modern frontend applications demonstrating reusable components, state management, responsive interfaces and clean architecture.",
    stack: [
      "React",
      "Redux",
      "Tailwind CSS",
    ],
  },

  {
    title: "PostgreSQL Database Projects",
    description:
      "Relational database projects including World Cup Database, Salon Scheduler, Periodic Table Database and SQL automation scripts.",
    stack: [
      "PostgreSQL",
      "SQL",
      "Bash",
    ],
  },
];

export default function Projects() {
  return (
    <SectionReveal>
    <section
      id="projects"
      className="min-h-screen bg-zinc-900 py-28 px-6 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="uppercase tracking-[0.3em] text-emerald-400">
            Portfolio
          </span>

          <h2 className="mt-4 text-5xl font-bold">
            Selected Projects
          </h2>

          <p className="mt-5 max-w-3xl text-xl leading-8 text-zinc-400">
            A collection of production applications demonstrating
            full-stack engineering, cloud-native development,
            automation, DevOps workflows and database design.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className={`
                rounded-3xl
                border
                bg-zinc-950
                p-8
                transition-all
                duration-500
                hover:shadow-2xl
                hover:shadow-emerald-500/10
                ${
                  project.featured
                    ? "border-emerald-500 md:col-span-2"
                    : "border-zinc-800 hover:border-zinc-700"
                }
              `}
            >

              <div className="flex items-center justify-between">

                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                {project.featured && (
                  <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Featured
                  </span>
                )}

              </div>

              <p className="mt-5 leading-8 text-zinc-400">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                {project.stack.map((tech) => (

                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="
                      rounded-full
                      bg-zinc-800
                      px-4
                      py-2
                      text-sm
                      transition-colors
                      duration-300
                      hover:bg-emerald-500
                      hover:text-black
                    "
                  >
                    {tech}
                  </motion.span>

                ))}

              </div>

              <div className="mt-10 flex flex-wrap gap-5">

                {project.live && (
                  <motion.a
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.96 }}
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-2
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
                )}

                {project.github && (
                  <motion.a
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.96 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      rounded-full
                      border
                      border-zinc-700
                      px-6
                      py-3
                      font-semibold
                      text-zinc-300
                      transition-all
                      duration-300
                      hover:border-emerald-400
                      hover:text-emerald-400
                    "
                  >
                    GitHub
                  </motion.a>
                )}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
    </SectionReveal>
  );
}