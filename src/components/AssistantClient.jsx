"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Sparkles,
  Send,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  Loader2,
  PhoneCall,
} from "lucide-react";
import { SUGGESTED_ASSISTANT_PROMPTS } from "@/data/yatraData";
import { OFFICIAL_CONTACTS } from "@/data/smvdsbKnowledge";

function renderInlineFormatting(text) {
  // Safe React rendering of **bold** and `code` without dangerouslySetInnerHTML
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-navy-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-ivory-200/80 px-1.5 py-0.5 text-[12px] font-mono text-navy-950"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedAnswer({ text }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-sm sm:text-[15px] leading-relaxed text-navy-900/90">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span
                className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0"
                aria-hidden="true"
              />
              <span>{renderInlineFormatting(trimmed.slice(2))}</span>
            </div>
          );
        }
        return <p key={i}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

const MAX_INPUT_CHARS = 1000;

const MODE_LABELS = {
  gemini: "YatraMate · Gemini AI",
  greeting: "YatraMate",
  "out-of-scope": "YatraMate · Scope Guard",
  "blocked-injection": "YatraMate · Scope Guard",
  clarification: "YatraMate · Clarification",
  "offline-kb": "YatraMate · Verified SMVDSB",
  "offline-fallback": "YatraMate · Verified SMVDSB",
};

const NON_CONTEXT_MODES = new Set([
  "greeting",
  "out-of-scope",
  "blocked-injection",
  "clarification",
]);

function buildValidHistory(msgs) {
  // Build strict alternating (user, assistant) completed in-domain pairs only
  const pairs = [];
  let pendingUser = null;

  for (const m of msgs) {
    if (m.failed) {
      pendingUser = null;
      continue;
    }
    if (m.role === "user") {
      pendingUser = m;
    } else if (m.role === "assistant" && pendingUser) {
      if (!NON_CONTEXT_MODES.has(m.mode)) {
        pairs.push(
          { role: "user", text: pendingUser.text },
          { role: "assistant", text: m.text }
        );
      }
      pendingUser = null;
    }
  }

  return pairs.slice(-6);
}

