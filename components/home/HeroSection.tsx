"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";

const words = ["Digital", "Products", "&", "Experiences"];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center grid-bg overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[45%] h-[60%] bg-[#BFFF00]/6 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating shapes */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-[15%] left-[5%] w-32 h-32 rounded-full bg-[#BFFF00]/[0.03] animate-[float1_12s_ease-in-out_infinite]" />
        <div className="absolute top-[60%] left-[8%] w-20 h-20 rounded-full bg-[#BFFF00]/[0.04] animate-[float2_15s_ease-in-out_infinite]" />
        <div className="absolute bottom-[20%] right-[42%] w-40 h-40 rounded-full bg-[#BFFF00]/[0.02] animate-[float3_18s_ease-in-out_infinite]" />
        <div className="absolute top-[40%] right-[55%] w-16 h-16 rounded-full bg-white/[0.015] animate-[float1_20s_ease-in-out_infinite_4s]" />
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#BFFF00]/40 to-transparent" />

      {/* Bottom progress */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-[#BFFF00] origin-left"
        style={{ scaleX: scrollYProgress, width: "100%" }}
      />

      <div className="container-portfolio relative z-10 py-24 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-16 items-center">
          {/* ── LEFT: Text ── */}
          <motion.div style={{ y, opacity }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="eyebrow inline-block mb-5">
                Available for freelance work
              </span>
            </motion.div>

            {/* BIG heading */}
            <h1 className="font-syne font-black text-[clamp(2.8rem,7vw,5.5rem)] text-white leading-[1.02] mb-6">
              {["I", "Design", "Beautiful", ""].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.2 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.15em]"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.7 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block mr-[0.15em] ${
                    i === 1 ? "text-[#BFFF00]" : i === 2 ? "text-[#5A5A5A]" : ""
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-[#A0A0A0] font-inter text-base md:text-lg max-w-sm leading-relaxed mb-8"
            >
              Product designer & frontend developer crafting high-impact digital
              experiences for brands that want to stand out.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/projects" className="btn-primary text-sm">
                View My Work
                <ArrowRightIcon size={16} />
              </Link>
              <Link href="/contact" className="btn-ghost text-sm">
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Image panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
            style={{ y: imgY }}
          >
            {/* Frame */}
            <div className="absolute -inset-2 border border-[#1F1F1F]/60 rounded-sm" />

            {/* Video container */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <video
                ref={videoRef}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                poster="https://picsum.photos/seed/kha-designer/800/1000"
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="/assets/hero-video.mp4" type="video/mp4" />
              </video>

              {/* Mute/Unmute button */}
              <button
                onClick={() => {
                  setIsMuted((v) => !v);
                  if (videoRef.current)
                    videoRef.current.muted = !videoRef.current.muted;
                }}
                className="absolute bottom-3 right-3 z-10 w-8 h-8 bg-black/60 backdrop-blur-sm border border-[#1F1F1F] flex items-center justify-center text-white/60 hover:text-[#BFFF00] hover:border-[#BFFF00] transition-all duration-200 cursor-pointer"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M6 10V2M2 6h1.5M8.5 6H10M3.5 3.5l5 5M8.5 3.5l-5 5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M6 10V2M2 6h1.5M8.5 6H10M3.5 3.5l5 5M8.5 3.5l-5 5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M4 4.5C4 4.5 4.5 4 6 4C7.5 4 8 4.5 8 4.5V7.5C8 7.5 7.5 8 6 8C4.5 8 4 7.5 4 7.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

              {/* Frame accent lines */}
              <div className="absolute top-0 right-0 w-10 h-px bg-[#BFFF00]" />
              <div className="absolute top-0 right-0 w-px h-10 bg-[#BFFF00]" />
              <div className="absolute bottom-0 left-0 w-10 h-px bg-[#BFFF00]" />
              <div className="absolute bottom-0 left-0 w-px h-10 bg-[#BFFF00]" />
            </div>

            {/* Badge — top left */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -left-3 top-4 z-10 bg-black border border-[#1F1F1F] px-3 py-2 flex items-center gap-2.5"
            >
              <div className="w-7 h-7 bg-[#BFFF00] flex items-center justify-center shrink-0">
                <span className="font-syne font-bold text-black text-[9px]">
                  AK
                </span>
              </div>
              <div>
                <p className="font-syne font-bold text-white text-[11px] leading-tight">
                  Kha Doan
                </p>
                <p className="font-inter text-[#5A5A5A] text-[9px]">
                  Product Designer
                </p>
              </div>
            </motion.div>

            {/* Badge — top right */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="absolute -right-2 top-6 z-10 bg-black/90 border border-[#1F1F1F] backdrop-blur-sm px-3 py-1.5 flex items-center gap-2"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <p className="font-inter text-[10px] text-white whitespace-nowrap">
                Available now
              </p>
            </motion.div>

            {/* Badge — bottom right */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="absolute -right-2 bottom-6 z-10 bg-black/90 border border-[#1F1F1F] backdrop-blur-sm px-3 py-2"
            >
              <p className="font-inter text-[9px] text-[#5A5A5A] uppercase tracking-widest mb-1.5">
                Stack
              </p>
              <div className="flex gap-1">
                {["React", "Next", "Figma", "GSAP"].map((t) => (
                  <span
                    key={t}
                    className="text-[8px] font-inter font-semibold bg-[#1F1F1F] text-[#A0A0A0] px-1.5 py-0.5 rounded-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Badge — bottom left */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              className="absolute -left-3 bottom-6 z-10 bg-[#BFFF00] px-3 py-2 flex items-center gap-2"
            >
              <span className="font-syne font-black text-black text-xl leading-none">
                8+
              </span>
              <div>
                <p className="font-syne font-bold text-black text-[9px] leading-tight">
                  Awards
                </p>
                <p className="font-inter text-black/50 text-[8px]">
                  Won this year
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[#5A5A5A] text-[10px] tracking-[0.2em] uppercase font-inter">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-[#5A5A5A] to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
