"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";

export default function CTASection() {
  return (
    <section className="py-32 md:py-40">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative border border-[#1F1F1F] p-12 md:p-20 text-center overflow-hidden"
        >
          {/* Background accent */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-[#BFFF00]/60 to-transparent" />

          {/* Corner accents */}
          <div className="absolute top-4 left-4 w-8 h-px bg-[#1F1F1F]" />
          <div className="absolute top-4 left-4 w-px h-8 bg-[#1F1F1F]" />
          <div className="absolute bottom-4 right-4 w-8 h-px bg-[#1F1F1F]" />
          <div className="absolute bottom-4 right-4 w-px h-8 bg-[#1F1F1F]" />

          <span className="eyebrow inline-block mb-6">Let&apos;s Collaborate</span>
          <h2 className="text-h1 text-white mb-6 max-w-2xl mx-auto">
            Have a project in mind?
            <br />
            <span className="text-[#BFFF00]">Let&apos;s make it happen.</span>
          </h2>
          <p className="text-[#A0A0A0] font-inter text-base mb-10 max-w-md mx-auto">
            I&apos;m currently open for freelance projects and exciting collaborations.
            Drop me a message and let&apos;s create something amazing.
          </p>
          <Link href="/contact" className="btn-primary mx-auto inline-flex text-sm">
            Start a Project
            <ArrowRightIcon size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
