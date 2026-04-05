"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import CardTilt from "@/components/ui/CardTilt";
import Lightbox from "@/components/ui/Lightbox";

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  tags: string[];
}

export default function HorizontalShowcase({
  projects,
}: {
  projects: ShowcaseProject[];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<(ShowcaseProject & { isOpen: boolean }) | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const totalWidth = track.scrollWidth - section.offsetWidth;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${totalWidth + section.offsetWidth * 0.3}`,
        pin: true,
        pinSpacing: true,
        scrub: 1.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(track, {
      x: () => -(totalWidth),
      ease: "none",
    });

    const cards = track.querySelectorAll(".showcase-card");
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0.2, scale: 0.92, filter: "brightness(0.6)" },
        {
          opacity: 1,
          scale: 1,
          filter: "brightness(1)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            containerAnimation: tl,
            start: "left 85%",
            end: "left 40%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative bg-[#050505] overflow-hidden"
        style={{ height: "100vh" }}
      >
        <div
          ref={headerRef}
          className="absolute top-10 left-8 md:left-16 z-20 max-w-xs"
        >
          <span className="eyebrow">Selected Work</span>
          <h2 className="text-h2 text-white mt-2 leading-tight">
            Projects that define our craft.
          </h2>
          <p className="text-[#5A5A5A] font-inter text-sm mt-3 leading-relaxed">
            Scroll to explore our featured work
          </p>
        </div>

        {/* Progress bar bottom */}
        <div className="absolute bottom-8 left-8 right-8 md:left-16 md:right-16 z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-[#5A5A5A] uppercase tracking-widest">
                Featured Projects
              </span>
              <span className="font-mono text-[10px] text-[#BFFF00]">
                {projects.length} projects
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-[#5A5A5A] uppercase tracking-widest">
                Drag or scroll
              </span>
              <div className="w-16 h-px bg-[#1F1F1F] relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[#BFFF00] w-full"
                  ref={(el) => {
                    if (!el) return;
                    gsap.fromTo(
                      el,
                      { scaleX: 0, transformOrigin: "left" },
                      {
                        scaleX: 1,
                        ease: "none",
                        scrollTrigger: {
                          trigger: sectionRef.current,
                          start: "top top",
                          end: "bottom bottom",
                          scrub: 0.5,
                        },
                      }
                    );
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="flex items-center gap-8 absolute top-0 bottom-0 left-8 md:left-16"
          style={{ willChange: "transform", height: "100%", paddingTop: "80px", paddingBottom: "80px" }}
        >
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="showcase-card flex-shrink-0 w-[75vw] md:w-[55vw] lg:w-[42vw] xl:w-[36vw] cursor-pointer group"
              style={{ opacity: 0.2 }}
              onClick={() => setLightbox({ ...project, isOpen: true })}
            >
              <CardTilt className="relative w-full" maxTilt={8} perspective={1200}>
                <div className="relative w-full overflow-hidden" style={{ height: "calc(100vh - 160px)" }}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="75vw"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                  <div className="absolute top-5 left-5">
                    <span className="px-3 py-1.5 bg-[#BFFF00] text-black font-syne text-[10px] font-bold uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <h3 className="font-syne text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 group-hover:text-[#BFFF00] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-white/60 font-inter text-sm line-clamp-2 max-w-lg">
                      {project.description}
                    </p>
                  </div>
                  <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-12 h-12 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <ArrowUpRightIcon size={20} className="text-white" />
                  </div>
                  <div className="absolute top-5 right-5">
                    <span className="font-mono text-xs text-white/40">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 px-1">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-inter px-2 py-1 border border-[#1F1F1F] text-[#5A5A5A] uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardTilt>
            </div>
          ))}
          <div className="w-[20vw] flex-shrink-0" />
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          isOpen={lightbox.isOpen}
          onClose={() => setLightbox(null)}
          src={lightbox.image}
          title={lightbox.title}
          description={lightbox.description}
          tags={lightbox.tags}
          category={lightbox.category}
          year={lightbox.year}
        />
      )}
    </>
  );
}
