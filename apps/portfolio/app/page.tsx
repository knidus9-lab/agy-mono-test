import React from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <Hero />
      <Stats />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
