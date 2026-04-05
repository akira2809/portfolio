"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MenuIcon, XIcon } from "@/components/ui/icons";
// import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTheme } from "@/components/ui/ThemeProvider";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isDark = theme === "dark";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? `${isDark ? "bg-black/90" : "bg-white/90"} backdrop-blur-md border-b border-[#1F1F1F]`
            : "bg-transparent"
        }`}
      >
        <div className="container-portfolio">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-[#BFFF00] flex items-center justify-center">
                <span className="font-syne font-bold text-black text-sm">
                  AK
                </span>
              </div>
              <span
                className={`font-syne font-bold text-lg tracking-tight ${isDark ? "text-white" : "text-[#111111]"}`}
              >
                Portfolio
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative font-syne text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-[#BFFF00]"
                        : isDark
                          ? "text-[#A0A0A0] hover:text-white"
                          : "text-[#5A5A5A] hover:text-[#111111]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#BFFF00]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              {/*<LanguageSwitcher />*/}

              {/* CTA */}
              <Link
                href="/contact"
                className="hidden md:inline-flex btn-primary"
              >
                Let&apos;s Talk
              </Link>

              {/* Mobile Toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                className={`md:hidden w-10 h-10 flex items-center justify-center cursor-pointer ${isDark ? "text-white" : "text-[#111111]"}`}
                aria-label="Open menu"
              >
                <MenuIcon size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-black flex flex-col"
          >
            <div className="flex items-center justify-between h-16 px-6 border-b border-[#1F1F1F]">
              <span className="font-syne font-bold text-white text-lg">
                Portfolio
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-white cursor-pointer"
                aria-label="Close menu"
              >
                <XIcon size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-2 p-6 flex-1">
              {navLinks.map((link, i) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className={`block font-syne text-3xl font-bold py-3 border-b border-[#1F1F1F] transition-colors duration-200 ${
                        isActive
                          ? "text-[#BFFF00]"
                          : "text-white hover:text-[#BFFF00]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="p-6 border-t border-[#1F1F1F] flex flex-col gap-3">
              <Link
                href="/contact"
                className="btn-primary w-full justify-center text-sm"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
