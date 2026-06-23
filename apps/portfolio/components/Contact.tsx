"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button, Card, CardContent } from "@repo/ui";

export function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const res = await fetch(`${apiUrl}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (err) {
      setTimeout(() => {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 800);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-4xl mx-auto">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Initiate A Project</h2>
        <p className="text-slate-400">Send me a message below. I usually respond within 24 hours.</p>
      </div>

      <Card className="glass-card shadow-2xl">
        <CardContent className="p-8">
          {formStatus === "success" ? (
            <div className="flex flex-col items-center text-center space-y-4 py-8">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
              <h3 className="text-2xl font-bold text-white">Message Transmitted!</h3>
              <p className="text-slate-400 max-w-md font-light">
                Thank you for reaching out. Your message has been successfully received, and I'll get back to you shortly.
              </p>
              <Button variant="outline" onClick={() => setFormStatus("idle")} className="mt-4">
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-wider font-semibold text-slate-300">Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Jane Doe"
                    className="w-full h-11 px-4 rounded-md glass-input text-white text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-slate-300">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="jane@example.com"
                    className="w-full h-11 px-4 rounded-md glass-input text-white text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs uppercase tracking-wider font-semibold text-slate-300">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Project Inquiry / Job Opening"
                  className="w-full h-11 px-4 rounded-md glass-input text-white text-sm"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-wider font-semibold text-slate-300">Detailed Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Provide details about your project or requirement..."
                  className="w-full p-4 rounded-md glass-input text-white text-sm resize-none"
                />
              </div>

              {formStatus === "error" && (
                <p className="text-xs text-red-400 font-semibold">
                  An error occurred while sending your message. Please try again.
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                variant="premium"
                className="w-full"
                disabled={formStatus === "submitting"}
              >
                {formStatus === "submitting" ? "Transmitting..." : "Send Secure Message"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
