"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const milestonePhotos: Record<string, string> = {
  "2019": "https://picsum.photos/seed/tl2019/400/400",
  "2021": "https://picsum.photos/seed/tl2021/400/400",
  "2023": "https://picsum.photos/seed/tl2023/400/400",
  "2025": "https://picsum.photos/seed/tl2025/400/400",
};

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<HTMLDivElement[]>([]);
  const photoRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        headingRef.current?.children ?? [],
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Timeline line draw
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.out",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Each timeline item
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const photo = photoRefs.current[i];

        // Content slide in from left
        gsap.fromTo(
          el,
          { opacity: 0, x: -32 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        // Photo scale in from center
        if (photo) {
          gsap.fromTo(
            photo,
            { opacity: 0, scale: 0.5 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: "back.out(1.5)",
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 border-t border-[#1F1F1F]">
      <div className="container-portfolio">
        {/* Header */}
        <div ref={headingRef} className="mb-16">
          <span className="eyebrow mb-3 block opacity-0">The journey</span>
          <h2 className="text-h2 text-white max-w-xl opacity-0">
            Six years of building
            <br />
            <span className="text-[#BFFF00]">things that matter.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl">
          {/* Vertical line */}
          <div
            ref={lineRef}
            className="absolute left-[3.5rem] md:left-[4.5rem] top-0 bottom-0 w-px bg-[#1F1F1F] origin-top"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-0">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                ref={(el) => { if (el) itemRefs.current[i] = el; }}
                className="flex gap-6 md:gap-10 pl-20 md:pl-30 relative opacity-0"
              >
                {/* Photo circle */}
                <div
                  ref={(el) => { if (el) photoRefs.current[i] = el; }}
                  className="absolute left-0 top-0 w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-[#1F1F1F] shrink-0 z-10 opacity-0"
                >
                  {milestonePhotos[item.year] && (
                    <Image
                      src={milestonePhotos[item.year]}
                      alt={item.company}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-12 border-b border-[#1F1F1F] last:border-0 last:pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs text-[#BFFF00] font-semibold">
                      {item.year}
                    </span>
                    <div className="h-px flex-1 bg-[#1F1F1F]/50" />
                  </div>
                  <h3 className="font-syne text-lg font-bold text-white mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-[#BFFF00] text-xs font-syne font-semibold uppercase tracking-wider mb-3">
                    {item.company}
                  </p>
                  <p className="text-[#A0A0A0] font-inter text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
