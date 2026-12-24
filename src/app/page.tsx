"use client";
import About from "@/components/siteSections/about";
import Contact from "@/components/siteSections/contact";
import Education from "@/components/siteSections/education";
import Experience from "@/components/siteSections/experience";
import Projects from "@/components/siteSections/projects";
import Achievements from "@/components/siteSections/achievements";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import React, { useRef } from "react";

const Page = () => {
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const achievementsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { name: "About", onClick: () => scrollToSection(aboutRef) },
    { name: "Experience", onClick: () => scrollToSection(experienceRef) },
    { name: "Projects", onClick: () => scrollToSection(projectsRef) },
    { name: "Education", onClick: () => scrollToSection(educationRef) },
    { name: "Achievements", onClick: () => scrollToSection(achievementsRef) },
    { name: "Contact", onClick: () => scrollToSection(contactRef) },
  ];

  return (
    <main id="main" className="h-screen w-full p-2 sm:p-4 md:p-6 overflow-hidden text-zinc-100 selection:bg-gold-500/30">
      <div className="h-full w-full overflow-y-auto rounded-[2rem] bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-gold-500/20 transition-colors duration-500 shadow-[0_0_50px_-10px_rgba(0,0,0,0.6)] relative scrollbar-hide">
        <div className="p-4 sm:p-8 md:p-12 max-w-6xl mx-auto">
          <header className="lg:hidden pt-4 text-center space-y-2">
            <h1 className="font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Mrinank Bhowmick
            </h1>
            <p className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-gold-500/10 to-gold-600/10 border border-gold-500/30 text-sm font-medium text-gold-400">
              Software Developer &amp; Engineer
            </p>
          </header>

          <Navbar navItems={navItems} />

          <div className="space-y-32 sm:space-y-40 pb-20">
            <section ref={aboutRef} aria-label="About" className="scroll-mt-32">
              <About />
            </section>
            <section ref={experienceRef} aria-label="Work experience" className="scroll-mt-32">
              <Experience />
            </section>
            <section ref={projectsRef} aria-label="Projects and open source contributions" className="scroll-mt-32">
              <Projects />
            </section>
            <section ref={educationRef} aria-label="Education" className="scroll-mt-32">
              <Education />
            </section>
            <section ref={achievementsRef} aria-label="Achievements" className="scroll-mt-32">
              <Achievements />
            </section>
            <section ref={contactRef} aria-label="Contact" className="scroll-mt-32">
              <Contact />
            </section>
          </div>

          <Footer />
        </div>
      </div>
    </main>
  );
};

export default Page;
