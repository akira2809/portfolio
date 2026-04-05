"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface TrailPoint {
  x: number;
  y: number;
  opacity: number;
  size: number;
  id: number;
}

interface CursorLabel {
  text: string;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  const ringX = useSpring(cursorX, { damping: 28, stiffness: 280, mass: 0.5 });
  const ringY = useSpring(cursorY, { damping: 28, stiffness: 280, mass: 0.5 });

  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [label, setLabel] = useState<CursorLabel | null>(null);

  const trailRef = useRef<TrailPoint[]>([]);
  const lastRef = useRef({ x: 0, y: 0, t: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const updateTrail = () => {
      if (trailRef.current.length === 0) return;
      trailRef.current = trailRef.current
        .map((p) => ({ ...p, opacity: p.opacity - 0.06 }))
        .filter((p) => p.opacity > 0.01);
      setTrail([...trailRef.current]);
      rafRef.current = requestAnimationFrame(updateTrail);
    };

    rafRef.current = requestAnimationFrame(updateTrail);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const now = performance.now();
      const dt = now - lastRef.current.t;
      const dx = e.clientX - lastRef.current.x;
      const dy = e.clientY - lastRef.current.y;
      const speed = dt > 0 ? Math.sqrt(dx * dx + dy * dy) / dt : 0;

      if (speed > 0.15 && trailRef.current.length < 20) {
        const pt: TrailPoint = {
          x: lastRef.current.x,
          y: lastRef.current.y,
          opacity: 1,
          size: 5 + Math.random() * 4,
          id: now,
        };
        trailRef.current.push(pt);
        if (trailRef.current.length > 20) trailRef.current.shift();
      }

      lastRef.current = { x: e.clientX, y: e.clientY, t: now };

      // Update label position
      setLabel((prev) =>
        prev
          ? { ...prev, x: e.clientX + 24, y: e.clientY }
          : null
      );
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;

      const link = t.closest("a");
      const btn = t.closest("button");
      const card = t.closest(".showcase-card");
      const service = t.closest(".service-item");
      const cta = t.closest("[data-cursor='pointer']");

      if (link || btn || card || service || cta) {
        setIsHovering(true);

        let labelText = "View";
        if (card) labelText = "View";
        else if (link && (link as HTMLAnchorElement).href.includes("contact"))
          labelText = "Let's Talk";
        else if (btn && (btn as HTMLButtonElement).type === "submit")
          labelText = "Send";
        else if (link) labelText = "Go";

        setLabel({
          text: labelText,
          x: (e as MouseEvent).clientX + 24,
          y: (e as MouseEvent).clientY,
        });
      }
    };

    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (
        !t.closest("a") &&
        !t.closest("button") &&
        !t.closest(".showcase-card") &&
        !t.closest(".service-item") &&
        !t.closest("[data-cursor='pointer']")
      ) {
        setIsHovering(false);
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, [cursorX, cursorY]);

  if (isTouch) return null;

  return (
    <>
      {/* Trail */}
      {trail.map((p) => (
        <div
          key={p.id}
          className="fixed pointer-events-none z-[9997]"
          style={{
            left: p.x,
            top: p.y,
            transform: "translate(-50%, -50%)",
            opacity: p.opacity,
          }}
        >
          <div
            className="rounded-full bg-[#BFFF00]/30"
            style={{ width: p.size, height: p.size }}
          />
        </div>
      ))}

      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: isHovering ? 0 : 1, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <div className="w-2 h-2 rounded-full bg-white" />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: isHovering ? 72 : 36,
          height: isHovering ? 72 : 36,
          opacity: isVisible ? 1 : 0,
          borderColor: isHovering ? "rgba(191,255,0,0.8)" : "rgba(255,255,255,0.3)",
          backgroundColor: isHovering
            ? "rgba(191,255,0,0.05)"
            : "transparent",
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Label */}
      {label && (
        <div
          className="fixed pointer-events-none z-[9999] flex items-center gap-1.5"
          style={{
            left: label.x,
            top: label.y,
            transform: "translateY(-50%)",
          }}
        >
          <span className="font-syne text-[10px] font-semibold text-white bg-black/80 border border-[#1F1F1F] px-2 py-1 whitespace-nowrap backdrop-blur-sm">
            {label.text}
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-white/60">
            <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </>
  );
}
