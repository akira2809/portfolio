"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";

const doubled = [...services, ...services];

export default function MarqueeStrip() {
  return (
    <div className="relative border-y border-[#1F1F1F] overflow-hidden bg-[#0A0A0A] py-4">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex whitespace-nowrap gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ willChange: "transform" }}
      >
        {doubled.map((service, i) => (
          <span
            key={i}
            className="flex items-center gap-12 flex-shrink-0"
          >
            <span className="font-syne text-sm font-semibold tracking-widest uppercase text-[#5A5A5A]">
              {service}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#BFFF00] flex-shrink-0" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
