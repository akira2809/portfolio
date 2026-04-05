import Link from "next/link";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  TwitterXIcon,
} from "@/components/ui/icons";

const socialLinks = [
  { icon: GithubIcon, href: "https://github.com", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { icon: TwitterXIcon, href: "https://x.com", label: "X / Twitter" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1F1F1F]">
      <div className="container-portfolio py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#BFFF00] flex items-center justify-center">
                <span className="font-syne font-bold text-black text-sm">
                  AK
                </span>
              </div>
              <span className="font-syne font-bold text-white text-lg tracking-tight">
                Portfolio
              </span>
            </Link>
            <p className="text-[#5A5A5A] text-sm font-inter max-w-xs">
              Crafting digital experiences that blend aesthetic precision with
              technical excellence.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap gap-8">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/projects", label: "Projects" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#A0A0A0] text-sm font-inter hover:text-[#BFFF00] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 border border-[#1F1F1F] flex items-center justify-center text-[#A0A0A0] hover:border-[#BFFF00] hover:text-[#BFFF00] transition-all duration-200 cursor-pointer"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-8 border-t border-[#1F1F1F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[#5A5A5A] text-sm font-inter">
            &copy; {new Date().getFullYear()} Kha Doan. All rights reserved.
          </p>
          <p className="text-[#5A5A5A] text-sm font-inter">
            Designed & built with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
