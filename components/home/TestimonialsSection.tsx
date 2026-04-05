"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRightIcon } from "@/components/ui/icons";
import SplitText from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Kha transformed our vague idea into a product our users genuinely love. The attention to detail was obsessive — in the best way possible. Revenue up 40% since launch.",
    name: "Minh Tran",
    role: "CEO & Co-founder",
    company: "FinFlow",
    avatar: "https://picsum.photos/seed/minhtran/80/80",
  },
  {
    quote:
      "We hired Kha for a single project and never stopped working together. Three products later, they've become our go-to for everything design and frontend.",
    name: "Sarah Chen",
    role: "Product Director",
    company: "MediCare",
    avatar: "https://picsum.photos/seed/sarahchen/80/80",
  },
  {
    quote:
      "The design system Kha built for us saved hundreds of hours. New features ship twice as fast now. Zero inconsistency. Our engineers actually love it.",
    name: "Alex Nguyen",
    role: "CTO",
    company: "CloudSync",
    avatar: "https://picsum.photos/seed/alexnguyen/80/80",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (i: number) => {
    setCurrent((prev) => (i + testimonials.length) % testimonials.length);
  };
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  useEffect(() => {
    autoRef.current = setInterval(next, 5000);
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [current]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      section.querySelector(".testimonial-wrapper"),
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, []);

  const t = testimonials[current];

  return (
    <section ref={sectionRef} className="py-24 md:py-32 border-t border-[#1F1F1F]">
      <div className="container-portfolio">
        {/* Header */}
        <div className="mb-16">
          <span className="eyebrow inline-block mb-4">Testimonials</span>
          <SplitText as="h2" className="text-h2 text-white block" stagger={0.04}>
            What Clients Say
          </SplitText>
        </div>

        {/* Testimonial — large format */}
        <div className="testimonial-wrapper max-w-4xl" style={{ opacity: 0 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Big quote mark */}
              <div className="text-[#BFFF00] font-syne text-[120px] md:text-[160px] font-black leading-none mb-0 select-none">
                &ldquo;
              </div>

              {/* Quote — LARGE */}
              <blockquote className="font-syne text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.2] mb-12 -mt-6">
                {t.quote}
              </blockquote>

              {/* Author row */}
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#BFFF00]/30 shrink-0">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-syne text-lg font-bold text-white">
                    {t.name}
                  </p>
                  <p className="text-[#5A5A5A] font-inter text-sm">
                    {t.role}, <span className="text-[#BFFF00]">{t.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-16">
            {/* Progress dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    goTo(i);
                    if (autoRef.current) clearInterval(autoRef.current);
                  }}
                  className={`h-1 transition-all duration-400 cursor-pointer ${
                    i === current
                      ? "w-12 bg-[#BFFF00]"
                      : "w-6 bg-[#1F1F1F] hover:bg-[#5A5A5A]"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  prev();
                  if (autoRef.current) clearInterval(autoRef.current);
                }}
                className="w-12 h-12 border border-[#1F1F1F] flex items-center justify-center text-[#5A5A5A] hover:border-[#BFFF00] hover:text-[#BFFF00] transition-all duration-200 cursor-pointer"
                aria-label="Previous testimonial"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M11 14L7 9L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => {
                  next();
                  if (autoRef.current) clearInterval(autoRef.current);
                }}
                className="w-12 h-12 border border-[#1F1F1F] flex items-center justify-center text-[#5A5A5A] hover:border-[#BFFF00] hover:text-[#BFFF00] transition-all duration-200 cursor-pointer"
                aria-label="Next testimonial"
              >
                <ArrowRightIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
