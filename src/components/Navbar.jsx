"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, Sparkles, BookOpen, CheckSquare, Home } from "lucide-react";
import BrandMark from "./BrandMark";
import { NAV_LINKS } from "@/data/yatraData";

const MOBILE_ICON_MAP = {
  home: Home,
  maps: MapPin,
  assistant: Sparkles,
  info: BookOpen,
  checklist: CheckSquare,
};

export default function Navbar({ variant = "auto" }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Use solid header on internal pages or when scrolled on homepage
  const isSolid = variant === "solid" || pathname !== "/" || isScrolled || isMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
        isSolid
          ? "bg-navy-950/96 backdrop-blur-md border-b border-gold-400/20 shadow-lg shadow-navy-950/20"
          : "bg-gradient-to-b from-navy-950/85 via-navy-950/45 to-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-md"
            aria-label="YatraMate Home"
          >
            <BrandMark className="h-8 w-8 sm:h-9 sm:w-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-ivory-50">
                Yatra<span className="text-gold-400">Mate</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-ivory-200/75 hidden sm:block mt-0.5">
                Jammu · Vaishno Devi
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                    isActive
                      ? "text-gold-300 bg-white/8"
                      : "text-ivory-100/85 hover:text-ivory-50 hover:bg-white/6"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-px bg-gold-400 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/maps"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3.5 py-2 text-xs font-semibold text-ivory-50 hover:bg-white/15 hover:border-gold-400/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              Explore Map
            </Link>
            <Link
              href="/assistant"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-xs sm:text-sm font-semibold text-navy-950 shadow-sm hover:bg-gold-400 active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory-50"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Ask AI
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/maps"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-gold-400/30 px-2.5 py-1.5 text-xs font-medium text-gold-200"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              Maps
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-ivory-50 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 cursor-pointer"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <div
        id="mobile-nav-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="px-4 pt-2 pb-5 space-y-1 bg-navy-950 border-t border-white/10"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            const Icon = MOBILE_ICON_MAP[link.id] || Home;

            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gold-500/15 text-gold-300 border border-gold-400/25"
                    : "text-ivory-100/90 hover:bg-white/8"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-gold-400" />
                  <span>{link.label}</span>
                  <span className="text-xs text-ivory-200/50">· {link.labelHi}</span>
                </span>
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                )}
              </Link>
            );
          })}

          <div className="pt-2 grid grid-cols-2 gap-2">
            <Link
              href="/assistant"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-500 px-3 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-400 transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              Ask AI
            </Link>
            <a
              href="tel:18001807212"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3 py-2.5 text-xs font-semibold text-ivory-50"
            >
              Helpline 1800-180-7212
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
