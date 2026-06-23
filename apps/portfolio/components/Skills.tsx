import React from "react";
import { Code2, Server, Database, Cpu } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@repo/ui";

export function Skills() {
  const skills = [
    { category: "Frontend", icon: <Code2 className="w-5 h-5 text-violet-400" />, items: ["React.js", "Next.js", "Tailwind CSS", "Shadcn UI", "Framer Motion", "TypeScript"] },
    { category: "Backend", icon: <Server className="w-5 h-5 text-indigo-400" />, items: ["Node.js", "Express", "RESTful APIs", "JWT Auth", "Helmet", "Cors"] },
    { category: "Database & ORM", icon: <Database className="w-5 h-5 text-pink-400" />, items: ["PostgreSQL", "MongoDB", "Prisma ORM", "Mongoose", "Redis", "SQL"] },
    { category: "DevOps & Tools", icon: <Cpu className="w-5 h-5 text-emerald-400" />, items: ["Docker", "Git/GitHub", "PNPM Workspaces", "Turborepo", "Vercel", "CI/CD"] },
  ];

  return (
    <section id="skills" className="py-20 px-6 border-t border-white/5 bg-slate-950/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Technical Arsenal</h2>
          <p className="text-slate-400">My fullstack capabilities spanning frontend, backend, databases, and DevOps.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, idx) => (
            <Card key={idx} className="bg-slate-900/40 border-white/5 hover:border-violet-500/20 transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-3 p-5">
                <div className="p-2 rounded bg-white/5 border border-white/5">
                  {skillGroup.icon}
                </div>
                <CardTitle className="text-lg font-bold">{skillGroup.category}</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                <ul className="space-y-2">
                  {skillGroup.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-300 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
