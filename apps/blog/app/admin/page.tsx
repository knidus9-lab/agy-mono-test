"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { useAuth } from "../../context/AuthContext";
import { Button } from "@repo/ui";
import { 
  Plus, Edit2, Trash2, Eye, EyeOff, Loader2, 
  X, Check, AlertCircle, FileText, LayoutGrid, List
} from "lucide-react";

interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  published: boolean;
  viewCount: number;
  likeCount: number;
  createdAt: string;
  tags: { name: string }[] | string[];
}

export default function AdminPanel() {
  const router = useRouter();
  const { user, token, loading: authLoading } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form states for Create/Edit Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSummary, setFormSummary] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formTags, setFormTags] = useState("");
  const [formPublished, setFormPublished] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (!user || user.role !== "ADMIN") {
        router.push("/");
      } else {
        fetchPosts();
      }
    }
  }, [user, authLoading, router]);

  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    try {
      const res = await fetch(`${apiUrl}/posts/admin/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch posts");
      }
      setPosts(data);
    } catch (err: any) {
      setError(err.message || "Could not load posts from API.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreateModal = () => {
    setEditingPost(null);
    setFormTitle("");
    setFormSummary("");
    setFormContent("");
    setFormTags("");
    setFormPublished(false);
    setModalOpen(true);
  };

  const handleOpenEditModal = (post: Post) => {
    setEditingPost(post);
    setFormTitle(post.title);
    setFormSummary(post.summary);
    setFormContent(post.content);
    // tags can be objects {name: string} or strings depending on payload
    const tagsString = Array.isArray(post.tags)
      ? post.tags.map((t: any) => (typeof t === "object" ? t.name : t)).join(", ")
      : "";
    setFormTags(tagsString);
    setFormPublished(post.published);
    setModalOpen(true);
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setError("");
    setSuccess("");

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    const slug = formTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const tagsArray = formTags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t !== "");

    const payload = {
      title: formTitle,
      slug,
      summary: formSummary,
      content: formContent,
      tags: tagsArray,
      published: formPublished,
    };

    try {
      let res;
      if (editingPost) {
        res = await fetch(`${apiUrl}/posts/${editingPost.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch(`${apiUrl}/posts`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Save operation failed");
      }

      setSuccess(`Post successfully ${editingPost ? "updated" : "created"}!`);
      setModalOpen(false);
      fetchPosts();
    } catch (err: any) {
      setError(err.message || "Failed to save post.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleTogglePublish = async (post: Post) => {
    setError("");
    setSuccess("");
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    
    try {
      const res = await fetch(`${apiUrl}/posts/${post.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ published: !post.published }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Toggle status failed");
      }

      setSuccess(`Post status changed to ${!post.published ? "Published" : "Hidden"}.`);
      fetchPosts();
    } catch (err: any) {
      setError(err.message || "Failed to update status.");
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this blog post permanently?")) {
      return;
    }

    setError("");
    setSuccess("");
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

    try {
      const res = await fetch(`${apiUrl}/posts/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Deletion failed");
      }

      setSuccess("Post deleted successfully.");
      fetchPosts();
    } catch (err: any) {
      setError(err.message || "Failed to delete post.");
    }
  };

  if (authLoading || (!user && authLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "ADMIN") {
    return null; // Let the useEffect redirect run
  }

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans">
      <Header />

      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-12 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Admin{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Control Panel
              </span>
            </h1>
            <p className="text-slate-400 text-sm font-light mt-1">
              Add, edit, delete, or hide publications on the blog application.
            </p>
          </div>
          <Button 
            onClick={handleOpenCreateModal} 
            className="flex items-center gap-1.5 h-11 bg-primary hover:brightness-110"
          >
            <Plus className="w-5 h-5" />
            New Publication
          </Button>
        </div>

        {/* Status Alerts */}
        {error && (
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-start gap-2.5">
            <Check className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* Dashboard Grid / Table */}
        <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-md overflow-hidden shadow-xl">
          <div className="p-6 border-b border-border bg-muted/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-lg">Manage Articles</h2>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
              {posts.length} Posts
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
              <span className="text-sm text-slate-400">Loading publications list...</span>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20 text-slate-500 font-light">
              No publications created yet. Click "New Publication" to write your first post!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-slate-400 bg-muted/10">
                    <th className="p-4 pl-6">Title</th>
                    <th className="p-4">Tags</th>
                    <th className="p-4">Views / Likes</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-muted/10 transition-colors group">
                      <td className="p-4 pl-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-foreground group-hover:text-primary transition-colors">
                            {post.title}
                          </span>
                          <span className="text-xs text-slate-400 font-light mt-0.5 line-clamp-1">
                            {post.summary}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                          {Array.isArray(post.tags) ? (
                            post.tags.map((tag: any, idx) => (
                              <span 
                                key={idx} 
                                className="text-[10px] font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground"
                              >
                                {typeof tag === "object" ? tag.name : tag}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-500">-</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-slate-300 font-medium">
                        {post.viewCount} views / {post.likeCount} likes
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                          post.published 
                            ? "bg-green-500/10 text-green-400" 
                            : "bg-amber-500/10 text-amber-400"
                        }`}>
                          {post.published ? (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              Published
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              Hidden
                            </>
                          )}
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-right space-x-2">
                        <button
                          onClick={() => handleTogglePublish(post)}
                          className={`p-2 rounded border border-border bg-card hover:brightness-110 text-foreground transition-all duration-200 ${
                            post.published ? "hover:text-amber-400 hover:bg-amber-400/5" : "hover:text-green-400 hover:bg-green-400/5"
                          }`}
                          title={post.published ? "Hide post" : "Publish post"}
                        >
                          {post.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => handleOpenEditModal(post)}
                          className="p-2 rounded border border-border bg-card hover:bg-violet-500/10 hover:text-violet-400 text-foreground transition-all duration-200"
                          title="Edit post"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="p-2 rounded border border-border bg-card hover:bg-red-500/10 hover:text-red-400 text-foreground transition-all duration-200"
                          title="Delete post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal: Create/Edit Post */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
              {/* Modal Header */}
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  {editingPost ? "Edit Publication" : "Write New Publication"}
                </h3>
                <button 
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-full hover:bg-muted text-slate-400 hover:text-foreground transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Body / Form */}
              <form onSubmit={handleSavePost} className="flex-grow overflow-y-auto p-6 space-y-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Mastering Next.js layouts..."
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Summary
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Short meta summary describing the topic..."
                    value={formSummary}
                    onChange={(e) => setFormSummary(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Content (Markdown Supported)
                  </label>
                  <textarea
                    required
                    rows={8}
                    placeholder="Write your article content here..."
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none font-mono transition-all duration-200"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Tags (Comma-Separated)
                    </label>
                    <input
                      type="text"
                      placeholder="React, Nextjs, Web Dev"
                      value={formTags}
                      onChange={(e) => setFormTags(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-200"
                    />
                  </div>

                  <div className="flex items-center space-x-3 pt-6">
                    <input
                      type="checkbox"
                      id="published"
                      checked={formPublished}
                      onChange={(e) => setFormPublished(e.target.checked)}
                      className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
                    />
                    <label 
                      htmlFor="published" 
                      className="text-sm font-semibold text-slate-300 cursor-pointer select-none"
                    >
                      Publish immediately
                    </label>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="pt-6 border-t border-border flex items-center justify-end gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setModalOpen(false)}
                    className="h-11 px-6 text-sm font-semibold"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={formLoading}
                    className="h-11 px-8 text-sm font-semibold flex items-center justify-center gap-2 bg-primary hover:brightness-110"
                  >
                    {formLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Save Publication"
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
