"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, CheckCircle2, Sparkles } from "lucide-react";
import HomeAssistantBar from "./HomeAssistantBar";

export default function HeroSection({
  checklistDone,
  checklistTotal,
  overallPercent,
}) {
  return (
    <section
      id="home"
      className="relative min-h-[84svh] flex items-center overflow-hidden bg-navy-950 text-ivory-50"
    >
      {/* Background Editorial Photograph */}
      <Image
        src="/images/hero-himalaya.jpg"
        alt="Misty Himalayan mountain peaks at dawn along the pilgrimage corridor toward Shri Mata Vaishno Devi"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center sm:object-[65%_center] select-none"
      />

      {/* Refined gradient overlays for strong legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950/94 via-navy-950/76 to-navy-950/28"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/15 to-navy-950/45"
        aria-hidden="true"
      />

      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
        aria-hidden="true"
      />

      {/* Foreground content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-26 pb-20 sm:pt-30 sm:pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-navy-900/65 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium tracking-wide text-gold-300 mb-5 animate-fade-up">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Jai Mata Di · Pilgrimage Companion for Jammu &amp; Katra</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold tracking-tight leading-[1.08] text-ivory-50 animate-fade-up-delay-1">
            Walk every sacred step to{" "}
            <span className="text-gold-400 italic font-medium">
              Mata Vaishno Devi
            </span>{" "}
            with clarity.
          </h1>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-ivory-100/86 max-w-2xl animate-fade-up-delay-2">
            YatraMate brings verified Shri Mata Vaishno Devi Shrine Board
            guidance, a bilingual Gemini AI assistant, an interactive Katra–Bhawan
            map, and a simple preparation checklist into one calm companion.
          </p>

          {/* Prominent AI Assistant Search / Prompt Box */}
          <div className="mt-7 sm:mt-8 animate-fade-up-delay-3">
            <HomeAssistantBar />
          </div>

          {/* Secondary Action Row & Readiness Pill */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5 animate-fade-up-delay-3">
            <Link
              href="/maps"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-lg shadow-navy-950/30 hover:bg-gold-400 active:scale-[0.98] transition-all"
            >
              <MapPin className="h-4 w-4" />
              Open Interactive Maps
            </Link>

            <Link
              href="/checklist"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-900/60 backdrop-blur-sm px-4 py-2.5 text-xs sm:text-sm font-medium text-ivory-50 hover:bg-white/10 transition-colors tabular-nums"
            >
              <CheckCircle2 className="h-4 w-4 text-gold-400" />
              <span>
                {overallPercent}% Ready ({checklistDone}/{checklistTotal} tasks)
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
