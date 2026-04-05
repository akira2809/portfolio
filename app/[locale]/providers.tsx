"use client";

import { HeroUIProvider } from "@heroui/react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import LenisSmoothScroll from "@/components/ui/LenisSmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import PageTransition from "@/components/ui/PageTransition";
import ScrollProgress from "@/components/ui/ScrollProgress";
import AnimatedFavicon from "@/components/ui/AnimatedFavicon";
import BackToTop from "@/components/ui/BackToTop";
import NoiseOverlay from "@/components/ui/NoiseOverlay";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <HeroUIProvider>
        <MotionConfig reducedMotion="user">
          <AnimatedFavicon />
          <NoiseOverlay />
          <LenisSmoothScroll>
            <ScrollProgress />
            <CustomCursor />
            <PageTransition>{children}</PageTransition>
            <BackToTop />
          </LenisSmoothScroll>
        </MotionConfig>
      </HeroUIProvider>
    </ThemeProvider>
  );
}
