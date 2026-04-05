/**
 * Animated SVG Favicon
 * Shows scroll progress as a circular ring around "AK"
 * Mounts once on client side
 */
"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function AnimatedFavicon() {
  useEffect(() => {
    // Create SVG favicon dynamically
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("width", "32");
    svg.setAttribute("height", "32");
    svg.style.display = "none";

    // Background rect
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("width", "32");
    rect.setAttribute("height", "32");
    rect.setAttribute("fill", "#050505");
    svg.appendChild(rect);

    // Progress circle (stroke only)
    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", "16");
    circle.setAttribute("cy", "16");
    circle.setAttribute("r", "14");
    circle.setAttribute("fill", "none");
    circle.setAttribute("stroke", "#BFFF00");
    circle.setAttribute("stroke-width", "2");
    circle.setAttribute("stroke-dasharray", "88 88"); // 2*PI*14 = 88
    circle.setAttribute("stroke-dashoffset", "88"); // starts at 0 progress
    circle.setAttribute("transform", "rotate(-90 16 16)");
    circle.style.transition = "stroke-dashoffset 0.1s ease";
    svg.appendChild(circle);

    // Text
    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", "16");
    text.setAttribute("y", "16");
    text.setAttribute("font-family", "Arial Black, sans-serif");
    text.setAttribute("font-size", "10");
    text.setAttribute("font-weight", "900");
    text.setAttribute("fill", "#BFFF00");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    text.textContent = "AK";
    svg.appendChild(text);

    // Set favicon into <head>
    const serialized = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([serialized], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    // Remove existing favicon links from <head> (safe even if none exist)
    document.head
      .querySelectorAll("link[rel='icon'], link[rel='shortcut icon']")
      .forEach((el) => el.remove());

    const icon = document.createElement("link");
    icon.rel = "icon";
    icon.href = url;
    document.head.appendChild(icon);

    // Scroll-driven progress
    const circumference = 2 * Math.PI * 14; // ~88

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      const offset = circumference * (1 - Math.min(1, progress));
      circle.setAttribute("stroke-dashoffset", String(offset));
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      URL.revokeObjectURL(url);
    };
  }, []);

  return null;
}
