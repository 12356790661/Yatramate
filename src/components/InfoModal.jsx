"use client";

import { useEffect, useRef } from "react";
import {
  X,
  AlertCircle,
  FileCheck2,
  Radio,
  BedDouble,
  Compass,
  ShieldAlert,
} from "lucide-react";

const ICON_MAP = {
  FileCheck2,
  Radio,
  BedDouble,
  Compass,
  ShieldAlert,
};

export default function InfoModal({ topic, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!topic) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [topic, onClose]);

  if (!topic) return null;

  const Icon = ICON_MAP[topic.icon] || AlertCircle;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/70 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[88svh] overflow-y-auto rounded-3xl bg-ivory-50 border border-sand-200 shadow-2xl shadow-navy-950/35 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 shrink-0">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 border border-gold-300/70 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold-800">
                {topic.tag}
              </span>
              <h3
                id="info-modal-title"
                className="mt-1 font-serif text-2xl font-semibold text-navy-950"
              >
                {topic.title}
              </h3>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close detail dialog"
            className="rounded-full p-2 text-navy-900/60 hover:bg-sand-200/70 hover:text-navy-950 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-navy-900/80">
          {topic.modalIntro}
        </p>

        <div className="mt-6 space-y-5">
          {topic.modalSections.map((section) => (
            <div
              key={section.heading}
              className="rounded-2xl bg-white border border-sand-200 p-4 sm:p-5"
            >
              <h4 className="text-sm font-semibold text-navy-950">
                {section.heading}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {section.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-900/75"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-navy-950 text-ivory-100/90 p-4 text-xs sm:text-sm leading-relaxed">
          <AlertCircle className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
          <p>{topic.disclaimer}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-navy-950 px-6 py-2.5 text-sm font-semibold text-ivory-50 hover:bg-navy-800 transition-colors cursor-pointer"
          >
            Close Guidance
          </button>
        </div>
      </div>
    </div>
  );
}
