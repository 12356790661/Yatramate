import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MapsExplorer from "@/components/MapsExplorer";

export const metadata = {
  title: "Pilgrimage Maps — Katra to Vaishno Devi | YatraMate",
  description:
    "Interactive OpenStreetMap guide covering Katra, Banganga, Charan Paduka, Ardhkuwari, Himkoti, Sanjichhat, Bhawan, Bhairon Temple, RFID counters, medical facilities, and helipads.",
};

export default function MapsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-navy-950">
      <Navbar variant="solid" />
      <main className="flex-1">
        <MapsExplorer />
      </main>
      <Footer />
    </div>
  );
}
