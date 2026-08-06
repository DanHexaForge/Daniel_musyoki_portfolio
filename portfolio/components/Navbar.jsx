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
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-lg">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold text-white transition-all duration-300 hover:scale-105"
        >
          Dan<span className="text-emerald-400">Row</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                relative
                text-sm
                font-medium
                text-zinc-400
                transition-all
                duration-300
                hover:text-emerald-400
                after:absolute
                after:-bottom-1
                after:left-0
                after:h-[2px]
                after:w-0
                after:bg-emerald-400
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="
            rounded-lg
            p-2
            text-white
            transition-all
            duration-300
            hover:bg-zinc-800
            hover:scale-110
            md:hidden
          "
          aria-label="Toggle menu"
        >
          <span className="text-2xl">
            {open ? "✕" : "☰"}
          </span>
        </button>

      </div>

      {/* Mobile Menu */}
      <div
        className={`
          overflow-hidden
          border-t border-zinc-800
          bg-zinc-950/95
          backdrop-blur-lg
          transition-all
          duration-300
          ease-in-out
          md:hidden
          ${
            open
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0 border-transparent"
          }
        `}
      >
        <div className="flex flex-col px-6 py-4">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="
                rounded-lg
                px-4
                py-3
                text-zinc-300
                transition-all
                duration-300
                hover:bg-zinc-900
                hover:translate-x-2
                hover:text-emerald-400
              "
            >
              {link.name}
            </a>
          ))}

        </div>
      </div>

    </nav>
  );
}