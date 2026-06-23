import React from "react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#01030a] py-12 px-6 text-center text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-bold text-slate-300">Alex Developer © 2026</div>
        <div className="flex space-x-6">
          <a href="#hero" className="hover:text-white transition">Home</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="http://localhost:3001" target="_blank" rel="noopener noreferrer" className="hover:text-white text-violet-400 transition">DevBlog</a>
        </div>
      </div>
    </footer>
  );
}
