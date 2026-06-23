"use client";

import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  ThumbsUp, 
  Eye, 
  Calendar, 
  User, 
  ExternalLink
} from "lucide-react";
import { Button } from "@repo/ui";
import { Header } from "../../../components/Header";
import { CommentSection } from "../../../components/CommentSection";
import { Footer } from "../../../components/Footer";

interface Comment {
  id: string;
  name: string;
  content: string;
  createdAt: string;
}

interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  viewCount: number;
  likeCount: number;
  createdAt: string;
  author?: { name: string };
  tags: string[];
}

export default function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [likes, setLikes] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch article post
    fetch(`http://localhost:5000/api/posts/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Article not found");
        return res.json();
      })
      .then((data) => {
        setPost(data);
        setLikes(data.likeCount);
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Backend offline or error fetching post, loading mock article.");
        const mockArticles: Record<string, Post> = {
          "mastering-nextjs-app-router": {
            id: "post1",
            title: "Mastering Next.js App Router & Server Components",
            slug: "mastering-nextjs-app-router",
            summary: "An in-depth guide to understanding React Server Components, hydration cycles, and optimizing performance in modern Next.js applications.",
            content: `Next.js 14 and 15 have revolutionized the React ecosystem with Server Components, Server Actions, and a brand new routing mechanism. In this post, we will explore the core differences between Client Components and Server Components, how to optimize data fetching, and how to structure your routes for optimal speed and SEO.

## Why Server Components?

By default, Next.js uses React Server Components (RSC). They run exclusively on the server, which means:
- **Smaller bundle size**: The JavaScript required for these components is not sent to the client.
- **Direct database access**: You can query databases directly in your page components without creating a REST API endpoint.
- **Enhanced SEO**: Fully rendered HTML is sent to the client on the first load.

Let's look at a simple example:
\`\`\`tsx
// page.tsx (Server Component)
import { db } from "@/lib/db";

export default async function Page() {
  const posts = await db.post.findMany();
  return (
    <div>
      {posts.map(p => <h2 key={p.id}>{p.title}</h2>)}
    </div>
  );
}
\`\`\`

Stay tuned for more React design patterns!`,
            viewCount: 142,
            likeCount: 42,
            createdAt: "2026-04-20T10:00:00.000Z",
            author: { name: "Alex Developer" },
            tags: ["Next.js", "React", "Web Dev"]
          },
          "practical-guide-turborepo-pnpm": {
            id: "post2",
            title: "A Practical Guide to Turborepo in PNPM Monorepos",
            slug: "practical-guide-turborepo-pnpm",
            summary: "Learn how to build a high-performance development workspace with Turborepo, pnpm, and shared Tailwind / TypeScript configurations.",
            content: `Monorepos are becoming the go-to architecture for modern application design. In this post, we'll setup a fully functional Turborepo with PNPM Workspaces, sharing styles, configuration packages, and component libraries across our apps.

## Key Benefits of PNPM workspaces
1. **Speed**: pnpm is up to 3x faster than npm or yarn.
2. **Efficiency**: Saves gigabytes of disk space using a global content-addressable store.
3. **Strictness**: Prevents packages from importing dependencies not explicitly listed in their package.json.

Setting up a shared workspace is as simple as defining a \`pnpm-workspace.yaml\` file.

\`\`\`yaml
packages:
  - "apps/*"
  - "packages/*"
\`\`\``,
            viewCount: 88,
            likeCount: 29,
            createdAt: "2026-05-12T14:30:00.000Z",
            author: { name: "Alex Developer" },
            tags: ["Monorepo", "Turborepo", "DevOps"]
          }
        };

        const found = mockArticles[slug];
        if (found) {
          setPost(found);
          setLikes(found.likeCount);
        }
        setLoading(false);
      });

    // Fetch comments
    fetch(`http://localhost:5000/api/posts/${slug}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch(() => {
        setComments([
          {
            id: "c1",
            name: "Jane Doe",
            content: "This was extremely helpful! The code snippet makes it very clear.",
            createdAt: "2026-04-21T11:00:00.000Z"
          },
          {
            id: "c2",
            name: "John Smith",
            content: "Are there any performance implications when mixing Server and Client components?",
            createdAt: "2026-04-22T09:15:00.000Z"
          }
        ]);
      });
  }, [slug]);

  const handleLike = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${slug}/like`, { method: "POST" });
      const data = await res.json();
      setLikes(data.likes);
    } catch (err) {
      setLikes((prev) => prev + 1);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold">Article Not Found</h2>
        <Button onClick={() => window.location.href = "/"}>Back to Blog</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans pb-24">
      <Header />

      <div className="max-w-4xl mx-auto px-6 mt-6">
        <a href="/" className="inline-flex items-center text-sm font-semibold text-slate-400 hover:text-foreground gap-2 transition">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </a>
      </div>

      {/* Main Post Section */}
      <article className="max-w-4xl mx-auto px-6 mt-12">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-300 text-xs font-semibold">
                {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 font-light border-y border-white/5 py-4 mt-6">
            <div className="flex items-center gap-1.5">
              <User className="w-4.5 h-4.5 text-violet-400" />
              <span>{post.author?.name || "Alex"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4.5 h-4.5 text-indigo-400" />
              <span>{formatDate(post.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Eye className="w-4.5 h-4.5 text-pink-400" />
              <span>{post.viewCount} views</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="prose prose-invert max-w-none mt-10 text-slate-300 leading-relaxed font-light text-base md:text-lg space-y-6">
          {post.content.split("\n\n").map((paragraph, index) => {
            if (paragraph.startsWith("##")) {
              return <h2 key={index} className="text-2xl font-bold text-white mt-10 mb-4">{paragraph.replace("##", "").trim()}</h2>;
            }
            if (paragraph.startsWith("###")) {
              return <h3 key={index} className="text-xl font-bold text-white mt-8 mb-4">{paragraph.replace("###", "").trim()}</h3>;
            }
            if (paragraph.startsWith("```")) {
              const lines = paragraph.split("\n");
              const code = lines.slice(1, -1).join("\n");
              return (
                <pre key={index} className="bg-slate-900 border border-white/10 rounded-lg p-5 font-mono text-sm overflow-x-auto text-slate-200 my-6">
                  <code>{code}</code>
                </pre>
              );
            }
            return <p key={index}>{paragraph}</p>;
          })}
        </div>

        {/* Liking Segment */}
        <div className="flex items-center gap-4 py-8 border-y border-white/5 mt-16">
          <Button onClick={handleLike} variant="outline" className="flex items-center gap-2 group">
            <ThumbsUp className="w-4 h-4 text-violet-400 group-hover:scale-110 duration-200" />
            <span>Like Article</span>
          </Button>
          <span className="text-slate-400 text-sm font-medium">{likes} appreciate this article</span>
        </div>

        {/* 💬 Comments Section */}
        <CommentSection slug={slug} comments={comments} setComments={setComments} />
      </article>

      <Footer />
    </div>
  );
}
