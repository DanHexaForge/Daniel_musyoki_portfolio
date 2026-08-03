"use client";

export default function Hero() {
  return (
    <section className="min-h-screen pt-24 flex items-center justify-center bg-zinc-950 text-white px-6">

      <div className="max-w-5xl text-center">

        <p className="text-emerald-400 text-lg mb-4">
          Full Stack Developer
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Building scalable web applications
          <span className="block text-emerald-400">
            with modern technologies
          </span>
        </h1>

        <p className="mt-8 text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto">
          I design and develop production-ready applications using
          JavaScript, React, Next.js, Node.js, PostgreSQL and cloud
          infrastructure.
        </p>


        <div className="mt-10 flex justify-center gap-5">

          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition"
          >
            View Projects
          </a>


          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-zinc-700 hover:border-emerald-400 transition"
          >
            Contact Me
          </a>

        </div>


        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">

          <div>
            <p className="text-3xl font-bold">
              3+
            </p>
            <p className="text-zinc-500">
              Full Stack Projects
            </p>
          </div>


          <div>
            <p className="text-3xl font-bold">
              Next.js
            </p>
            <p className="text-zinc-500">
              Frontend
            </p>
          </div>


          <div>
            <p className="text-3xl font-bold">
              Node.js
            </p>
            <p className="text-zinc-500">
              Backend
            </p>
          </div>


          <div>
            <p className="text-3xl font-bold">
              PostgreSQL
            </p>
            <p className="text-zinc-500">
              Database
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}