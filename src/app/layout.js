import { Lora, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "YatraMate — Pilgrimage Companion for Shri Mata Vaishno Devi & Jammu",
  description:
    "AI-powered pilgrimage companion for Shri Mata Vaishno Devi, Katra & Jammu. Verified SMVDSB guidelines, bilingual AI assistant, interactive OpenStreetMap guide, and preparation checklist.",
};

export const viewport = {
  themeColor: "#0b162c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakartaSans.variable} ${notoDevanagari.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-ivory-50 text-navy-950 font-sans selection:bg-gold-200 selection:text-navy-950 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
