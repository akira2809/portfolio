"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { Project } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // ── GSAP image reveal on scroll (clip-path) ──
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgWrapRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group cursor-pointer"
    >
      <div className="border border-[#1F1F1F] overflow-hidden transition-all duration-300 group-hover:border-[#BFFF00]">
        {/* Image — clip-path controlled by GSAP, scale controlled by Framer */}
        <motion.div
          ref={imgWrapRef}
          className="relative aspect-[4/3] overflow-hidden bg-[#141414]"
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-12 h-12 border border-[#BFFF00] flex items-center justify-center text-[#BFFF00]">
              <ArrowUpRightIcon size={20} />
            </div>
          </motion.div>
        </motion.div>

        {/* Info */}
        <div className="p-5 bg-[#0A0A0A] transition-colors duration-300 group-hover:bg-[#0D0D0D]">
          <div className="flex items-center justify-between mb-2">
            <span className="eyebrow text-[10px]">{project.category}</span>
            <span className="font-mono text-xs text-[#5A5A5A]">{project.year}</span>
          </div>

          {/* Title + animated underline */}
          <h3 className="font-syne text-base font-bold text-white mb-2 group-hover:text-[#BFFF00] transition-colors duration-200 relative inline-block">
            {project.title}
            <motion.span
              className="absolute bottom-0 left-0 w-full h-px bg-[#BFFF00] origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: hovered ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              style={{ display: "block", transformOrigin: "left" }}
            />
          </h3>

          <p className="text-[#A0A0A0] font-inter text-sm line-clamp-2">
            {project.description}
          </p>

          {/* Tags — staggered entrance on hover */}
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag, index) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 8 }}
                animate={{
                  opacity: hovered ? 1 : 0,
                  y: hovered ? 0 : 8,
                }}
                transition={{
                  opacity: { duration: 0.2 },
                  y: { duration: 0.25 },
                  delay: hovered ? index * 0.04 : 0,
                }}
                className="text-[10px] font-inter px-2 py-1 border border-[#1F1F1F] text-[#5A5A5A] uppercase tracking-wider"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
