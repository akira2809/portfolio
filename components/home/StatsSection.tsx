"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function StatItem({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = valueRef.current;
    const container = containerRef.current;
    if (!el || !container) return;

    const numericPart = parseInt(stat.value.replace(/\D/g, ""), 10);
    const suffix = stat.value.replace(/[\d]/g, "");
    const obj = { val: 0 };

    gsap.fromTo(
      container,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.to(obj, {
      val: numericPart,
      duration: 2.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container,
        start: "top 75%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        if (el) {
          el.textContent = Math.round(obj.val) + suffix;
        }
      },
    });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, [stat, index]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col gap-3 relative"
      style={{ opacity: 0 }}
    >
      {/* Vertical divider (not on first) */}
      {index > 0 && (
        <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-[#1F1F1F]" />
      )}

      {/* Big number */}
      <span
        ref={valueRef}
        className="font-syne text-6xl md:text-7xl lg:text-8xl font-extrabold text-[#BFFF00] leading-none tracking-tighter tabular-nums"
      >
        {stat.value}
      </span>

      {/* Label */}
      <span className="text-[#5A5A5A] text-sm font-inter uppercase tracking-widest">
        {stat.label}
      </span>

      {/* Subtle accent line */}
      <div className="w-8 h-0.5 bg-[#1F1F1F] mt-1" />
    </div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="py-20 border-y border-[#1F1F1F]">
      <div className="container-portfolio">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
