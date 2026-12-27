"use client";

import {
  FileCheck2,
  Radio,
  BedDouble,
  Compass,
  ShieldAlert,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { INFO_HUB_TOPICS } from "@/data/yatraData";

const ICON_MAP = {
  FileCheck2,
  Radio,
  BedDouble,
  Compass,
  ShieldAlert,
};

export default function InfoHubSection({ onSelectTopic }) {
  return (
    <section
      id="info-hub"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-ivory-100/80 border-y border-sand-200/80"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header & Transparency Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Official Information Hub
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
              Essential Guidance at a Glance
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-navy-900/70">
              Organized reference cards covering the key topics pilgrims check
              most often. Open any card for structured planning notes.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-white border border-gold-300/70 px-4 py-3 text-xs text-navy-900/80 max-w-sm shadow-xs">
            <AlertCircle className="h-4 w-4 text-gold-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-navy-950">Sample information:</strong>{" "}
              Cards below contain illustrative guidance only. Always verify
              current policies with the official shrine board or state portal.
            </p>
          </div>
        </div>

        {/* 5 Organized Cards Grid (balanced 3 + 2 featured rhythm on desktop) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INFO_HUB_TOPICS.map((topic, index) => {
            const Icon = ICON_MAP[topic.icon] || AlertCircle;
            const isWideOnDesktop = index === 4;

            return (
              <article
                key={topic.id}
                className={`group flex flex-col justify-between rounded-3xl bg-white border border-sand-200 p-6 shadow-sm hover:shadow-xl hover:shadow-navy-950/8 hover:border-gold-400/70 hover:-translate-y-0.5 transition-all duration-200 ${
                  isWideOnDesktop ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors duration-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center rounded-full bg-gold-100/90 border border-gold-300/60 px-2.5 py-0.5 text-[11px] font-semibold text-gold-800">
                      {topic.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-navy-950">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/70">
                    {topic.shortSummary}
                  </p>

                  <ul
                    className={`mt-4 space-y-2 ${
                      isWideOnDesktop
                        ? "grid grid-cols-1 sm:grid-cols-3 sm:gap-4 sm:space-y-0"
                        : ""
                    }`}
                  >
                    {topic.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-navy-900/75"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-sand-200/80 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-navy-900/50">
                    Verify officially before travel
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectTopic(topic)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 group-hover:text-gold-700 transition-colors cursor-pointer no-print focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-md px-1"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
