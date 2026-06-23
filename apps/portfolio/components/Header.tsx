"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, ExternalLink, Menu, X, Sun, Moon } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || "dark";
    setTheme(initialTheme);
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2 font-bold text-xl tracking-tight text-foreground">
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">&lt;</span>
          <span>Alex.dev</span>
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent"> /&gt;</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#hero" className="text-muted-foreground hover:text-foreground transition">Home</a>
          <a href="#projects" className="text-muted-foreground hover:text-foreground transition">Projects</a>
          <a href="#skills" className="text-muted-foreground hover:text-foreground transition">Skills</a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition">Contact</a>
          <a 
            href="http://localhost:3001" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 text-primary hover:brightness-110 font-semibold"
          >
            <BookOpen className="w-4 h-4" />
            DevBlog
            <ExternalLink className="w-3 h-3" />
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full border border-border bg-card/40 hover:bg-muted text-foreground transition-all duration-200"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-primary" />}
          </button>
          
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-muted-foreground hover:text-foreground">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-border py-4 px-6 flex flex-col space-y-4 text-muted-foreground">
          <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="hover:text-foreground">Home</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-foreground">Projects</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-foreground">Skills</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-foreground">Contact</a>
          <a 
            href="http://localhost:3001" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-primary font-semibold"
          >
            <BookOpen className="w-4 h-4" />
            DevBlog
          </a>
        </div>
      )}
    </header>
  );
}
