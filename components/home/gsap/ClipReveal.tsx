"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}

/** Clip-path reveal animation */
export default function ClipReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration: 1,
      delay,
      ease: "power3.out",
    };

    switch (direction) {
      case "up":
        fromVars.clipPath = "inset(100% 0% 0% 0%)";
        toVars.clipPath = "inset(0% 0% 0% 0%)";
        break;
      case "left":
        fromVars.clipPath = "inset(0% 0% 0% 100%)";
        toVars.clipPath = "inset(0% 0% 0% 0%)";
        break;
      case "right":
        fromVars.clipPath = "inset(0% 100% 0% 0%)";
        toVars.clipPath = "inset(0% 0% 0% 0%)";
        break;
    }

    gsap.fromTo(el, fromVars, toVars);

    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(el, fromVars, toVars);
      },
    });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, [delay, direction]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}

/** Scale + fade reveal */
export function ScaleReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, [delay]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
