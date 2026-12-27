import Link from "next/link";
import {
  MapPin,
  Stethoscope,
  Radio,
  Bus,
  BedDouble,
  ArrowRight,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { ROUTE_MILESTONES } from "@/data/smvdsbKnowledge";

export default function HomeMapsPromo() {
  const highlights = [
    { icon: Radio, label: "Registration & RFID", sub: "Bus Stand, SVDK, Banganga" },
    { icon: Stethoscope, label: "Medical & Hospitals", sub: "Katra SDH & SMVD Narayana" },
    { icon: Bus, label: "Transit & Helipads", sub: "Serli & Sanjichhat Helipads" },
    { icon: BedDouble, label: "Stay & Hubs", sub: "Niharika Complex & En-route" },
  ];

  return (
    <section
      aria-labelledby="maps-promo-heading"
      className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-navy-950 text-ivory-50 border border-navy-800 shadow-2xl shadow-navy-950/18">
          {/* Subtle atmospheric gold radial accent */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-gold-500/12 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-terracotta-600/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-7 sm:p-10 lg:p-12 items-center">
            {/* Left narrative */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/10 px-3.5 py-1 text-xs font-semibold text-gold-300">
                <Compass className="h-3.5 w-3.5" />
                Dedicated Interactive Map
              </div>

              <h2
                id="maps-promo-heading"
                className="mt-4 font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
              >
                Explore Katra to Bhawan on a real{" "}
                <span className="text-gold-400 italic font-medium">
                  OpenStreetMap
                </span>{" "}
                pilgrimage map.
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ivory-200/82">
                Browse verified shrines, RFID checkpoints, medical facilities,
                railway station, helipads, and Niharika Complex. Filter by
                category, search easily on mobile, and launch turn-by-turn
                directions directly in Google Maps.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 rounded-2xl bg-white/6 border border-white/10 p-3.5"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300 shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ivory-50">
                          {item.label}
                        </p>
                        <p className="text-xs text-ivory-200/65 mt-0.5">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/maps"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-navy-950 hover:bg-gold-400 transition-all shadow-lg shadow-navy-950/30"
                >
                  <MapPin className="h-4 w-4" />
                  Open Dedicated Maps Section
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs text-ivory-200/70">
                  <ShieldCheck className="h-4 w-4 text-sage-50/80" />
                  No fabricated pins · No fake live GPS
                </span>
              </div>
            </div>

            {/* Right visual route milestones card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-ivory-50 text-navy-950 border border-gold-300/40 p-5 sm:p-6 shadow-xl">
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-sand-200">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                      Traditional Route Overview
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-navy-950 mt-0.5">
                      Katra Base Camp → Bhawan → Bhairon
                    </h3>
                  </div>
                  <span className="rounded-full bg-navy-950 text-gold-300 text-[11px] font-semibold px-2.5 py-1 shrink-0">
                    SMVDSB Data
                  </span>
                </div>

                <ol className="mt-4 space-y-2.5">
                  {ROUTE_MILESTONES.map((stop, idx) => (
                    <li
                      key={stop.name}
                      className="flex items-center gap-3 text-sm"
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold shrink-0 ${
                          idx === 0 || idx === 6
                            ? "bg-terracotta-600 text-white"
                            : "bg-ivory-200 text-navy-950 border border-sand-300"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-medium text-navy-950 flex-1 min-w-0 truncate">
                        {stop.name}
                      </span>
                      <span className="text-xs font-semibold text-gold-700 tabular-nums shrink-0">
                        {stop.distanceKm}
                      </span>
                      <span className="hidden sm:inline text-xs text-navy-900/55 tabular-nums shrink-0 w-24 text-right">
                        {stop.altitudeFt}
                      </span>
                    </li>
                  ))}
                </ol>

                <p className="mt-4 pt-3 border-t border-sand-200 text-[11px] leading-relaxed text-navy-900/60">
                  Cumulative distances and approximate altitudes published by
                  SMVDSB. Tarakote Marg provides a ~7 km pony-free alternate
                  route toward Adhkuwari.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
