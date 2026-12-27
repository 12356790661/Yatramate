import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AssistantClient from "@/components/AssistantClient";

export const metadata = {
  title: "AI Yatra Assistant — Bilingual Gemini Companion | YatraMate",
  description:
    "Ask questions in English or Hindi about Shri Mata Vaishno Devi registration, RFID rules, accommodation, transport, medical care, and official helplines.",
};

export default function AssistantPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-navy-950">
      <Navbar variant="solid" />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="pt-32 pb-20 text-center text-sm text-navy-900/60">
              Loading AI Yatra Assistant…
            </div>
          }
        >
          <AssistantClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
