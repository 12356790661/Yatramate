import Link from "next/link";
import {
  Radio,
  MapPin,
  BedDouble,
  Stethoscope,
  PhoneCall,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

export default function QuickAccessStrip() {
  const items = [
    {
      href: "/info#rfid",
      title: "RFID & Registration",
      meta: "Free · 6-Hour Rule",
      description: "Mandatory access card rules, counters & accepted ID proofs.",
      icon: Radio,
    },
    {
      href: "/maps",
      title: "Interactive Maps",
      meta: "OpenStreetMap · 13 Pins",
      description: "Katra to Bhawan route, medical posts, helipads & stays.",
      icon: MapPin,
    },
    {
      href: "/info#accommodation",
      title: "Accommodation",
      meta: "Katra, Jammu & Track",
      description: "Niharika Complex, Shakti Bhawan, Ardhkuwari & free dorms.",
      icon: BedDouble,
    },
    {
      href: "/info#medical",
      title: "Medical & Helpline",
      meta: "24×7 · 1800-180-7212",
      description: "Bhawan ICU, track dispensaries & SMVD Narayana Hospital.",
      icon: Stethoscope,
    },
    {
      href: "/info#transportation",
      title: "Transit Services",
      meta: "Chopper · Battery · Ropeway",
      description: "Official booking guidance for Katra, Adhkuwari & Bhairon.",
      icon: BookOpen,
    },
    {
      href: "/info#contacts",
      title: "Emergency Contacts",
      meta: "Verified SMVDSB Desk",
      description: "Toll-free, WhatsApp +91-9906019494 & official emails.",
      icon: PhoneCall,
    },
  ];

  return (
    <section
      aria-label="Quick access to important pilgrimage information"
      className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 no-print"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl bg-white border border-sand-200/90 p-5 shadow-md shadow-navy-950/6 hover:shadow-xl hover:shadow-navy-950/10 hover:border-gold-400/75 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ivory-100 border border-sand-200 text-navy-900 group-hover:bg-navy-950 group-hover:text-gold-400 group-hover:border-navy-950 transition-colors duration-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-navy-900/35 group-hover:text-gold-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <h2 className="mt-4 font-serif text-lg font-semibold text-navy-950">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-gold-700">
                    {item.meta}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-navy-900/68">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