function createMsgId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function AssistantClient() {
  const searchParams = useSearchParams();
  const initialLang = searchParams.get("lang") === "hi" ? "hi" : "en";
  const initialQuery = searchParams.get("q") || "";

  const [language, setLanguage] = useState(initialLang);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [serverNotice, setServerNotice] = useState("");
  const [activeMode, setActiveMode] = useState(null);
  const [rateLimitInfo, setRateLimitInfo] = useState(null);

  const hasAutoSubmittedRef = useRef(false);
  const inFlightRef = useRef(false);
  const requestIdRef = useRef(0);
  const abortControllerRef = useRef(null);
  const messagesRef = useRef([]);
  const messagesEndRef = useRef(null);

  // Keep synchronous ref mirrored to latest committed messages
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Cancel any in-flight request on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  const sendQuestion = useCallback(
    async (text, langOverride) => {
      const trimmed = text.trim();
      // Synchronous lock prevents duplicate sends / race conditions from rapid clicks or Enter
      if (!trimmed || inFlightRef.current) return;
      inFlightRef.current = true;

      const targetLang = langOverride || language;
      const myRequestId = requestIdRef.current + 1;
      requestIdRef.current = myRequestId;

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setErrorMsg("");
      const historySnapshot = buildValidHistory(messagesRef.current);

      const userMsgId = createMsgId();
      const userMsg = { id: userMsgId, role: "user", text: trimmed };
      const nextMessages = [...messagesRef.current, userMsg];
      messagesRef.current = nextMessages;
      setMessages(nextMessages);
      setInput("");
      setIsLoading(true);

      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: trimmed,
            language: targetLang,
            history: historySnapshot,
          }),
          signal: controller.signal,
        });

        const data = await res.json();

        // Ignore stale response if chat was reset or superseded
        if (requestIdRef.current !== myRequestId) return;

        if (data?.rateLimit) {
          setRateLimitInfo(data.rateLimit);
        }
        if (!res.ok) {
          throw new Error(data?.error || "Could not get a response.");
        }

        if (data.mode) setActiveMode(data.mode);
        setServerNotice(data.notice || "");

        const assistantMsg = {
          id: createMsgId(),
          role: "assistant",
          text: data.answer,
          sources: Array.isArray(data.sources) ? data.sources : [],
          mode: data.mode,
          cached: Boolean(data.cached),
        };
        const updated = [...messagesRef.current, assistantMsg];
        messagesRef.current = updated;
        setMessages(updated);
      } catch (err) {
        if (err?.name === "AbortError" || requestIdRef.current !== myRequestId) {
          return;
        }
        // Mark the unanswered user turn failed so it never pollutes future history
        const marked = messagesRef.current.map((m) =>
          m.id === userMsgId ? { ...m, failed: true } : m
        );
        messagesRef.current = marked;
        setMessages(marked);
        setErrorMsg(
          err?.message ||
            (targetLang === "hi"
              ? "उत्तर प्राप्त करने में त्रुटि हुई। कृपया पुनः प्रयास करें।"
              : "Something went wrong reaching the assistant. Please try again.")
        );
      } finally {
        if (requestIdRef.current === myRequestId) {
          inFlightRef.current = false;
          setIsLoading(false);
        }
      }
    },
    [language]
  );

  // Auto-submit query passed from Homepage AI prompt bar
  useEffect(() => {
    if (initialQuery && !hasAutoSubmittedRef.current) {
      hasAutoSubmittedRef.current = true;
      sendQuestion(initialQuery, initialLang);
    }
  }, [initialQuery, initialLang, sendQuestion]);

  const handleLanguageSwitch = (newLang) => {
    setLanguage(newLang);
  };

  const handleReset = () => {
    requestIdRef.current += 1;
    abortControllerRef.current?.abort();
    inFlightRef.current = false;
    messagesRef.current = [];
    setMessages([]);
    setIsLoading(false);
    setErrorMsg("");
    setServerNotice("");
    setActiveMode(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="pt-22 sm:pt-26 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Powered by Gemini API
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
            AI Yatra Assistant
          </h1>
          <p className="mt-2 text-sm sm:text-base text-navy-900/72 max-w-xl">
            Concise, practical pilgrimage answers in English &amp; Hindi —
            strictly grounded in official SMVDSB guidelines.
          </p>
        </div>

        {/* Language Toggle & Reset */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div
            className="inline-flex rounded-full bg-white p-1 border border-sand-300 shadow-xs"
            role="group"
            aria-label="Choose response language"
          >
            <button
              type="button"
              onClick={() => handleLanguageSwitch("en")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                language === "en"
                  ? "bg-navy-950 text-ivory-50"
                  : "text-navy-900/70 hover:text-navy-950"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => handleLanguageSwitch("hi")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                language === "hi"
                  ? "bg-navy-950 text-ivory-50"
                  : "text-navy-900/70 hover:text-navy-950"
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Start new conversation"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sand-300 px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-ivory-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New Chat
          </button>
        </div>
      </div>

      {/* Mode / Grounding status banner */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-50 border border-sage-700/20 px-3 py-1 text-xs font-semibold text-sage-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          Pilgrimage &amp; J&amp;K Domain Guarded
        </span>
        {rateLimitInfo && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory-200/80 border border-sand-300 px-3 py-1 text-xs font-semibold text-navy-900 tabular-nums">
            {rateLimitInfo.remaining}/{rateLimitInfo.limit} left this hour
          </span>
        )}
        {activeMode === "gemini" && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-3 py-1 text-xs font-semibold text-gold-300">
            <Sparkles className="h-3 w-3" />
            Live Gemini AI
          </span>
        )}
        <a
          href={`tel:${OFFICIAL_CONTACTS.tollFree.replace(/-/g, "")}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sand-200 px-3 py-1 text-xs font-medium text-navy-900/80 hover:border-gold-400 transition-colors"
        >
          <PhoneCall className="h-3 w-3 text-gold-700" />
          24×7 Helpline: {OFFICIAL_CONTACTS.tollFree}
        </a>
      </div>

      {serverNotice && (
        <div className="mt-3.5 flex items-start gap-2.5 rounded-2xl bg-gold-50 border border-gold-300/80 px-4 py-3 text-xs text-navy-900/85">
          <AlertCircle className="h-4 w-4 text-gold-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{serverNotice}</p>
        </div>
      )}

      {/* Chat Container */}
      <div className="mt-5 rounded-3xl bg-white border border-sand-200 shadow-lg shadow-navy-950/6 overflow-hidden flex flex-col">
        {/* Messages area */}
        <div className="p-4 sm:p-6 space-y-5 min-h-[360px] max-h-[540px] overflow-y-auto bg-ivory-50/40">
          {messages.length === 0 && !isLoading && (
            <div className="flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-gold-400 shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-semibold text-navy-950">
                {language === "hi"
                  ? "अपनी यात्रा से जुड़ा प्रश्न पूछें"
                  : "Ask anything about your Yatra"}
              </h2>
              <p className="mt-1.5 text-sm text-navy-900/65 max-w-md">
                {language === "hi"
                  ? "पंजीकरण, RFID नियम, यात्रा योजना, बुज़ुर्गों की सहायता, आवास, परिवहन या जम्मू-कश्मीर के दर्शनीय स्थल — सीधे उत्तर पाएँ।"
                  : "Get direct answers on registration, RFID rules, custom itineraries, senior care, stays, transport, or Jammu & Kashmir travel."}
              </p>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 shadow-xs ${
                  msg.role === "user"
                    ? msg.failed
                      ? "bg-terracotta-600/90 text-ivory-50 rounded-br-sm"
                      : "bg-navy-950 text-ivory-50 rounded-br-sm"
                    : "bg-white border border-sand-200 text-navy-950 rounded-bl-sm"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gold-700 uppercase tracking-wider mb-2">
                    <Sparkles className="h-3 w-3" />
                    <span>
                      {MODE_LABELS[msg.mode] || "YatraMate · Verified SMVDSB"}
                      {msg.cached ? " · Cached" : ""}
                    </span>
                  </div>
                )}

                {msg.role === "user" ? (
                  <p className="text-sm sm:text-[15px] leading-relaxed">
                    {msg.text}
                  </p>
                ) : (
                  <FormattedAnswer text={msg.text} />
                )}

                {/* Official source links */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-sand-200/80 flex flex-wrap gap-2">
                    {msg.sources.map((src) => (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-ivory-100 hover:bg-gold-100 border border-sand-200 px-2.5 py-1 text-[11px] font-medium text-navy-900 transition-colors"
                      >
                        {language === "hi" && src.labelHi
                          ? src.labelHi
                          : src.label}
                        <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2.5 rounded-2xl bg-white border border-sand-200 px-4 py-3 text-sm text-navy-900/75 shadow-xs">
                <Loader2 className="h-4 w-4 animate-spin text-gold-600" />
                <span>
                  {language === "hi"
                    ? "सत्यापित श्राइन बोर्ड जानकारी देख रहा हूँ…"
                    : "Checking verified SMVDSB guidance…"}
                </span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-2xl bg-terracotta-50 border border-terracotta-600/25 px-4 py-3 text-xs sm:text-sm text-terracotta-600">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <form
          onSubmit={handleSubmit}
          className="p-3.5 sm:p-4 bg-white border-t border-sand-200"
        >
          <div className="flex items-center gap-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_INPUT_CHARS}
              placeholder={
                language === "hi"
                  ? "अपना यात्रा प्रश्न लिखें (जैसे: बुज़ुर्गों के लिए 2 दिन की योजना)…"
                  : "Ask a pilgrimage or J&K travel question (e.g., 2-day Katra plan for seniors)…"
              }
              aria-label="Ask YatraMate AI Assistant"
              disabled={isLoading}
              className="flex-1 rounded-2xl bg-ivory-50 border border-sand-300 px-4 py-3 text-sm sm:text-[15px] text-navy-950 placeholder:text-navy-900/45 focus:outline-none focus:ring-2 focus:ring-gold-500 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-navy-950 px-5 py-3 text-sm font-semibold text-gold-300 hover:bg-navy-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">
                {language === "hi" ? "भेजें" : "Send"}
              </span>
            </button>
          </div>
          {input.length > 750 && (
            <p className="mt-1.5 text-right text-[11px] font-medium text-gold-700 tabular-nums">
              {input.length}/{MAX_INPUT_CHARS} characters
            </p>
          )}
        </form>
      </div>

      {/* Suggested Questions */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-900/55 mb-2.5">
          {language === "hi" ? "सुझाए गए प्रश्न" : "Quick Questions"}
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_ASSISTANT_PROMPTS.map((item) => {
            const label = language === "hi" ? item.hi : item.en;
            return (
              <button
                key={item.en}
                type="button"
                disabled={isLoading}
                onClick={() => sendQuestion(label)}
                className="rounded-full bg-white hover:bg-gold-50 border border-sand-200 hover:border-gold-400/70 px-3.5 py-2 text-xs sm:text-sm font-medium text-navy-900/85 transition-colors cursor-pointer disabled:opacity-50"
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-xs text-navy-900/55 leading-relaxed">
        Security note: The Gemini API key is kept strictly server-side inside{" "}
        <code className="rounded bg-ivory-200 px-1 py-0.5">/api/assistant</code>{" "}
        and is never exposed in the browser. Always confirm live schedules,
        closures, and bookings at{" "}
        <a
          href="https://www.maavaishnodevi.org"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gold-700"
        >
          maavaishnodevi.org
        </a>
        .
      </p>
    </div>
  );
}
