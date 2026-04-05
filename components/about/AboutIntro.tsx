"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircleIcon } from "@/components/ui/icons";

gsap.registerPlugin(ScrollTrigger);

export default function AboutIntro() {
  const sectionRef = useRef<HTMLElement>(null);

  // Header refs
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);

  // Section refs
  const beginningRef = useRef<HTMLDivElement>(null);
  const beginningImgsRef = useRef<HTMLDivElement>(null);
  const beginningTextRef = useRef<HTMLDivElement>(null);

  const breakthroughRef = useRef<HTMLDivElement>(null);
  const breakthroughTextRef = useRef<HTMLDivElement>(null);
  const breakthroughImgRef = useRef<HTMLDivElement>(null);

  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsItemsRef = useRef<HTMLDivElement[]>([]);

  const memoriesRef = useRef<HTMLDivElement>(null);
  const memoriesItemsRef = useRef<HTMLDivElement[]>([]);

  const awardsRef = useRef<HTMLDivElement>(null);
  const awardsItemsRef = useRef<HTMLDivElement[]>([]);

  const todayRef = useRef<HTMLDivElement>(null);
  const todayTextRef = useRef<HTMLDivElement>(null);
  const todayImgRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero: bio text reveal ──
      const heroEls = heroTextRef.current?.querySelectorAll("p, div") ?? [];
      gsap.fromTo(
        heroEls,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.2,
        },
      );

      // Hero image
      gsap.fromTo(
        heroImgRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, delay: 0.3, ease: "power3.out" },
      );

      // ── Beginning: images clip reveal ──
      const beginningImgs =
        beginningImgsRef.current?.querySelectorAll("img") ?? [];
      gsap.fromTo(
        beginningImgs,
        { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.1,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: beginningRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        },
      );

      gsap.fromTo(
        beginningTextRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: beginningRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        },
      );

      // ── Breakthrough ──
      gsap.fromTo(
        breakthroughTextRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: breakthroughRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        },
      );

      gsap.fromTo(
        breakthroughImgRef.current,
        { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: breakthroughRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        },
      );

      // ── Tools ──
      toolsItemsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            delay: i * 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: toolsRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      // ── Awards ──
      awardsItemsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: awardsRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      // ── Memories grid ──
      memoriesItemsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.92, y: 24 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: memoriesRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      // ── Today ──
      gsap.fromTo(
        todayTextRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: todayRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        },
      );

      // Parallax on workspace image
      gsap.fromTo(
        todayImgRef.current,
        { opacity: 0, x: 40, clipPath: "inset(0% 0% 100% 0%)" },
        {
          opacity: 1,
          x: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: todayRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        },
      );

      // ── Stats counter animation ──
      statsRef.current.forEach((el) => {
        if (!el) return;
        const numEl = el.querySelector(".stat-value");
        if (!numEl) return;
        const raw = parseInt((numEl as HTMLElement).dataset.raw ?? "0", 10);
        const suffix = (numEl as HTMLElement).dataset.suffix ?? "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: raw,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate() {
            numEl.textContent = Math.round(obj.val) + suffix;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const tools = [
    { label: "Figma", sub: "Design & Prototype" },
    { label: "React", sub: "Next.js / TS" },
    { label: "GSAP", sub: "Motion & Animation" },
    { label: "Tailwind", sub: "CSS & Styling" },
    { label: "Framer", sub: "High-fidelity" },
    { label: "Blender", sub: "3D Elements" },
  ];

  const memories = [
    {
      src: "https://picsum.photos/seed/about-portrait/800/900",
      alt: "Studio portrait",
      span: "col-span-2 row-span-2",
      minH: "420px",
    },
    {
      src: "https://picsum.photos/seed/about-friends1/500/500",
      alt: "The team",
      span: "",
      minH: "200px",
    },
    {
      src: "https://picsum.photos/seed/about-friends2/500/500",
      alt: "Good times",
      span: "",
      minH: "200px",
    },
    {
      src: "https://picsum.photos/seed/about-conference/900/400",
      alt: "Conference",
      span: "col-span-2",
      minH: "190px",
    },
    {
      src: "https://picsum.photos/seed/about-launch/900/400",
      alt: "Launch day",
      span: "col-span-2",
      minH: "190px",
    },
  ];

  const awards = [
    { year: "2024", title: "Best UX Design Award", org: "DesignConf Asia" },
    { year: "2024", title: "Product of the Year", org: "TechVina Awards" },
    { year: "2023", title: "Excellence in Frontend", org: "WebDev Summit" },
    { year: "2022", title: "Top Rising Designer", org: "Awwwards Honorable" },
  ];

  return (
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="container-portfolio">
        {/* ── Header: kept original ── */}
        <div className="mb-16">
          <span className="eyebrow inline-block mb-4">About Me</span>
          <h1 className="text-display text-white max-w-4xl leading-[1.05]">
            I&apos;m Kha — a product designer & frontend developer who believes
            great design is <span className="text-[#BFFF00]">invisible</span>{" "}
            until you notice everything feels right.
          </h1>
        </div>

        {/* ── Bio + Image: kept original ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div ref={heroTextRef}>
            <p className="text-[#A0A0A0] font-inter text-lg leading-relaxed mb-6">
              With over 6 years crafting digital products, I&apos;ve helped
              startups, agencies, and enterprises ship experiences that people
              genuinely enjoy using. Based in Ho Chi Minh City, I work with
              clients worldwide — from Silicon Valley fintechs to Southeast
              Asian edtechs.
            </p>
            <p className="text-[#A0A0A0] font-inter text-base leading-relaxed mb-8">
              My approach sits at the intersection of strategic thinking and
              obsessive attention to craft. I don&apos;t just make things look
              good — I make them work beautifully. Frontend code is my native
              language, which means I design with implementation in mind.
            </p>
            <div className="flex flex-col gap-3">
              {[
                "Design Systems & Scalable Component Libraries",
                "Complex Web & Mobile Applications",
                "Brand Identity & Visual Systems",
                "Interactive Prototyping & Motion Design",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircleIcon
                    size={16}
                    className="text-[#BFFF00] shrink-0"
                  />
                  <span className="text-[#A0A0A0] font-inter text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div ref={heroImgRef} className="relative">
            <div
              className="relative max-w-sm mx-auto"
              style={{ aspectRatio: "4/5" }}
            >
              <div className="absolute inset-0 border border-[#1F1F1F]" />
              <div className="absolute -top-4 -left-4 w-full h-full border border-[#BFFF00]/30" />
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt="Kha Doan"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>

        {/* ── Section: The Beginning ── */}
        <div ref={beginningRef} className="mb-24 md:mb-32">
          <div className="mb-12">
            <span className="eyebrow inline-block mb-3">Where it started</span>
            <h2 className="text-h2 text-white max-w-xl">
              Drawn to design before I knew the word.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Images */}
            <div ref={beginningImgsRef} className="relative">
              <div className="grid grid-cols-2 gap-3">
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "3/4" }}
                >
                  <Image
                    src="https://picsum.photos/seed/about-student1/400/530"
                    alt="Early design days"
                    fill
                    className="object-cover"
                  />
                </div>
                <div
                  className="relative overflow-hidden mt-8"
                  style={{ aspectRatio: "3/4" }}
                >
                  <Image
                    src="https://picsum.photos/seed/about-student2/400/530"
                    alt="Creative beginnings"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute -bottom-3 -right-3 bg-[#BFFF00] px-4 py-2">
                    <p className="font-syne font-bold text-black text-sm leading-tight">
                      2017
                    </p>
                    <p className="font-inter text-black/60 text-[9px]">
                      Design Student
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 left-1/2 w-px h-12 bg-[#BFFF00]/50" />
            </div>

            {/* Text */}
            <div ref={beginningTextRef}>
              <p className="text-[#A0A0A0] font-inter text-base leading-relaxed mb-5">
                I grew up sketching logos on notebook margins and designing
                Myspace layouts for friends. What started as a hobby became a
                calling. At 19, I enrolled in graphic design — not because I was
                told to, but because I couldn&apos;t imagine doing anything
                else.
              </p>
              <p className="text-[#A0A0A0] font-inter text-base leading-relaxed">
                The first time I coded a button that actually clicked and did
                something? That feeling never left me. I was hooked on the
                intersection of craft and function — where design meets
                engineering.
              </p>
            </div>
          </div>
        </div>

        {/* ── Section: Breakthrough ── */}
        <div ref={breakthroughRef} className="mb-24 md:mb-32">
          <div className="mb-12">
            <span className="eyebrow inline-block mb-3">The breakthrough</span>
            <h2 className="text-h2 text-white max-w-xl">
              That project that changed everything.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text */}
            <div ref={breakthroughTextRef}>
              <p className="text-[#A0A0A0] font-inter text-base leading-relaxed mb-5">
                In 2019, I took on a project that terrified me — a healthcare
                dashboard for a startup with zero budget and an impossible
                deadline. Two weeks, twelve screens, one developer who spoke
                zero design.
              </p>
              <p className="text-[#A0A0A0] font-inter text-base leading-relaxed mb-5">
                I shipped it. They scaled to 50,000 users. And I realized:
                design isn&apos;t about the tools. It&apos;s about solving
                problems that matter. Since then, I&apos;ve never backed down
                from a hard brief.
              </p>
              <p className="text-white font-inter text-base leading-relaxed font-medium italic">
                &ldquo;The hard projects are the ones worth doing.&rdquo;
              </p>
            </div>

            {/* Tall image */}
            <div ref={breakthroughImgRef} className="relative">
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "4/5" }}
              >
                <Image
                  src="https://picsum.photos/seed/about-breakthrough/600/750"
                  alt="The breakthrough project"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="absolute -inset-3 border border-[#1F1F1F]/60 pointer-events-none" />
              <div className="absolute -top-3 -right-3 w-10 h-px bg-[#BFFF00]" />
              <div className="absolute -top-3 -right-3 w-px h-10 bg-[#BFFF00]" />
            </div>
          </div>
        </div>

        {/* ── Section: Tools ── */}
        <div ref={toolsRef} className="mb-24 md:mb-32">
          <div className="mb-12">
            <span className="eyebrow inline-block mb-3">What I do</span>
            <h2 className="text-h2 text-white">Tools &amp; craft.</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {tools.map((tool, i) => (
              <div
                key={tool.label}
                ref={(el) => {
                  if (el) toolsItemsRef.current[i] = el;
                }}
                className="border border-[#1F1F1F] p-5 hover:border-[#BFFF00] transition-colors duration-300 group opacity-0"
              >
                <p className="font-syne text-base font-bold text-white mb-1 group-hover:text-[#BFFF00] transition-colors">
                  {tool.label}
                </p>
                <p className="font-inter text-[10px] text-[#5A5A5A]">
                  {tool.sub}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Section: Awards ── */}
        <div ref={awardsRef} className="mb-24 md:mb-32">
          <div className="mb-12">
            <span className="eyebrow inline-block mb-3">Recognition</span>
            <h2 className="text-h2 text-white">Awards &amp; milestones.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {awards.map((award, i) => (
              <div
                key={award.title}
                ref={(el) => {
                  if (el) awardsItemsRef.current[i] = el;
                }}
                className="border border-[#1F1F1F] p-6 hover:border-[#BFFF00] transition-colors duration-300 group relative opacity-0"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-0 group-hover:w-full h-px bg-[#BFFF00] transition-all duration-500" />

                {/* Year */}
                <span className="font-mono text-xs text-[#BFFF00] font-semibold block mb-4">
                  {award.year}
                </span>

                {/* Award icon */}
                <div className="w-10 h-10 border border-[#1F1F1F] flex items-center justify-center mb-4 group-hover:border-[#BFFF00] transition-colors duration-300">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="text-[#5A5A5A] group-hover:text-[#BFFF00] transition-colors duration-300"
                  >
                    <path
                      d="M9 1L11 6.5H17L12.5 10L14.5 16L9 12.5L3.5 16L5.5 10L1 6.5H7L9 1Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="font-syne text-sm font-bold text-white mb-1 group-hover:text-[#BFFF00] transition-colors duration-200 leading-tight">
                  {award.title}
                </h3>

                {/* Organization */}
                <p className="font-inter text-[10px] text-[#5A5A5A] uppercase tracking-widest">
                  {award.org}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Section: Memories ── */}
        <div ref={memoriesRef} className="mb-24 md:mb-32">
          <div className="mb-12">
            <span className="eyebrow inline-block mb-3">Memories</span>
            <h2 className="text-h2 text-white">Moments worth keeping close.</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {memories.map((m, i) => (
              <div
                key={m.src}
                ref={(el) => {
                  if (el) memoriesItemsRef.current[i] = el;
                }}
                className={`relative overflow-hidden group cursor-pointer ${m.span} opacity-0`}
                style={{ minHeight: m.minH }}
              >
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Section: Today ── */}
        <div ref={todayRef} className="mb-8">
          <div className="mb-12">
            <span className="eyebrow inline-block mb-3">Today</span>
            <h2 className="text-h2 text-white max-w-xl">
              Still building. Still learning.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text + Stats */}
            <div ref={todayTextRef}>
              <p className="text-[#A0A0A0] font-inter text-base leading-relaxed mb-5">
                Six years in, I still get excited about a great grid system and
                lose track of time debugging a tricky CSS animation. The
                difference is — now I know when to step back and ask if the
                design actually solves the problem.
              </p>
              <p className="text-[#A0A0A0] font-inter text-base leading-relaxed mb-8">
                I work with a small number of clients at a time, which means
                every project gets my full attention. If you want to build
                something that matters, let&apos;s talk.
              </p>

              {/* Stats */}
              <div className="flex gap-8">
                {[
                  { value: "6+", raw: 6, suffix: "+", label: "Years" },
                  { value: "45+", raw: 45, suffix: "+", label: "Projects" },
                  { value: "25+", raw: 25, suffix: "+", label: "Clients" },
                ].map((s) => (
                  <div
                    key={s.label}
                    ref={(el) => {
                      if (el) statsRef.current.push(el);
                    }}
                  >
                    <p
                      className="stat-value font-syne text-2xl font-bold text-[#BFFF00]"
                      data-raw={s.raw}
                      data-suffix={s.suffix}
                    >
                      {s.value}
                    </p>
                    <p className="font-inter text-[10px] text-[#5A5A5A] uppercase tracking-widest">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Workspace image */}
            <div ref={todayImgRef} className="relative opacity-0">
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <Image
                  src="https://picsum.photos/seed/about-workspace/900/506"
                  alt="Today's workspace"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
