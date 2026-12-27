import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InfoHubPageClient from "@/components/InfoHubPageClient";

export const metadata = {
  title: "Official Information Hub — Registration, RFID, Medical & FAQs | YatraMate",
  description:
    "Verified Shri Mata Vaishno Devi Shrine Board guidance for Yatra registration, RFID rules, accommodation, transportation, medical care, guidelines, contacts, and FAQs.",
};

export default function InfoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-navy-950">
      <Navbar variant="solid" />
      <main className="flex-1">
        <InfoHubPageClient />
      </main>
      <Footer />
    </div>
  );
}
