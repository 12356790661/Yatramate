"use client";

import Link from "next/link";
import { Copy, Printer, ArrowRight, Compass } from "lucide-react";

export default function ReadinessSummary({
  checklistDone,
  checklistTotal,
  packingDone,
  packingTotal,
  overallPercent,
  onCopySummary,
  onPrint,
}) {
  const nextHref =
    checklistDone < checklistTotal || packingDone < packingTotal
      ? "/checklist"
      : "/info";
  const nextLabel =
    checklistDone < checklistTotal
      ? "Open Full Checklist & Packing"
      : packingDone < packingTotal
        ? "Finish Packing List"
        : "Review Official Info Hub";

  return (
    <section
      id="readiness"
      className="scroll-mt-20 pb-18 sm:pb-22 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-navy-950 text-ivory-50 p-7 sm:p-10 lg:p-12 shadow-2xl shadow-navy-950/15 border border-navy-800">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-500/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                <Compass className="h-4 w-4" />
                <span>Journey Readiness</span>
              </div>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ivory-50">
                {overallPercent === 100
                  ? "Wishing you a peaceful and safe yatra."
                  : `You are ${overallPercent}% ready for departure.`}
              </h2>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ivory-200/80 tabular-nums">
                You have completed{" "}
                <strong className="text-gold-300">
                  {checklistDone}/{checklistTotal}
                </strong>{" "}
                preparation tasks and packed{" "}
                <strong className="text-gold-300">
                  {packingDone}/{packingTotal}
                </strong>{" "}
                items. Copy a summary for family or print a clean copy before
                heading to Katra.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0 no-print">
              <Link
                href={nextHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-400 transition-colors"
              >
                {nextLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={onCopySummary}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-3 text-sm font-medium text-ivory-50 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Copy className="h-4 w-4 text-gold-300" />
                Copy Summary
              </button>

              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-3 text-sm font-medium text-ivory-50 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Printer className="h-4 w-4 text-gold-300" />
                Print List
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
