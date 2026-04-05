"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div" | "strong";
  delay?: number;
  stagger?: number;
  once?: boolean;
}

export default function SplitText({
  children,
  className = "",
  as: Tag = "span",
  delay = 0,
  stagger = 0.03,
  once = true,
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = el.querySelectorAll(".word");

    const animation = gsap.fromTo(
      words,
      { opacity: 0, y: "110%", rotateX: -40 },
      {
        opacity: 1,
        y: "0%",
        rotateX: 0,
        duration: 0.7,
        stagger,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
      }
    );

    return () => {
      animation.kill();
      ScrollTrigger.getAll()
        .filter((st) => st.vars.trigger === el)
        .forEach((st) => st.kill());
    };
  }, [children, delay, stagger, once]);

  const words = children.split(" ");

  return (
    // @ts-expect-error dynamic tag with ref
    <Tag ref={ref} className={`inline-block ${className}`}>
      {words.map((word, i) => (
        <span
          key={i}
          className="word inline-block overflow-hidden"
          style={{ display: "inline-block" }}
        >
          <span className="inline-block">
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
