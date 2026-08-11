"use client";

import { motion } from "motion/react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-white">

      <div className="max-w-xl text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-7xl font-bold text-emerald-400"
        >
          404
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-4xl font-bold"
        >
          Page not found
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-5 text-lg leading-8 text-zinc-400"
        >
          Looks like this route doesn't exist. Let's get you
          back to the portfolio.
        </motion.p>

        <motion.a
          href="/"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="
            mt-8
            inline-flex
            rounded-full
            bg-emerald-500
            px-7
            py-3
            font-semibold
            text-black
            transition-all
            duration-300
            hover:bg-emerald-400
            hover:shadow-xl
            hover:shadow-emerald-500/20
          "
        >
          Back to Portfolio →
        </motion.a>

      </div>

    </main>
  );
}