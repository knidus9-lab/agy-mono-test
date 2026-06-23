"use client";

import React from "react";
import { ArrowRight, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { Button } from "@repo/ui";

export function Hero() {
  return (
    <section id="hero" className="relative pt-24 pb-20 md:pt-36 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold uppercase tracking-wider animate-pulse">
          <Terminal className="w-3.5 h-3.5" /> Ready for hire
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-tight">
          Architecting high performance{" "}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
            Full-Stack Applications
          </span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
          I am a fullstack software engineer building web projects with Node, Express, Next.js, Postgres, MongoDB, and Tailwind CSS, structured as elegant monorepos.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button size="lg" variant="default" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
            Explore Projects
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Get In Touch
          </Button>
        </div>

        <div className="flex items-center space-x-6 pt-6">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="mailto:alex@example.com" className="text-slate-400 hover:text-white transition">
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
