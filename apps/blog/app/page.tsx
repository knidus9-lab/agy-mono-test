"use client";

import React, { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { PostCard } from "../components/PostCard";
import { Footer } from "../components/Footer";

interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  viewCount: number;
  likeCount: number;
  createdAt: string;
  author?: { name: string };
  tags: string[];
}

export default function Page() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    fetch(`${apiUrl}/posts`)
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => {
        console.warn("Backend offline, using fallback blog posts.");
        setPosts([
          {
            id: "post1",
            title: "Mastering Next.js App Router & Server Components",
            slug: "mastering-nextjs-app-router",
            summary: "An in-depth guide to understanding React Server Components, hydration cycles, and optimizing performance in modern Next.js applications.",
            viewCount: 142,
            likeCount: 42,
            createdAt: "2026-04-20T10:00:00.000Z",
            author: { name: "Alex Developer" },
            tags: ["Next.js", "React", "Web Dev"]
          },
          {
            id: "post2",
            title: "A Practical Guide to Turborepo in PNPM Monorepos",
            slug: "practical-guide-turborepo-pnpm",
            summary: "Learn how to build a high-performance development workspace with Turborepo, pnpm, and shared Tailwind / TypeScript configurations.",
            viewCount: 88,
            likeCount: 29,
            createdAt: "2026-05-12T14:30:00.000Z",
            author: { name: "Alex Developer" },
            tags: ["Monorepo", "Turborepo", "DevOps"]
          }
        ]);
      });
  }, []);

  const allTags = ["All", ...Array.from(new Set(posts.flatMap((p) => p.tags)))];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === "All" || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen font-sans">
      <Header />

      {/* Blog Hero */}
      <section className="pt-20 pb-16 px-6 max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Engineering & Design{" "}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Unpacked
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          Deep dives, walkthroughs, and practical guides on fullstack engineering, architecture, and developer workflows.
        </p>
      </section>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Left Column: Post Feed */}
        <section className="lg:col-span-3 space-y-8">
          <div className="flex items-center justify-between pb-6 border-b border-white/5">
            <h2 className="text-xl font-bold tracking-wide uppercase text-slate-400">Latest Publications</h2>
            <span className="text-xs text-slate-500 font-medium">{filteredPosts.length} Articles found</span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 text-slate-500 font-light">
              No articles match the selected search or tags.
            </div>
          ) : (
            filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          )}
        </section>

        {/* Right Column: Sidebar */}
        <Sidebar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          tags={allTags}
          selectedTag={selectedTag}
          setSelectedTag={setSelectedTag}
        />
      </main>

      <Footer />
    </div>
  );
}
