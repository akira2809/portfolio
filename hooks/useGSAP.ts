"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useGSAP(opts?: { scope?: React.RefObject<HTMLElement> }) {
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {}, opts?.scope as React.RefObject<HTMLElement>);
    ctxRef.current = ctx;
    return () => ctx.revert();
  }, []);

  return { gsap, ScrollTrigger, ctx: ctxRef };
}

/** Text scramble effect — each character randomizes then resolves */
export function scrambleText(
  element: HTMLElement,
  finalText: string,
  duration = 0.8
) {
  const chars = "!@#$%^&*()_+-=[]{}|;':,./<>?ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let frame = 0;
  const maxFrames = Math.round((duration * 60));

  function update() {
    let result = "";
    for (let i = 0; i < finalText.length; i++) {
      if (finalText[i] === " ") {
        result += " ";
        continue;
      }
      if (i < (frame / maxFrames) * finalText.length) {
        result += finalText[i];
      } else {
        result += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    element.textContent = result;
    frame++;
    if (frame < maxFrames) requestAnimationFrame(update);
    else element.textContent = finalText;
  }

  requestAnimationFrame(update);
}

/** Clip-path reveal from bottom to top */
export function clipReveal(element: HTMLElement, delay = 0) {
  gsap.fromTo(
    element,
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1,
      delay,
      ease: "power3.out",
    }
  );
}
