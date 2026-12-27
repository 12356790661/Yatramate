import { AlertTriangle, ShieldCheck, Info, ExternalLink } from "lucide-react";
import { ANNOUNCEMENTS } from "@/data/smvdsbKnowledge";

const STYLE_MAP = {
  critical: {
    icon: AlertTriangle,
    card: "bg-terracotta-50/70 border-terracotta-600/25",
    badge: "bg-terracotta-600 text-white",
    iconWrap: "bg-terracotta-600/12 text-terracotta-600",
  },
  warning: {
    icon: ShieldCheck,
    card: "bg-gold-50/90 border-gold-400/50",
    badge: "bg-gold-600 text-white",
    iconWrap: "bg-gold-500/15 text-gold-800",
  },
  info: {
    icon: Info,
    card: "bg-white border-sand-200",
    badge: "bg-navy-950 text-gold-300",
    iconWrap: "bg-navy-950/8 text-navy-900",
  },
};

export default function HomeAnnouncements() {
  return (
    <section
      aria-labelledby="announcements-heading"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-ivory-100/80 border-y border-sand-200/80"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Essential Travel Instructions
            </p>
            <h2
              id="announcements-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950"
            >
              Key Rules &amp; Official Advisories
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-navy-900/72">
              Verified Shri Mata Vaishno Devi Shrine Board instructions every
              pilgrim should read before starting the Katra–Bhawan trek.
            </p>
          </div>
          <a
            href="https://www.maavaishnodevi.org"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-1.5 rounded-full bg-white border border-sand-300 px-4 py-2 text-xs font-semibold text-navy-950 hover:border-gold-500 transition-colors"
          >
            Official SMVDSB Portal
            <ExternalLink className="h-3.5 w-3.5 text-gold-700" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ANNOUNCEMENTS.map((item) => {
            const theme = STYLE_MAP[item.severity] || STYLE_MAP.info;
            const Icon = theme.icon;

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 shadow-sm ${theme.card}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${theme.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.badge}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy-950 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-navy-900/55">
                    {item.titleHi}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-900/78">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-navy-950/10">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950 hover:text-gold-700 transition-colors"
                  >
                    Source: {item.sourceLabel}
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
