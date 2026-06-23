import React from "react";

export function Stats() {
  return (
    <section className="border-y border-white/5 bg-[#030712]/50 backdrop-blur-sm py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">5+</div>
          <div className="text-slate-400 text-xs md:text-sm mt-1 uppercase tracking-widest font-semibold">Years Experience</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">25+</div>
          <div className="text-slate-400 text-xs md:text-sm mt-1 uppercase tracking-widest font-semibold">Completed Apps</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">1.2k+</div>
          <div className="text-slate-400 text-xs md:text-sm mt-1 uppercase tracking-widest font-semibold">Git Commits</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">100%</div>
          <div className="text-slate-400 text-xs md:text-sm mt-1 uppercase tracking-widest font-semibold">Success Rate</div>
        </div>
      </div>
    </section>
  );
}
