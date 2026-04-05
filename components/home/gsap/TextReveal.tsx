"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
}

/** Word-by-word reveal */
export default function TextReveal({
  text,
  className = "",
  stagger = 0.06,
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const words = text.split(" ");
    el.innerHTML = words
      .map(
        (word) =>
          `<span class="word-wrap inline-block overflow-hidden mr-[0.25em]"><span class="word inline-block">${word}</span></span>`
      )
      .join("");

    const wordEls = el.querySelectorAll(".word");

    gsap.fromTo(
      wordEls,
      { y: "110%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.7,
        stagger,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, [text, stagger, delay]);

  return (
    <span ref={containerRef} className={className}>
      {text}
    </span>
  );
}

/** Character scramble reveal */
export function ScrambleHeading({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const chars =
      "!@#$%^&*()_+-=[]{}|;':,./<>?ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let frame = 0;
    const maxFrames = 45;

    function scramble() {
      if (!el) return;
      let result = "";
      for (let i = 0; i < children.length; i++) {
        if (children[i] === " ") {
          result += " ";
        } else if (i < (frame / maxFrames) * children.length) {
          result += children[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      el.textContent = result;
      frame++;
      if (frame < maxFrames) {
        requestAnimationFrame(scramble);
      } else if (el) {
        el.textContent = children;
      }
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      onEnter: () => {
        if (!el) return;
        el.textContent = Array(children.length).fill("X").join("");
        requestAnimationFrame(scramble);
      },
    });

    return () => st.kill();
  }, [children]);

  return (
    <span ref={spanRef} className={className}>
      {children}
    </span>
  );
}
