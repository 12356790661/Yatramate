import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChecklistPageClient from "@/components/ChecklistPageClient";

export const metadata = {
  title: "Pilgrim Preparation Checklist & Packing List | YatraMate",
  description:
    "Interactive Shri Mata Vaishno Devi preparation checklist covering registration, RFID 6-hour rule, documents, accommodation, health, and mindful packing.",
};

export default function ChecklistPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-navy-950">
      <Navbar variant="solid" />
      <main className="flex-1">
        <ChecklistPageClient />
      </main>
      <Footer />
    </div>
  );
}
