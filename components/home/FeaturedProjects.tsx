"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { projects } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const featured = projects.filter((p) => p.featured).slice(0, 3);

export default function FeaturedProjects() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-portfolio">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Selected Work"
            heading="Featured Projects"
            description="A curated selection of projects where design meets function."
          />
          <Link
            href="/projects"
            className="font-syne text-sm font-semibold text-[#BFFF00] hover:underline flex items-center gap-1 shrink-0"
          >
            View all projects
            <ArrowUpRightIcon size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/projects`}
                className="group block card overflow-hidden p-0"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#141414]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div className="flex items-center gap-2 text-[#BFFF00] font-syne text-sm font-semibold">
                      View Project <ArrowUpRightIcon size={14} />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#5A5A5A] text-xs font-inter uppercase tracking-widest">
                      {project.category}
                    </span>
                    <span className="text-[#5A5A5A] text-xs font-mono">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-syne text-lg font-bold text-white group-hover:text-[#BFFF00] transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-[#A0A0A0] text-sm font-inter mt-2 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
