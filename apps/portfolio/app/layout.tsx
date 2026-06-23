import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex Developer | Portfolio & Creative Engineer",
  description: "Explore the professional portfolio of Alex, a fullstack developer specializing in Next.js, Express, React, and databases.",
  keywords: ["Fullstack Developer", "Software Engineer", "Next.js Portfolio", "React Developer", "TypeScript"],
  authors: [{ name: "Alex Developer" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen selection:bg-primary/30 relative">
        {/* Aurora glow backgrounds */}
        <div className="fixed top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full aurora-glow-1 -z-10 pointer-events-none animate-glow-pulse" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full aurora-glow-2 -z-10 pointer-events-none" />
        <div className="fixed top-[40%] left-[30%] w-[40%] h-[40%] rounded-full aurora-glow-3 -z-10 pointer-events-none" />
        
        {children}
      </body>
    </html>
  );
}
