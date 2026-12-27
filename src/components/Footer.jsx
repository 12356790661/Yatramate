import Link from "next/link";
import { PhoneCall, ExternalLink } from "lucide-react";
import BrandMark from "./BrandMark";
import { NAV_LINKS } from "@/data/yatraData";
import { OFFICIAL_CONTACTS, OFFICIAL_SOURCES } from "@/data/smvdsbKnowledge";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-ivory-100/80 border-t border-gold-400/15 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-8 w-8" />
              <div>
                <span className="font-serif text-xl font-semibold text-ivory-50 block leading-none">
                  Yatra<span className="text-gold-400">Mate</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-ivory-200/60">
                  DevFest Jammu 2026
                </span>
              </div>
            </div>
            <p className="mt-3.5 text-sm leading-relaxed text-ivory-200/75 max-w-sm">
              A calm, verified pilgrimage companion for devotees visiting Shri
              Mata Vaishno Devi, Katra &amp; Jammu — combining official Shrine
              Board guidance, bilingual Gemini AI help, an OpenStreetMap route
              explorer, and a local-first checklist.
            </p>
            <a
              href={`tel:${OFFICIAL_CONTACTS.tollFree.replace(/-/g, "")}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/8 border border-gold-400/25 px-4 py-2 text-xs font-semibold text-gold-300 hover:bg-white/14 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              24×7 SMVDSB Toll-Free: {OFFICIAL_CONTACTS.tollFree}
            </a>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Explore
            </h3>
            <ul className="mt-3.5 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory-200/80 hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Sources */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Official SMVDSB Sources
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {Object.values(OFFICIAL_SOURCES)
                .slice(0, 4)
                .map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ivory-200/80 hover:text-gold-300 transition-colors"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3 w-3 opacity-60 shrink-0" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ivory-200/60">
          <p>
            YatraMate is an independent hackathon project built for DevFest
            Jammu 2026 and is not an official government or Shrine Board app.
            No live GPS, crowd counts, or live fares are fabricated.
          </p>
          <p className="shrink-0">
            Progress saved locally in this browser only (no cross-device sync).
          </p>
        </div>
      </div>
    </footer>
  );
}
