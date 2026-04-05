"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import SplitText from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    number: "01",
    title: "Craft-First Design",
    description:
      "Every pixel matters. I obsess over the details that others overlook — spacing, timing, typography, and the thousand small decisions that add up to a great experience.",
  },
  {
    number: "02",
    title: "Design + Code = One",
    description:
      "I don't hand off designs and walk away. My frontend skills mean I build what I design, eliminating the translation loss between idea and implementation.",
  },
  {
    number: "03",
    title: "Strategy Meets Execution",
    description:
      "Great design solves real problems. I start with why, understand the business, then craft solutions that look beautiful AND drive measurable results.",
  },
];

export default function WhySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Cards stagger in on scroll
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="eyebrow inline-block mb-4">Why Work With Me</span>
            <SplitText as="h2" className="text-h2 text-white max-w-lg block" stagger={0.04}>
              Design that ships.
            </SplitText>
            <SplitText as="h2" className="text-h2 text-[#BFFF00] max-w-lg block mt-1" stagger={0.04} delay={0.15}>
              Not just beautiful mockups.
            </SplitText>
          </div>
          <p className="text-[#A0A0A0] font-inter text-base max-w-sm leading-relaxed">
            I bridge the gap between design and development — delivering products
            that are both beautiful to look at and flawless to use.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {values.map((value, i) => (
            <div
              key={value.number}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className="border border-[#1F1F1F] p-8 md:p-10 hover:border-[#BFFF00] transition-colors duration-300 group relative overflow-hidden"
            >
              {/* Accent line top */}
              <div className="absolute top-0 left-0 w-0 group-hover:w-full h-px bg-[#BFFF00] transition-all duration-500" />

              <span className="font-mono text-xs text-[#BFFF00] font-semibold block mb-6">
                {value.number}
              </span>
              <h3 className="font-syne text-xl font-bold text-white mb-4 group-hover:text-[#BFFF00] transition-colors duration-300">
                {value.title}
              </h3>
              <p className="text-[#A0A0A0] font-inter text-sm leading-relaxed">
                {value.description}
              </p>

              {/* Arrow icon bottom right */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowUpRightIcon size={20} className="text-[#BFFF00]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
