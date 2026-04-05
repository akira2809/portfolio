"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";

interface VideoHoverPreviewProps {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

/**
 * Shows a looping video on hover after 400ms delay.
 * Falls back to poster/image if video not available.
 */
export default function VideoHoverPreview({
  src,
  poster,
  alt,
  className = "",
  containerClassName = "",
}: VideoHoverPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
        setIsVisible(true);
      }
    }, 400);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    leaveTimeoutRef.current = setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        video.pause();
        setIsVisible(false);
      }
    }, 200);
  }, []);

  return (
    <div
      className={`relative overflow-hidden ${containerClassName}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Poster / placeholder */}
      {poster && (
        <Image
          src={poster}
          alt={alt}
          fill
          className={`object-cover transition-opacity duration-500 ${
            isVisible ? "opacity-0" : "opacity-100"
          } ${className}`}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      )}

      {/* Video */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onCanPlay={() => setIsLoaded(true)}
      />

      {/* Loading shimmer */}
      {!isLoaded && isVisible && (
        <div className="absolute inset-0 bg-[#141414] animate-pulse" />
      )}
    </div>
  );
}
