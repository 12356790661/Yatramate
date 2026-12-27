"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  FileCheck2,
  Radio,
  BedDouble,
  Bus,
  Stethoscope,
  ShieldAlert,
  PhoneCall,
  ExternalLink,
  Search,
  ChevronDown,
  MapPin,
  Sparkles,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  INFO_CATEGORIES,
  FAQ_ITEMS,
  OFFICIAL_CONTACTS,
  OFFICIAL_SOURCES,
} from "@/data/smvdsbKnowledge";

const ICON_MAP = {
  FileCheck2,
  Radio,
  BedDouble,
  Bus,
  Stethoscope,
  ShieldAlert,
  PhoneCall,
};

export default function InfoHubPageClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0]?.id || null);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INFO_CATEGORIES.filter((cat) => {
      if (selectedCat !== "all" && cat.id !== selectedCat) return false;
      if (!q) return true;
      return (
        cat.title.toLowerCase().includes(q) ||
        cat.titleHi.toLowerCase().includes(q) ||
        cat.summary.toLowerCase().includes(q) ||
        cat.keyPoints.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCat]);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.questionHi.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="pt-22 sm:pt-26 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Verified Information Hub
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
            Official Pilgrimage Guide
          </h1>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-navy-900/72">
            Structured guidance for Registration, RFID cards, Accommodation,
            Transportation, Medical facilities, Rules, Official Contacts, and
            FAQs — every card links directly to verified SMVDSB sources.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/assistant"
            className="inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-xs sm:text-sm font-semibold text-gold-300 hover:bg-navy-800 transition-colors"
          >
            <Sparkles className="h-4 w-4" />
            Ask AI Assistant
          </Link>
          <Link
            href="/maps"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-sand-300 px-5 py-2.5 text-xs sm:text-sm font-semibold text-navy-950 hover:border-gold-500 transition-colors"
          >
            <MapPin className="h-4 w-4 text-gold-700" />
            Open Maps
          </Link>
        </div>
      </div>

      {/* Emergency Contact Quick Bar */}
      <div className="mt-7 rounded-3xl bg-navy-950 text-ivory-50 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shadow-lg">
        <a
          href={`tel:${OFFICIAL_CONTACTS.tollFree.replace(/-/g, "")}`}
          className="flex items-center gap-3 rounded-2xl bg-white/8 hover:bg-white/14 p-3.5 transition-colors"
        >
          <PhoneCall className="h-5 w-5 text-gold-400 shrink-0" />
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ivory-200/65">
              24×7 Toll-Free
            </p>
            <p className="text-sm font-semibold text-gold-300">
              {OFFICIAL_CONTACTS.tollFree}
            </p>
          </div>
        </a>

        <a
          href="https://wa.me/919906019494"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl bg-white/8 hover:bg-white/14 p-3.5 transition-colors"
        >
          <MessageCircle className="h-5 w-5 text-gold-400 shrink-0" />
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ivory-200/65">
              WhatsApp Helpline
            </p>
            <p className="text-sm font-semibold text-ivory-50">
              {OFFICIAL_CONTACTS.whatsapp}
            </p>
          </div>
        </a>

        <a
          href="mailto:dm_enquiry@maavaishnodevi.net"
          className="flex items-center gap-3 rounded-2xl bg-white/8 hover:bg-white/14 p-3.5 transition-colors"
        >
          <Mail className="h-5 w-5 text-gold-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-ivory-200/65">
              Enquiry Email
            </p>
            <p className="text-xs font-semibold text-ivory-50 truncate">
              dm_enquiry@maavaishnodevi.net
            </p>
          </div>
        </a>

        <a
          href={OFFICIAL_SOURCES.online.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl bg-gold-500 text-navy-950 hover:bg-gold-400 p-3.5 transition-colors"
        >
          <ExternalLink className="h-5 w-5 shrink-0" />
          <div>
            <p className="text-[11px] uppercase tracking-wider font-semibold text-navy-950/75">
              Official Bookings
            </p>
            <p className="text-xs font-bold">online.maavaishnodevi.org</p>
          </div>
        </a>
      </div>

      {/* Search + Category Filter Tabs */}
      <div className="mt-7 space-y-3.5">
        <div className="relative max-w-lg">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-900/45" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search registration, RFID, Bhojanalaya, helicopter, FAQ…"
            aria-label="Search information hub"
            className="w-full rounded-2xl bg-white border border-sand-300 pl-10 pr-4 py-2.5 text-sm text-navy-950 placeholder:text-navy-900/45 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCat === "all"
                ? "bg-navy-950 text-ivory-50 border-navy-950"
                : "bg-white text-navy-900/80 border-sand-200 hover:border-gold-400"
            }`}
          >
            All Categories ({INFO_CATEGORIES.length})
          </button>
          {INFO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCat === cat.id
                  ? "bg-navy-950 text-ivory-50 border-navy-950"
                  : "bg-white text-navy-900/80 border-sand-200 hover:border-gold-400"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Category Cards */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredCategories.map((cat) => {
          const Icon = ICON_MAP[cat.icon] || FileCheck2;
          return (
            <section
              key={cat.id}
              id={cat.id}
              className="scroll-mt-24 flex flex-col justify-between rounded-3xl bg-white border border-sand-200 p-6 sm:p-7 shadow-sm"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-navy-950 leading-tight">
                      {cat.title}
                    </h2>
                    <p className="text-xs font-medium text-gold-700 mt-0.5">
                      {cat.titleHi}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-navy-900/80">
                  {cat.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {cat.keyPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-navy-900/80"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-sand-200 flex items-center justify-between gap-3 text-xs">
                <span className="text-navy-900/55">Verified reference</span>
                <a
                  href={cat.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-navy-950 hover:text-gold-700 transition-colors"
                >
                  {cat.source.label}
                  <ExternalLink className="h-3.5 w-3.5 text-gold-700" />
                </a>
              </div>
            </section>
          );
        })}
      </div>

      {/* Frequently Asked Questions Accordion */}
      <section id="faq" className="mt-14 scroll-mt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Quick Answers
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy-950">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-6 space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white border border-sand-200 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-ivory-50/70 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                      {faq.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-navy-950 mt-0.5">
                      {faq.question}
                    </h3>
                    <p className="text-xs text-navy-900/55 mt-0.5">
                      {faq.questionHi}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-navy-900/50 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-gold-700" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-navy-900/80 border-t border-sand-200/60 bg-ivory-50/40">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
