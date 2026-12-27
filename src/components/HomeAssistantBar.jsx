"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles, ArrowRight } from "lucide-react";
import { SUGGESTED_ASSISTANT_PROMPTS } from "@/data/yatraData";

export default function HomeAssistantBar() {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState("en");

  const submitQuestion = (text) => {
    const trimmed = text.trim();
    if (!trimmed) {
      router.push(`/assistant?lang=${language}`);
      return;
    }
    router.push(
      `/assistant?q=${encodeURIComponent(trimmed)}&lang=${language}`
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitQuestion(question);
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="rounded-3xl bg-ivory-50/97 backdrop-blur-md border border-gold-300/60 p-3 sm:p-4 shadow-2xl shadow-navy-950/35">
        {/* Top bar: label + EN/HI language toggle */}
        <div className="flex items-center justify-between gap-2 px-1.5 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            {language === "hi"
              ? "YatraMate AI सहायक (आधिकारिक SMVDSB जानकारी)"
              : "Ask YatraMate AI · Grounded in official SMVDSB info"}
          </span>

          <div
            className="inline-flex rounded-full bg-ivory-200/80 p-0.5 border border-sand-300/70"
            role="group"
            aria-label="Assistant language"
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                language === "en"
                  ? "bg-navy-950 text-ivory-50"
                  : "text-navy-900/70 hover:text-navy-950"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("hi")}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                language === "hi"
                  ? "bg-navy-950 text-ivory-50"
                  : "text-navy-900/70 hover:text-navy-950"
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {/* Input row */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-900/45" />
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={1000}
              placeholder={
                language === "hi"
                  ? "पूछें: RFID नियम, पंजीकरण, आवास, चिकित्सा, हेलीकॉप्टर..."
                  : "Ask about RFID rule, registration, stays, medical, transport..."
              }
              aria-label="Ask YatraMate AI Assistant"
              className="w-full rounded-2xl bg-white border border-sand-300/90 pl-10 pr-4 py-3 text-sm sm:text-[15px] text-navy-950 placeholder:text-navy-900/45 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-navy-950 px-4 sm:px-5 py-3 text-sm font-semibold text-gold-300 hover:bg-navy-800 active:scale-[0.98] transition-all cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            aria-label="Ask AI Assistant"
          >
            <span className="hidden sm:inline">
              {language === "hi" ? "पूछें" : "Ask"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Suggested chips */}
        <div className="mt-2.5 flex flex-wrap gap-1.5 px-0.5">
          {SUGGESTED_ASSISTANT_PROMPTS.slice(0, 3).map((item) => {
            const label = language === "hi" ? item.hi : item.en;
            return (
              <button
                key={item.en}
                type="button"
                onClick={() => submitQuestion(label)}
                className="rounded-full bg-white/90 hover:bg-gold-100 border border-sand-200 hover:border-gold-400/70 px-3 py-1 text-[11px] sm:text-xs font-medium text-navy-900/80 transition-colors cursor-pointer"
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
