import bcrypt from "bcryptjs";

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  demoUrl?: string | null;
  githubUrl?: string | null;
  technologies: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  published: boolean;
  viewCount: number;
  likeCount: number;
  createdAt: Date;
  updatedAt: Date;
  author: { name: string };
  tags: string[];
}

export interface Comment {
  id: string;
  name: string;
  email: string;
  content: string;
  approved: boolean;
  createdAt: Date;
  postId: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

// Memory Database
let mockProjects: Project[] = [
  {
    id: "p1",
    title: "AI Code Companion",
    description: "An AI-powered pair programming extension that helps developers write tests, refactor code, and explain codebases dynamically.",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
    demoUrl: "https://ai-code-companion.vercel.app",
    githubUrl: "https://github.com/developer/ai-code-companion",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Node.js", "OpenAI API"],
    featured: true,
    createdAt: new Date("2026-01-10"),
    updatedAt: new Date("2026-01-10"),
  },
  {
    id: "p2",
    title: "Minimalist E-Commerce Platform",
    description: "A headless, high-performance commerce portal featuring microservices, Stripe payment processing, and interactive product grids.",
    imageUrl: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop&q=60",
    demoUrl: "https://min-shop.vercel.app",
    githubUrl: "https://github.com/developer/minimalist-shop",
    technologies: ["Next.js", "Express", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    featured: true,
    createdAt: new Date("2026-02-15"),
    updatedAt: new Date("2026-02-15"),
  },
  {
    id: "p3",
    title: "DevMetrics Dashboard",
    description: "A comprehensive developer analytics tool tracking Git metrics, deployment frequencies, and team collaboration cycles.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
    demoUrl: "https://devmetrics-analytics.vercel.app",
    githubUrl: "https://github.com/developer/devmetrics",
    technologies: ["React", "Express", "MongoDB", "Mongoose", "Tailwind CSS", "Recharts"],
    featured: false,
    createdAt: new Date("2026-03-01"),
    updatedAt: new Date("2026-03-01"),
  }
];

let mockPosts: Post[] = [
  {
    id: "post1",
    title: "Mastering Next.js App Router & Server Components",
    slug: "mastering-nextjs-app-router",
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
    summary: "An in-depth guide to understanding React Server Components, hydration cycles, and optimizing performance in modern Next.js applications.",
    published: true,
    viewCount: 142,
    likeCount: 42,
    createdAt: new Date("2026-04-20"),
    updatedAt: new Date("2026-04-20"),
    author: { name: "Alex Developer" },
    tags: ["Next.js", "React", "Web Dev"]
  },
  {
    id: "post2",
    title: "A Practical Guide to Turborepo in PNPM Monorepos",
    slug: "practical-guide-turborepo-pnpm",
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
    summary: "Learn how to build a high-performance development workspace with Turborepo, pnpm, and shared Tailwind / TypeScript configurations.",
    published: true,
    viewCount: 88,
    likeCount: 29,
    createdAt: new Date("2026-05-12"),
    updatedAt: new Date("2026-05-12"),
    author: { name: "Alex Developer" },
    tags: ["Monorepo", "Turborepo", "DevOps"]
  }
];

let mockComments: Comment[] = [
  {
    id: "c1",
    name: "Jane Doe",
    email: "jane@example.com",
    content: "This was extremely helpful! The code snippet makes it very clear.",
    approved: true,
    createdAt: new Date("2026-04-21"),
    postId: "post1"
  },
  {
    id: "c2",
    name: "John Smith",
    email: "john@example.com",
    content: "Are there any performance implications when mixing Server and Client components?",
    approved: true,
    createdAt: new Date("2026-04-22"),
    postId: "post1"
  }
];

let mockMessages: Message[] = [
  {
    id: "m1",
    name: "Sarah Connors",
    email: "sarah@skynet.com",
    subject: "Collaboration Opportunity",
    message: "Hey! Loved your portfolio. I would love to talk about a full-stack project we are hiring for.",
    read: false,
    createdAt: new Date("2026-05-30")
  }
];

// Helper database controllers
export const projectModel = {
  getAll: () => mockProjects,
  add: (p: Omit<Project, "id" | "createdAt" | "updatedAt">) => {
    const newP: Project = {
      ...p,
      id: "p" + (mockProjects.length + 1),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    mockProjects.unshift(newP);
    return newP;
  },
  update: (id: string, p: Partial<Project>) => {
    const idx = mockProjects.findIndex(item => item.id === id);
    if (idx === -1) return null;
    mockProjects[idx] = { ...mockProjects[idx], ...p, updatedAt: new Date() };
    return mockProjects[idx];
  },
  delete: (id: string) => {
    const idx = mockProjects.findIndex(item => item.id === id);
    if (idx === -1) return false;
    mockProjects.splice(idx, 1);
    return true;
  }
};

export const postModel = {
  getAll: () => mockPosts,
  getBySlug: (slug: string) => {
    const post = mockPosts.find(p => p.slug === slug);
    if (post) post.viewCount++;
    return post || null;
  },
  add: (p: Omit<Post, "id" | "createdAt" | "updatedAt" | "viewCount" | "likeCount" | "author">) => {
    const newPost: Post = {
      ...p,
      id: "post" + (mockPosts.length + 1),
      viewCount: 0,
      likeCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      author: { name: "Mock Admin" }
    };
    mockPosts.unshift(newPost);
    return newPost;
  },
  update: (id: string, p: Partial<Post>) => {
    const idx = mockPosts.findIndex(item => item.id === id);
    if (idx === -1) return null;
    mockPosts[idx] = { ...mockPosts[idx], ...p, updatedAt: new Date() };
    return mockPosts[idx];
  },
  delete: (id: string) => {
    const idx = mockPosts.findIndex(item => item.id === id);
    if (idx === -1) return false;
    mockPosts.splice(idx, 1);
    return true;
  },
  like: (slug: string) => {
    const post = mockPosts.find(p => p.slug === slug);
    if (!post) return null;
    post.likeCount++;
    return post.likeCount;
  }
};

export const commentModel = {
  getByPostId: (postId: string) => mockComments.filter(c => c.postId === postId && c.approved),
  getByPostSlug: (slug: string) => {
    const post = mockPosts.find(p => p.slug === slug);
    if (!post) return [];
    return mockComments.filter(c => c.postId === post.id && c.approved);
  },
  add: (c: Omit<Comment, "id" | "createdAt" | "approved" | "postId"> & { slug: string }) => {
    const post = mockPosts.find(p => p.slug === c.slug);
    const newComment: Comment = {
      id: "c" + (mockComments.length + 1),
      name: c.name,
      email: c.email,
      content: c.content,
      approved: true,
      createdAt: new Date(),
      postId: post?.id || "unknown"
    };
    mockComments.unshift(newComment);
    return newComment;
  }
};

export const messageModel = {
  getAll: () => mockMessages,
  add: (m: Omit<Message, "id" | "createdAt" | "read">) => {
    const newMsg: Message = {
      ...m,
      id: "m" + (mockMessages.length + 1),
      read: false,
      createdAt: new Date()
    };
    mockMessages.unshift(newMsg);
    return newMsg;
  }
};

export interface User {
  id: string;
  email: string;
  username: string;
  password: string;
  name: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

let mockUsers: User[] = [
  {
    id: "mock-admin-id",
    email: "admin@example.com",
    username: "admin",
    password: bcrypt.hashSync("password123", 10),
    name: "Admin User",
    role: "ADMIN",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const userModel = {
  getAll: () => mockUsers,
  findByEmail: (email: string) => mockUsers.find(u => u.email === email) || null,
  findFirst: () => mockUsers[0] || null,
  add: (u: Omit<User, "id" | "createdAt" | "updatedAt">) => {
    const newUser: User = {
      ...u,
      id: "user" + (mockUsers.length + 1),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    mockUsers.push(newUser);
    return newUser;
  }
};
