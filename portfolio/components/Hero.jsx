"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center bg-zinc-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-1/4 top-28 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />

        <div className="absolute right-1/4 bottom-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:42px_42px]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
        >

          {/* Status */}

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2">

            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />

            <span className="text-sm text-emerald-300">
              Available for Freelance & Full-Time
            </span>

          </div>

          {/* Heading */}

          <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight">

            Building

            <span className="block text-emerald-400">
              Production Software
            </span>

            for the Cloud

          </h1>

          {/* Description */}

          <p className="mt-8 max-w-2xl text-xl leading-8 text-zinc-400">

            Software Engineer specializing in scalable SaaS platforms,
            cloud-native infrastructure, backend architecture and
            real-time monitoring systems built with modern web
            technologies.

          </p>

          {/* CTA */}

          <div className="mt-12 flex flex-wrap gap-5">

            <a
              href="#projects"
              className="rounded-full bg-emerald-500 px-8 py-4 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/30"
            >
              View Portfolio
            </a>

            <a
              href="#contact"
              className="rounded-full border border-zinc-700 px-8 py-4 font-semibold transition-all duration-300 hover:border-emerald-400 hover:text-emerald-400 hover:-translate-y-1"
            >
              Hire Me
            </a>

            <a
              href="Daniel_musyoki_devops_resume.pdf"
              className="rounded-full border border-zinc-800 px-8 py-4 transition-all duration-300 hover:border-white"
            >
              Download CV
            </a>

          </div>
          <motion.a
  href="/resume/daniel-musyoki-resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05, y: -2 }}
  whileTap={{ scale: 0.96 }}
  className="
    rounded-full
    border
    border-zinc-700
    px-7
    py-3
    font-semibold
    text-zinc-200
    transition-all
    duration-300
    hover:border-emerald-400
    hover:text-emerald-400
  "
>
  View Resume
</motion.a>

          {/* Quick Stats */}

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">

            <div>

              <h3 className="text-4xl font-bold text-emerald-400">
                6+
              </h3>

              <p className="mt-2 text-zinc-500">
                Production Projects
              </p>

            </div>

            <div>

              <h3 className="text-4xl font-bold text-emerald-400">
                KCNA
              </h3>

              <p className="mt-2 text-zinc-500">
                Kubernetes
              </p>

            </div>

            <div>

              <h3 className="text-4xl font-bold text-emerald-400">
                CKAD
              </h3>

              <p className="mt-2 text-zinc-500">
                Cloud Native
              </p>

            </div>

            <div>

              <h3 className="text-4xl font-bold text-emerald-400">
                SaaS
              </h3>

              <p className="mt-2 text-zinc-500">
                Production Ready
              </p>

            </div>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: .2, duration: .7 }}
          className="relative"
        >

          {/* MonitorX Screenshot */}

          <div className="rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">

            <img
              src="/images/monitorx/hero-dashboard.png"
              alt="MonitorX Dashboard"
              className="w-full object-cover"
            />

          </div>

          {/* Floating Card */}

          <div className="absolute -bottom-8 -left-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">

            <p className="text-zinc-500 text-sm">
              Latest Project
            </p>

            <h3 className="mt-2 text-xl font-bold">
              MonitorX
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              Infrastructure Monitoring SaaS
            </p>

          </div>

          {/* Avatar */}

          <div className="absolute -top-8 -right-8 rounded-full border-4 border-zinc-950 overflow-hidden h-24 w-24 shadow-xl">

            <img
              src="/images/profile.JPG"
              alt="Daniel Musyoki"
              className="h-full w-full object-cover"
            />

          </div>

        </motion.div>

      </div>

    </section>
  );
}