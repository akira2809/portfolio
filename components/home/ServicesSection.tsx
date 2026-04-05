"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRightIcon } from "@/components/ui/icons";
import Link from "next/link";
import SplitText from "@/components/ui/SplitText";
import CardTilt from "@/components/ui/CardTilt";
import { usePageTranslations } from "@/hooks/useTranslations";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Product Design",
    priceKey: "From $3,000",
    description:
      "End-to-end product design from research to high-fidelity prototypes. I uncover what users truly need and translate it into interfaces that convert.",
    deliverables: [
      "UX Research",
      "Wireframes",
      "High-fidelity UI",
      "Prototype",
    ],
    highlightKey: "Services.popular",
  },
  {
    number: "02",
    title: "Frontend Dev",
    priceKey: "From $2,500",
    description:
      "Pixel-perfect implementation with React, Next.js, and TypeScript. Clean code, accessible, optimized — built to last.",
    deliverables: [
      "React / Next.js",
      "TypeScript",
      "Responsive",
      "Performance",
    ],
    highlightKey: "",
  },
  {
    number: "03",
    title: "Brand Identity",
    priceKey: "From $2,000",
    description:
      "Distinctive brand systems that make you memorable. Logo, color system, typography, and comprehensive guidelines.",
    deliverables: ["Logo Design", "Color System", "Typography", "Guidelines"],
    highlightKey: "",
  },
  {
    number: "04",
    title: "Design Systems",
    priceKey: "From $5,000",
    description:
      "Scalable component libraries and design systems that keep your product consistent as your team grows.",
    deliverables: [
      "Component Library",
      "Design Tokens",
      "Documentation",
      "Figma + Code",
    ],
    highlightKey: "Services.enterprise",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = usePageTranslations();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll(".service-item");
    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#0A0A0A] border-y border-[#1F1F1F]"
    >
      <div className="container-portfolio">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="eyebrow inline-block mb-4">
            {t("Services.title")}
          </span>
          <SplitText
            as="h2"
            className="text-h2 text-white block"
            stagger={0.04}
          >
            {t("Services.heading")}
          </SplitText>
          <p className="text-[#5A5A5A] font-inter text-base mt-4 max-w-md mx-auto">
            {t("Services.subtitle")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <div key={service.number} className="service-item relative">
              <CardTilt className="h-full" maxTilt={6}>
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#1F1F1F] transition-colors duration-300" />

                {/* Highlight badge */}
                {service.highlightKey && (
                  <div className="absolute top-4 right-4">
                    <span className="text-[8px] font-syne font-bold uppercase tracking-widest px-2 py-1 bg-[#BFFF00] text-black">
                      {t(service.highlightKey)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between mb-8 mt-2">
                  <span className="font-mono text-xs text-[#BFFF00] font-semibold">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-syne text-xl md:text-2xl font-bold text-white mb-3 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-[#5A5A5A] font-inter text-sm leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="font-syne text-lg font-bold text-white transition-colors duration-200">
                    {service.priceKey}
                  </span>
                </div>

                {/* Deliverables */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.deliverables.map((d) => (
                    <span
                      key={d}
                      className="text-[10px] font-inter px-2 py-1 border border-[#1F1F1F] text-[#5A5A5A] uppercase tracking-wider"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* CTA link */}
                <Link
                  href="/contact"
                  className="flex items-center gap-2 font-syne text-xs font-semibold text-[#5A5A5A] uppercase tracking-wide mt-auto transition-colors duration-200 hover:text-[#BFFF00]"
                >
                  {t("Services.startProject")}
                  <ArrowRightIcon
                    size={12}
                    className="transition-transform duration-200"
                  />
                </Link>
              </CardTilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
