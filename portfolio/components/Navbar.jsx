"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-zinc-950/80 backdrop-blur border-b border-zinc-800">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <a
          href="/"
          className="text-xl font-bold text-white"
        >
          Dan<span className="text-emerald-400">Row</span>
        </a>


        <div className="hidden md:flex gap-8">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-zinc-400 hover:text-emerald-400 transition"
            >
              {link.name}
            </a>
          ))}

        </div>


        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

      </div>


      {open && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-zinc-300"
            >
              {link.name}
            </a>
          ))}

        </div>
      )}

    </nav>
  );
}