"use client";

import React, { useState, useEffect } from "react";
import { ExternalLink, Github, Layers } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@repo/ui";

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  technologies: string[];
  featured: boolean;
}

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeTab, setActiveTab] = useState<string>("All");

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    fetch(`${apiUrl}/projects`)
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => {
        console.warn("Backend offline, using fallback client data.");
        setProjects([
          {
            id: "p1",
            title: "AI Code Companion",
            description: "An AI-powered pair programming extension that helps developers write tests, refactor code, and explain codebases dynamically.",
            imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
            demoUrl: "#",
            githubUrl: "https://github.com",
            technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Node.js", "OpenAI API"],
            featured: true
          },
          {
            id: "p2",
            title: "Minimalist E-Commerce Platform",
            description: "A headless, high-performance commerce portal featuring microservices, Stripe payment processing, and interactive product grids.",
            imageUrl: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop&q=60",
            demoUrl: "#",
            githubUrl: "https://github.com",
            technologies: ["Next.js", "Express", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
            featured: true
          },
          {
            id: "p3",
            title: "DevMetrics Dashboard",
            description: "A comprehensive developer analytics tool tracking Git metrics, deployment frequencies, and team collaboration cycles.",
            imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
            demoUrl: "#",
            githubUrl: "https://github.com",
            technologies: ["React", "Express", "MongoDB", "Mongoose", "Tailwind CSS", "Recharts"],
            featured: false
          }
        ]);
      });
  }, []);

  const uniqueTechnologies = ["All", ...Array.from(new Set(projects.flatMap((p) => p.technologies)))];

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter((p) => p.technologies.includes(activeTab));

  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Projects</h2>
          <p className="text-slate-400 max-w-lg">A curated selection of production-grade systems I built from scratch.</p>
        </div>

        {/* Filtering tabs */}
        <div className="flex flex-wrap gap-2 mt-6 md:mt-0 max-w-full overflow-x-auto pb-2">
          {uniqueTechnologies.slice(0, 5).map((tech) => (
            <button
              key={tech}
              onClick={() => setActiveTab(tech)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition duration-200 ${
                activeTab === tech
                  ? "bg-primary/20 text-primary border-primary/50"
                  : "bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="flex flex-col h-full group">
            <div className="relative h-48 w-full overflow-hidden rounded-t-xl bg-slate-900 border-b border-white/5">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex items-center justify-center h-full w-full text-slate-700">
                  <Layers className="w-12 h-12" />
                </div>
              )}
            </div>
            <CardHeader className="p-5 flex-grow">
              <CardTitle className="group-hover:text-primary transition-colors duration-200">
                {project.title}
              </CardTitle>
              <CardDescription className="line-clamp-3 mt-2 text-muted-foreground font-light">
                {project.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="px-5 pb-4">
              <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-muted text-[10px] text-muted-foreground border border-border">
                      {tech}
                    </span>
                  ))}
              </div>
            </CardContent>
            <CardFooter className="px-5 py-4 border-t border-border flex gap-4">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs text-primary font-semibold hover:opacity-80 gap-1"
                >
                  Live Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs text-muted-foreground font-semibold hover:text-foreground gap-1"
                >
                  GitHub <Github className="w-3.5 h-3.5" />
                </a>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
