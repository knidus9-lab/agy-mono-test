"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, ExternalLink, Menu, X, Sun, Moon, LogIn, LogOut, Settings, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "@repo/ui";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const { user, logout } = useAuth();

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
          <BookOpen className="w-5 h-5 text-primary" />
          <a href="/" className="flex items-center space-x-1">
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Alex.</span>
            <span>DevBlog</span>
          </a>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="/" className="text-muted-foreground hover:text-foreground transition">Articles</a>
          {user?.role === "ADMIN" && (
            <a href="/admin" className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition">
              <Settings className="w-4 h-4" />
              Admin Panel
            </a>
          )}
          <a 
            href="http://localhost:3000" 
            className="flex items-center gap-1.5 text-primary hover:brightness-110 font-semibold"
          >
            Back to Portfolio
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          {/* User Section (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex flex-col text-right">
                  <span className="text-sm font-semibold text-foreground">{user.name}</span>
                  <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{user.role}</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 rounded-full border border-border bg-card/40 hover:bg-red-500/10 hover:text-red-400 text-foreground transition-all duration-200"
                  title="Logout"
                >
                  <LogOut className="w-4.5 h-4.5" />
                </button>
              </div>
            ) : (
              <a href="/login">
                <Button variant="outline" size="sm" className="flex items-center gap-1.5">
                  <LogIn className="w-4 h-4" />
                  Sign In
                </Button>
              </a>
            )}
          </div>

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
          <a href="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-foreground">Articles</a>
          {user?.role === "ADMIN" && (
            <a href="/admin" onClick={() => setMobileMenuOpen(false)} className="hover:text-foreground flex items-center gap-1.5">
              <Settings className="w-4.5 h-4.5" />
              Admin Panel
            </a>
          )}
          <a 
            href="http://localhost:3000"
            className="flex items-center gap-1.5 text-primary font-semibold"
          >
            Portfolio Website
          </a>
          
          <div className="pt-2 border-t border-border">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">{user.name}</span>
                  <span className="text-[10px] text-muted-foreground uppercase">{user.role}</span>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 text-red-400 font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <a href="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-1.5 text-foreground font-semibold">
                <LogIn className="w-4 h-4" />
                Sign In
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
