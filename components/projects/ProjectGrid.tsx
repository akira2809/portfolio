"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/projects/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Web", "Mobile", "Branding", "UI/UX"] as const;

export default function ProjectGrid() {
  const [active, setActive] = useState<typeof categories[number]>("All");

  const sectionRef = useRef<HTMLElement>(null);
  const headerInviewRef = useRef(false);

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  // Scroll-triggered section header entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        onEnter: () => {
          if (headerInviewRef.current) return;
          headerInviewRef.current = true;

          const tl = gsap.timeline();

          // Eyebrow: clip-path reveal from bottom
          tl.to(".header-eyebrow", {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.5,
            ease: "power3.out",
          });

          // Heading: clip-path reveal from bottom (delay 0.1s)
          tl.to(
            ".header-heading",
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.6,
              ease: "power3.out",
            },
            "+=0.1"
          );

          // Description: fade + translate up (delay 0.2s)
          tl.to(
            ".header-description",
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power3.out",
            },
            "+=0.1"
          );
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="container-portfolio">
        {/* Animated Section Header */}
        <div className="mb-16">
          {/* Eyebrow */}
          <span
            className="header-eyebrow inline-block font-mono text-xs text-[#BFFF00] uppercase tracking-[0.3em] mb-4"
            style={{ clipPath: "inset(0% 0% 100% 0%)" }}
          >
            Portfolio
          </span>

          {/* Heading */}
          <h2
            className="header-heading font-syne text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-none"
            style={{ clipPath: "inset(0% 0% 100% 0%)" }}
          >
            All Projects
          </h2>

          {/* Description */}
          <p
            className="header-description font-mono text-sm text-[#8A8A8A] max-w-xl leading-relaxed opacity-0 translate-y-4"
            style={{ transform: "translateY(1rem)" }}
          >
            A collection of work spanning product design, branding, and digital
            experiences.
          </p>
        </div>

        {/* Filter Tabs with animated underline indicator */}
        <div className="flex flex-wrap gap-2 mt-10 mb-12 relative">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`relative px-5 py-2 text-xs font-syne font-semibold uppercase tracking-widest transition-colors duration-200 cursor-pointer z-10 ${
                active === cat ? "text-black" : "text-[#A0A0A0]"
              }`}
            >
              {cat}
              {active === cat && (
                <motion.div
                  layoutId="filter-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#BFFF00]"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Enhanced Grid with scale + fade + stagger */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{
                    opacity: { duration: 0.25 },
                    scale: { duration: 0.25 },
                    layout: { duration: 0.3 },
                    delay: index * 0.05,
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {/* Count */}
        <div className="mt-8 text-right">
          <span className="font-mono text-xs text-[#5A5A5A]">
            {filtered.length} project{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
