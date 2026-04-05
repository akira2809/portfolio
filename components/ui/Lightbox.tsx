"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { XIcon } from "@/components/ui/icons";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  year: string;
}

export default function Lightbox({
  isOpen,
  onClose,
  src,
  title,
  description,
  tags,
  category,
  year,
}: LightboxProps) {
  const close = useCallback(() => {
    onClose();
    document.body.style.overflow = "";
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9000] flex items-center justify-center p-4 md:p-8"
          onClick={close}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" />

          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 md:top-8 md:right-8 z-10 w-10 h-10 border border-[#1F1F1F] flex items-center justify-center text-[#A0A0A0] hover:border-[#BFFF00] hover:text-[#BFFF00] transition-all duration-200 cursor-pointer"
            aria-label="Close lightbox"
          >
            <XIcon size={18} />
          </button>

          {/* Content */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl flex flex-col md:flex-row gap-6 md:gap-8 bg-[#0A0A0A] border border-[#1F1F1F] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative w-full md:w-3/5 aspect-video md:aspect-auto md:min-h-[500px] shrink-0">
              <Image
                src={src}
                alt={title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Category + year overlay */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-[#BFFF00] text-black font-syne text-[10px] font-bold uppercase tracking-widest">
                  {category}
                </span>
                <span className="px-3 py-1 bg-black/60 backdrop-blur-sm font-mono text-[10px] text-white/60">
                  {year}
                </span>
              </div>
            </div>

            {/* Info panel */}
            <div className="flex flex-col justify-center p-6 md:p-8 min-w-0">
              <h2 className="font-syne text-2xl md:text-3xl font-bold text-white mb-3">
                {title}
              </h2>
              <p className="text-[#A0A0A0] font-inter text-sm leading-relaxed mb-6">
                {description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-inter px-2 py-1 border border-[#1F1F1F] text-[#5A5A5A] uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <a
                href="/contact"
                className="btn-primary text-sm self-start"
              >
                Start a Project
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
