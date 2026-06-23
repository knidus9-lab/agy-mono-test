"use client";

import React from "react";
import { Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@repo/ui";

interface SidebarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  tags: string[];
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
}

export function Sidebar({ searchQuery, setSearchQuery, tags, selectedTag, setSelectedTag }: SidebarProps) {
  return (
    <aside className="space-y-8">
      {/* Search Card */}
      <Card className="glass-card">
        <CardHeader className="p-5">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Search</CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Filter articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-4 rounded-md glass-input text-foreground text-sm"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tags Cloud */}
      <Card className="glass-card">
        <CardHeader className="p-5">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Topics</CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded text-xs font-semibold border transition duration-200 ${
                  selectedTag === tag
                    ? "bg-primary/20 text-primary border-primary/50"
                    : "bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {tag === "All" ? "All Topics" : `#${tag}`}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* About Author */}
      <Card className="glass-card">
        <CardHeader className="p-5">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Author</CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-primary-foreground">
              AD
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground">Alex Developer</h4>
              <p className="text-[11px] text-muted-foreground">Full-Stack Engineer</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed font-light">
            Writing articles on Next.js architectures, node design patterns, high performance SQL, and building beautiful digital products.
          </p>
        </CardContent>
      </Card>
    </aside>
  );
}
