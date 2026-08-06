"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionReveal from "@/components/SectionReveal";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setStatus("Sending your message...");

    const form = new FormData(e.target);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
        }),
      });

      if (response.ok) {
        setStatus("✅ Thanks! I'll get back to you soon.");
        e.target.reset();
      } else {
        setStatus("⚠️ Something went wrong.");
      }
    } catch {
      setStatus("⚠️ Network error. Please try again.");
    }

    setLoading(false);
  }

  return (
    <SectionReveal>
      <section
        id="contact"
        className="min-h-screen bg-zinc-950 px-6 py-28 text-white"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <span className="uppercase tracking-[0.3em] text-emerald-400">
              Contact
            </span>

            <h2 className="mt-4 text-5xl font-bold">
              Let's Build Something Great
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 text-zinc-400">
              Whether you need a full-stack application, backend API,
              cloud-native deployment or infrastructure monitoring
              solution, I'd love to hear about your project.
            </p>

          </div>

          <div className="grid gap-12 lg:grid-cols-2">

            {/* Left */}

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .7 }}
              className="space-y-8"
            >

              <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

                <h3 className="text-2xl font-semibold">
                  Contact Information
                </h3>

                <div className="mt-8 space-y-6">

                  <div>
                    <p className="text-zinc-500">
                      Email
                    </p>

                    <a
                      href="mailto:danielmusyoki48@gmail.com"
                      className="text-lg text-emerald-400 hover:underline"
                    >
                 danielmusyoki48@gmail.com
                    </a>
                  </div>

                  <div>
                    <p className="text-zinc-500">
                      GitHub
                    </p>

                    <a
                      href="https://github.com/DanHexaForge"
                      target="_blank"
                      className="text-lg hover:text-emerald-400"
                    >
                      github.com/DanHexaForge
                    </a>
                  </div>

                  <div>
                    <p className="text-zinc-500">
                      LinkedIn
                    </p>

                    <a
                      href="https://linkedin.com/in/daniel-wambua-067653142/"
                      target="_blank"
                      className="text-lg hover:text-emerald-400"
                    >
                      linkedin.com/in/daniel-wambua-067653142/
                    </a>
                  </div>

                  <div>
                    <p className="text-zinc-500">
                      Location
                    </p>

                    <p className="text-lg">
                      Kenya • Remote Worldwide
                    </p>
                  </div>

                </div>

              </div>

              <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-8">

                <h3 className="text-2xl font-semibold">
                  Currently Available
                </h3>

                <p className="mt-4 leading-8 text-zinc-300">
                  ✔ Freelance Projects
                  <br />
                  ✔ Backend Development
                  <br />
                  ✔ SaaS Development
                  <br />
                  ✔ Cloud & DevOps
                  <br />
                  ✔ Infrastructure Monitoring
                </p>

              </div>

            </motion.div>

            {/* Right */}

            <motion.form
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .7 }}
              onSubmit={handleSubmit}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8"
            >

              <h3 className="mb-8 text-2xl font-semibold">
                Send a Message
              </h3>

              <div className="space-y-6">

                <input
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-4 outline-none transition focus:border-emerald-500"
                />

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-4 outline-none transition focus:border-emerald-500"
                />

                <textarea
                  name="message"
                  required
                  rows={7}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-4 outline-none transition focus:border-emerald-500"
                />

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: .96 }}
                  disabled={loading}
                  className="w-full rounded-full bg-emerald-500 py-4 font-semibold text-black transition hover:bg-emerald-400 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                </motion.button>

                <p className="text-center text-zinc-400">
                  {status}
                </p>

              </div>

            </motion.form>

          </div>

        </div>
      </section>
    </SectionReveal>
  );
}