"use client";

import { motion } from "motion/react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.7 }}
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-zinc-950/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3">

        <div className="flex items-center gap-3">

          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse"></div>

          <span className="text-sm text-zinc-400">
            Building cloud-native applications with React, Node.js & Kubernetes
          </span>

        </div>

        <span className="text-sm text-zinc-500">
          © 2026 Daniel Musyoki · Built with Next.js & Tailwind CSS
        </span>

        <div className="flex items-center gap-6">

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/DanHexaForge"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 transition-colors duration-300 hover:text-emerald-400"
          >
            GitHub
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 transition-colors duration-300 hover:text-emerald-400"
          >
            LinkedIn
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="text-zinc-400 transition-colors duration-300 hover:text-emerald-400"
          >
            Contact
          </motion.a>

        </div>

      </div>
    </motion.footer>
  );
}