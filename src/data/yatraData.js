export const NAV_LINKS = [
  { id: "home", label: "Home", labelHi: "होम", href: "/" },
  { id: "maps", label: "Maps", labelHi: "मानचित्र", href: "/maps" },
  { id: "assistant", label: "AI Assistant", labelHi: "AI सहायक", href: "/assistant" },
  { id: "info", label: "Info Hub", labelHi: "जानकारी", href: "/info" },
  { id: "checklist", label: "Checklist", labelHi: "चेकलिस्ट", href: "/checklist" },
];

export const CHECKLIST_PHASES = [
  "All",
  "Registration & RFID",
  "Documents & Stay",
  "Health & Gear",
];

export const CHECKLIST_TASKS = [
  {
    id: "verify-official-advisory",
    title: "Check official SMVDSB weather & track updates before leaving",
    detail:
      "Review @OfficialSMVDSB on X, IMD alerts, or call 1800-180-7212 to confirm there are no rainfall or landslide advisories.",
    phase: "Registration & RFID",
    timing: "1–3 days prior",
  },
  {
    id: "online-registration",
    title: "Pre-register online on online.maavaishnodevi.org (or plan spot YRC)",
    detail:
      "Registration is 100% free for every pilgrim, including children and infants. Avoid unauthorized third-party agents.",
    phase: "Registration & RFID",
    timing: "2–6 weeks prior",
  },
  {
    id: "rfid-collection-plan",
    title: "Plan RFID card pickup & remember the 6-hour Banganga rule",
    detail:
      "An online slip alone cannot cross checkpoints. Collect your free RFID card only when ready — you must cross Banganga within 6 hours.",
    phase: "Registration & RFID",
    timing: "Day of trek",
  },
  {
    id: "id-proof-copies",
    title: "Pack original government photo ID (+ passport/visa if foreign national)",
    detail:
      "Accepted: Aadhaar, Voter ID, Driving License, PAN, or Passport. Keep originals in a waterproof pouch with backup copies.",
    phase: "Documents & Stay",
    timing: "2–3 days prior",
  },
  {
    id: "book-stay-transit",
    title: "Confirm travel tickets & official SMVDSB accommodation if needed",
    detail:
      "Check Katra (Niharika, Shakti, Ashirwad, Trikuta Bhawan), Jammu (Vaishnavi/Kalika/Saraswati Dham), or track rooms & free dorms.",
    phase: "Documents & Stay",
    timing: "3–6 weeks prior",
  },
  {
    id: "optional-transit-booking",
    title: "Book Helicopter, Battery Car or Ropeway only on the official portal",
    detail:
      "Helicopter (Katra–Sanjichhat / Jammu–Bhawan), Battery Car (Adhkuwari–Bhawan), and Ropeway (Bhawan–Bhairon) slots must be verified officially.",
    phase: "Documents & Stay",
    timing: "3–6 weeks prior",
  },
  {
    id: "emergency-contacts",
    title: "Save SMVDSB helplines & share itinerary with family",
    detail:
      "Save Toll-Free 1800-180-7212, General 01991-234804 / 234053, and WhatsApp +91-9906019494 offline on your phone.",
    phase: "Documents & Stay",
    timing: "1 week prior",
  },
  {
    id: "health-checkup",
    title: "Consult a doctor if you have heart, breathing, or joint conditions",
    detail:
      "No medical certificate is formally required, but medical consultation is strongly advised before the steep climb to Bhawan (~5,200 ft) or Bhairon (~6,619 ft).",
    phase: "Health & Gear",
    timing: "2–4 weeks prior",
  },
  {
    id: "footwear-rain-gear",
    title: "Prepare grippy walking shoes, layered warm clothes & rain poncho",
    detail:
      "Mountain weather changes quickly. Wear broken-in shoes and keep a lightweight poncho plus warm layer accessible.",
    phase: "Health & Gear",
    timing: "1 week prior",
  },
  {
    id: "travel-light-cloakroom",
    title: "Pack light for the track & plan cloakroom use for excess bags",
    detail:
      "Carry only water, snacks, medicines, ID & RFID card. Use free SMVDSB cloakrooms for heavy luggage (keep cash/jewelry with you).",
    phase: "Health & Gear",
    timing: "Day before trek",
  },
];

export const PACKING_CATEGORIES = [
  {
    id: "documents",
    title: "Documents",
    subtitle: "Keep originals sealed in a waterproof pouch",
    icon: "FolderCheck",
    items: [
      { id: "doc-id", label: "Original government-issued photo ID (Aadhaar / Voter / DL / PAN / Passport)" },
      { id: "doc-reg", label: "Online Yatra registration slip (for RFID exchange)" },
      { id: "doc-tickets", label: "Rail / flight / bus tickets & accommodation receipt" },
      { id: "doc-transit", label: "Helicopter / Battery Car booking confirmation (if booked)" },
      { id: "doc-rx", label: "Prescriptions for regular medications" },
      { id: "doc-contacts", label: "Written emergency contacts & SMVDSB 1800-180-7212" },
    ],
  },
  {
    id: "clothing",
    title: "Clothing",
    subtitle: "Modest, layered clothing for changing hill weather",
    icon: "Shirt",
    items: [
      { id: "clo-layers", label: "Comfortable breathable clothing (2–3 sets)" },
      { id: "clo-warm", label: "Warm jacket / fleece & thermal innerwear (evening chill)" },
      { id: "clo-rain", label: "Raincoat or waterproof poncho" },
      { id: "clo-shoes", label: "Grippy, broken-in walking or trekking shoes" },
      { id: "clo-socks", label: "Cushioned socks (3–4 pairs)" },
      { id: "clo-cap", label: "Sun cap, warm beanie or muffler" },
    ],
  },
  {
    id: "essentials",
    title: "Essentials",
    subtitle: "Light daypack items — deposit bulky bags in cloakrooms",
    icon: "Backpack",
    items: [
      { id: "ess-water", label: "Reusable water bottle (refill at RO points along track)" },
      { id: "ess-firstaid", label: "Personal medicines, plasters & pain relief balm" },
      { id: "ess-power", label: "Charged power bank & cables" },
      { id: "ess-snacks", label: "Light energy snacks, dry fruits & ORS packets" },
      { id: "ess-hygiene", label: "Lip balm, wipes, hand sanitizer & tissue" },
      { id: "ess-cash", label: "Small-denomination cash & separate valuables pouch" },
    ],
  },
];

export const ALL_PACKING_ITEM_IDS = PACKING_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => item.id)
);

export const SUGGESTED_ASSISTANT_PROMPTS = [
  {
    en: "What is the 6-hour RFID card rule?",
    hi: "RFID कार्ड का 6 घंटे का नियम क्या है?",
  },
  {
    en: "Which documents are needed for registration?",
    hi: "यात्रा पंजीकरण के लिए कौन-से दस्तावेज़ चाहिए?",
  },
  {
    en: "Where can I find medical help on the track?",
    hi: "यात्रा मार्ग पर चिकित्सा सहायता कहाँ मिलती है?",
  },
  {
    en: "How do Helicopter, Battery Car & Ropeway work?",
    hi: "हेलीकॉप्टर, बैटरी कार और रोपवे की जानकारी दें।",
  },
  {
    en: "Where is Shrine Board accommodation in Katra?",
    hi: "कटरा में श्राइन बोर्ड के रुकने के स्थान कौन-से हैं?",
  },
  {
    en: "What are the official 24×7 helpline numbers?",
    hi: "आधिकारिक 24×7 हेल्पलाइन नंबर क्या हैं?",
  },
];
