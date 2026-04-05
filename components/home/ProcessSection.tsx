"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/ui/SplitText";
import CardTilt from "@/components/ui/CardTilt";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Deep dive into your product, users, and business goals. I ask the questions that reveal what truly matters — and what doesn't.",
    duration: "1–2 weeks",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Strategy, information architecture, and wireframes. Before any pixel is placed, we map out the entire experience.",
    duration: "1–2 weeks",
  },
  {
    number: "03",
    title: "Design",
    description:
      "High-fidelity designs with interactive prototypes. Every state, every interaction, every edge case — crafted with intention.",
    duration: "2–4 weeks",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Production-ready code, comprehensive handoff, and post-launch support. I don't disappear after the designs are done.",
    duration: "1–2 weeks",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll(".process-step");
    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 border-t border-[#1F1F1F]">
      <div className="container-portfolio">
        {/* Header */}
        <div className="mb-16">
          <span className="eyebrow inline-block mb-4">Process</span>
          <SplitText as="h2" className="text-h2 text-white block" stagger={0.04}>
            How We Work Together
          </SplitText>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-[#1F1F1F] z-0" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="process-step relative z-10"
            >
              <CardTilt className="border border-[#1F1F1F] p-8 hover:border-[#BFFF00] transition-colors duration-300" maxTilt={6}>
              {/* Number circle */}
              <div className="w-12 h-12 border border-[#1F1F1F] bg-[#050505] flex items-center justify-center mb-6">
                <span className="font-mono text-sm font-bold text-[#BFFF00]">
                  {step.number}
                </span>
              </div>

              <div className="flex items-center justify-between mb-3">
                <h3 className="font-syne text-lg font-bold text-white">
                  {step.title}
                </h3>
              </div>

              <p className="text-[#A0A0A0] font-inter text-sm leading-relaxed mb-4">
                {step.description}
              </p>

              <span className="font-mono text-[10px] text-[#5A5A5A] uppercase tracking-widest">
                {step.duration}
              </span>
              </CardTilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
