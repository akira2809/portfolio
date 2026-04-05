"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Signature Loading Screen
 * Digit counter: slot-machine blur effect (each digit slides/blurs smoothly on change)
 * Color: lime green (#BFFF00) accent on near-black (#090909)
 */

const BRAND_LINES = ["KHA", "DOAN"];

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function SignatureLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const digitSlotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const bar = barRef.current;
    const content = contentRef.current;
    const digitSlots = digitSlotRefs.current.filter(Boolean) as HTMLDivElement[];
    const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!overlay || !bar || !content) return;

    // ── Initial states ──
    gsap.set(letters, { opacity: 0, y: 14 });
    gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
    gsap.set(content, { opacity: 0 });

    // Fade in entire digit row
    gsap.fromTo(
      digitSlots.map((slot) => slot.closest(".digit-row") as HTMLElement),
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: "power2.out" }
    );

    // ── Letter reveal stagger ──
    gsap.to(letters, {
      opacity: 1,
      y: 0,
      duration: 0.4,
      stagger: 0.06,
      ease: "power3.out",
      delay: 0.15,
    });

    // ── Counter: 000 → 100 + slot machine blur ──
    const obj = { value: 0 };

    gsap.to(obj, {
      value: 100,
      duration: 2.6,
      ease: "power2.inOut",
      onUpdate() {
        const v = Math.round(obj.value);
        const display = String(v).padStart(3, "0");

        // Each digit slot: smooth slot-machine blur transition
        digitSlots.forEach((slot, i) => {
          const newChar = display[i];
          const currentChar = slot.dataset.char || "0";

          if (newChar !== currentChar) {
            const dir = Number(newChar) > Number(currentChar) ? -1 : 1;
            const nextDigit = DIGITS.indexOf(newChar);

            // Animate current digit sliding out with blur
            gsap.to(slot, {
              y: dir * 28,
              opacity: 0,
              filter: "blur(6px)",
              duration: 0.22,
              ease: "power2.in",
            });

            // Reset position & char, then animate new digit sliding in
            gsap.set(slot, { y: dir * -28, opacity: 0, filter: "blur(6px)" });
            slot.textContent = newChar;
            slot.dataset.char = newChar;

            gsap.to(slot, {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.28,
              ease: "power3.out",
            });
          }
        });

        // Bar synced to counter
        gsap.set(bar, { scaleX: v / 100 });

        // Letters reveal progressively — all done by 88%
        const visibleCount = Math.floor((v / 88) * letters.length);
        letters.forEach((letter, i) => {
          if (i < visibleCount) {
            gsap.to(letter, {
              opacity: 1,
              y: 0,
              duration: 0.28,
              ease: "power2.out",
            });
          }
        });
      },
      onComplete() {
        // Hold at 100
        gsap.delayedCall(0.6, () => {
          // Content fade in
          gsap.to(content, {
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
          });

          // Overlay fade out + kill pointer events on complete
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.8,
            ease: "power3.inOut",
            delay: 0.05,
            onComplete: () => {
              (overlay as HTMLElement).style.pointerEvents = "none";
            },
          });
        });
      },
    });
  }, []);

  const allLetters = BRAND_LINES.join("").split("");

  return (
    <>
      {/* ── Loading Overlay ── */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#090909]"
        style={{ pointerEvents: "all" }}
        aria-hidden="true"
      >
        {/* 3-digit counter with slot-machine slots */}
        <div className="digit-row flex items-center justify-center mb-10">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="relative w-[clamp(4rem,17vw,9rem)] h-[clamp(5rem,22vw,11rem)] overflow-hidden flex items-center justify-center"
            >
              <span
                ref={(el) => {
                  if (el) digitSlotRefs.current[i] = el;
                }}
                data-char="0"
                className="absolute font-syne font-black text-[clamp(5rem,22vw,11rem)] leading-none text-white select-none"
                style={{ letterSpacing: "0.01em" }}
              >
                0
              </span>
            </div>
          ))}
        </div>

        {/* Brand name letters — 2 lines */}
        <div className="flex flex-col items-center gap-3 mb-12">
          {BRAND_LINES.map((line, lineIdx) => (
            <div key={lineIdx} className="flex">
              {line.split("").map((char, charIdx) => {
                const globalIdx =
                  BRAND_LINES.slice(0, lineIdx).join("").length + charIdx;
                return (
                  <span
                    key={globalIdx}
                    ref={(el) => {
                      if (el) letterRefs.current[globalIdx] = el;
                    }}
                    className="font-syne font-black text-[clamp(1.2rem,5vw,2.2rem)] leading-none tracking-[0.18em] text-white"
                  >
                    {char}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        {/* Progress bar — lime green on dark */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="h-px bg-[#1F1F1F] w-full" />
          <div ref={barRef} className="h-[3.5px] bg-[#BFFF00]" />
        </div>
      </div>

      {/* ── Main Content ── */}
      <div ref={contentRef}>{children}</div>
    </>
  );
}
