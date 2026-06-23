"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { useAuth } from "../../context/AuthContext";
import { Button } from "@repo/ui";
import { KeyRound, Mail, UserPlus, AlertCircle, User, MessageSquare } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register, user } = useAuth();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("READER"); // READER or SUBSCRIBER
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If user is already logged in, redirect them to home
  React.useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(name, username, email, password, role);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Failed to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans">
      <Header />

      <main className="flex-grow flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card/65 backdrop-blur-md p-8 shadow-xl hover:border-primary/30 transition-all duration-300">
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight">
              Create an{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Account
              </span>
            </h1>
            <p className="text-slate-400 text-sm font-light">
              Join the dev community to access exclusive posts and leave comments.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="johndoe"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Password
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-muted/30 text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Membership Type (Role)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole("READER")}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border text-center transition-all ${
                    role === "READER"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-muted/20 text-slate-400 hover:bg-muted/40"
                  }`}
                >
                  <User className="w-5 h-5 mb-1" />
                  <span className="text-xs font-semibold">Reader</span>
                  <span className="text-[10px] opacity-70">Access public posts</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("SUBSCRIBER")}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border text-center transition-all ${
                    role === "SUBSCRIBER"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-muted/20 text-slate-400 hover:bg-muted/40"
                  }`}
                >
                  <MessageSquare className="w-5 h-5 mb-1" />
                  <span className="text-xs font-semibold">Subscriber</span>
                  <span className="text-[10px] opacity-70">Leave blog comments</span>
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 h-11 text-sm font-semibold flex items-center justify-center gap-2 mt-4"
            >
              {loading ? (
                <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Sign Up
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-sm text-slate-400 font-light">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-primary hover:underline font-medium transition"
              >
                Log in
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
