/**
 * Verified official Shri Mata Vaishno Devi Shrine Board (SMVDSB) knowledge base.
 * Used as the grounding source for:
 *  - /info (Information Hub)
 *  - /api/assistant (Gemini system instruction + transparent offline fallback)
 *  - Homepage announcements & quick-access cards
 *
 * No live prices, live weather, live crowd numbers, or live slot availability
 * are fabricated here. Pilgrims are always directed to official URLs/helplines.
 */

export const OFFICIAL_SOURCES = {
  portal: {
    label: "SMVDSB Official Portal",
    labelHi: "श्री माता वैष्णो देवी श्राइन बोर्ड पोर्टल",
    url: "https://www.maavaishnodevi.org",
  },
  online: {
    label: "SMVDSB Online Booking & Services",
    labelHi: "ऑनलाइन बुकिंग एवं सेवाएँ",
    url: "https://online.maavaishnodevi.org",
  },
  twitter: {
    label: "Official Updates on X (@OfficialSMVDSB)",
    labelHi: "आधिकारिक अपडेट्स (@OfficialSMVDSB)",
    url: "https://x.com/OfficialSMVDSB",
  },
  smvdnsh: {
    label: "SMVD Narayana Superspeciality Hospital",
    labelHi: "एसएमवीडी नारायणा सुपरस्पेशलिटी अस्पताल",
    url: "https://www.smvdnsh.in",
  },
  osm: {
    label: "OpenStreetMap Region View",
    labelHi: "ओपनस्ट्रीटमैप क्षेत्र दृश्य",
    url: "https://www.openstreetmap.org/#map=13/33.012/74.943",
  },
};

export const OFFICIAL_CONTACTS = {
  tollFree: "1800-180-7212",
  generalHelplines: ["01991-234804", "01991-234053"],
  whatsapp: "+91-9906019494",
  onlineSupport: ["01991-232887", "01991-232820"],
  emails: [
    { label: "General & Reservations", value: "dm_enquiry@maavaishnodevi.net" },
    { label: "Online Bookings", value: "online@maavaishnodevi.net" },
    { label: "Website Helpdesk", value: "helpdesk@maavaishnodevi.org" },
  ],
  social: "@OfficialSMVDSB",
};

export const ROUTE_MILESTONES = [
  { name: "Katra (Base Camp)", distanceKm: "0 km", altitudeFt: "~2,500–2,600 ft" },
  { name: "Banganga", distanceKm: "~1 km", altitudeFt: "~2,800 ft" },
  { name: "Charan Paduka", distanceKm: "~2.5 km", altitudeFt: "~3,380 ft" },
  { name: "Ardhkuwari (Adhkuwari)", distanceKm: "~6 km", altitudeFt: "~4,800 ft" },
  { name: "Himkoti", distanceKm: "~8.5 km", altitudeFt: "~5,120 ft" },
  { name: "Sanjichhat", distanceKm: "~9.5 km", altitudeFt: "~6,200 ft" },
  { name: "Bhawan (Holy Cave)", distanceKm: "~13 km", altitudeFt: "~5,200 ft" },
  { name: "Bhairon Temple", distanceKm: "~14.5 km (via Bhawan)", altitudeFt: "~6,619 ft" },
];

export const ANNOUNCEMENTS = [
  {
    id: "rfid-six-hour",
    severity: "critical",
    badge: "Mandatory Rule",
    badgeHi: "अनिवार्य नियम",
    title: "6-Hour RFID Checkpoint Rule at Banganga",
    titleHi: "बाणगंगा चेकपोस्ट का 6 घंटे का RFID नियम",
    summary:
      "After collecting your free RFID Yatra Access Card in Katra, you must cross the first checkpoint at Banganga within 6 hours. Otherwise the card is deactivated and must be reissued.",
    summaryHi:
      "कटरा में निःशुल्क RFID यात्रा कार्ड लेने के 6 घंटे के भीतर बाणगंगा चेकपोस्ट पार करना अनिवार्य है, अन्यथा कार्ड निष्क्रिय हो जाता है और नया कार्ड लेना पड़ता है।",
    sourceUrl: OFFICIAL_SOURCES.portal.url,
    sourceLabel: "maavaishnodevi.org",
  },
  {
    id: "no-agents",
    severity: "warning",
    badge: "Official Notice",
    badgeHi: "आधिकारिक सूचना",
    title: "Registration is Free — Beware of Unauthorized Agents",
    titleHi: "पंजीकरण निःशुल्क है — अनधिकृत एजेंटों से सावधान",
    summary:
      "Yatra registration and RFID card issuance are 100% free. SMVDSB does not authorize any third-party agent or website for darshan, helicopter, or accommodation bookings.",
    summaryHi:
      "यात्रा पंजीकरण और RFID कार्ड पूरी तरह निःशुल्क हैं। श्राइन बोर्ड किसी निजी एजेंट या तृतीय-पक्ष वेबसाइट को बुकिंग के लिए अधिकृत नहीं करता।",
    sourceUrl: OFFICIAL_SOURCES.online.url,
    sourceLabel: "online.maavaishnodevi.org",
  },
  {
    id: "live-weather-disclaimer",
    severity: "info",
    badge: "Check Before Trek",
    badgeHi: "यात्रा से पहले जाँचें",
    title: "Live Track Status & Weather Advisories",
    titleHi: "लाइव मार्ग स्थिति व मौसम चेतावनी",
    summary:
      "YatraMate does not show live weather, landslide closures, or crowd counts. Always verify current track openings via @OfficialSMVDSB, IMD alerts, or the 24×7 helpline (1800-180-7212).",
    summaryHi:
      "YatraMate लाइव मौसम या भीड़ संख्या नहीं दिखाता। ताज़ा मार्ग स्थिति के लिए @OfficialSMVDSB, IMD अलर्ट या 24×7 हेल्पलाइन (1800-180-7212) से पुष्टि करें।",
    sourceUrl: OFFICIAL_SOURCES.twitter.url,
    sourceLabel: "@OfficialSMVDSB",
  },
];

export const INFO_CATEGORIES = [
  {
    id: "registration",
    icon: "FileCheck2",
    title: "Registration",
    titleHi: "यात्रा पंजीकरण",
    subtitle: "Online & spot registration, valid photo IDs, and free booking rules.",
    summary:
      "Every pilgrim — including children and infants — must register before beginning the Shri Mata Vaishno Devi Yatra. Registration is completely free of cost.",
    keyPoints: [
      "Pre-register online at online.maavaishnodevi.org using valid ID details to generate an online booking slip.",
      "Offline spot registration is freely available at Yatra Registration Counter (YRC) near Katra Bus Stand, YRC Counter No. 2, SVDK Katra Railway Station, Niharika Complex, Serli Helipad, and Tarakote.",
      "Online-registered pilgrims must physically collect their RFID card at designated counters in Katra or Jammu (Jammu Airport, Vaishnavi Dham) before trekking.",
      "Carry an original government-issued photo ID: Aadhaar Card, Voter ID, Driving License, PAN Card, or Passport (mandatory with valid visa for foreign nationals).",
      "No third-party agent or private portal is authorized to charge for registration.",
    ],
    source: OFFICIAL_SOURCES.online,
  },
  {
    id: "rfid",
    icon: "Radio",
    title: "RFID Card & Rules",
    titleHi: "RFID कार्ड व नियम",
    subtitle: "Mandatory access card, 6-hour Banganga rule, and checkpoint scanning.",
    summary:
      "The RFID-based Yatra Access Card enables pilgrim safety monitoring, crowd management, and timely emergency assistance across the track.",
    keyPoints: [
      "Mandatory for every pilgrim (including children and infants). No entry is allowed beyond Banganga / Darshani Deodi without a valid RFID card.",
      "100% free of cost. Pilgrims are photographed on the spot when issued a card offline.",
      "6-Hour Rule: You must cross the first checkpoint at Banganga within 6 hours of issuance, or the card deactivates and must be reissued. Register only when ready to trek.",
      "Keep the RFID card accessible/visible as it is scanned electronically and manually at multiple checkpoints up to Bhawan.",
      "In case of loss, damage, or emergency, notify the nearest Shrine Board helpdesk or security post immediately.",
    ],
    source: OFFICIAL_SOURCES.portal,
  },
  {
    id: "accommodation",
    icon: "BedDouble",
    title: "Accommodation",
    titleHi: "आवास व्यवस्था",
    subtitle: "Shrine Board guest houses, huts, rooms & free dormitories across Jammu, Katra & track.",
    summary:
      "SMVDSB provides economical rooms, suites, huts, and dormitory beds at base locations and en-route stops. Advance bookings are exclusively via online.maavaishnodevi.org.",
    keyPoints: [
      "Katra & Base: Niharika Complex / Niharika Yatri Niwas (near Bus Stand, central enquiry & reservation hub), Shakti Bhawan, Ashirwad Bhawan, Trikuta Bhawan (near YRC II), and Spiritual Growth Centre.",
      "Jammu (near Railway Station): Vaishnavi Dham, Kalika Dham, and Saraswati Dham.",
      "En-Route & Shrine: Rooms and dormitories are available at Ardhkuwari (Adhkuwari), Sanjichhat (near helipad), and Bhawan.",
      "Free large open halls / dormitory spaces operate on a first-come, first-served basis at Adhkuwari, Sanjichhat, and Bhawan.",
      "Free woolen blankets are issued against a refundable security deposit — keep your receipt safe.",
      "For live availability and current tariffs, check online.maavaishnodevi.org or call 01991-234053.",
    ],
    source: OFFICIAL_SOURCES.online,
  },
  {
    id: "transportation",
    icon: "Bus",
    title: "Transportation",
    titleHi: "परिवहन व यात्रा साधन",
    subtitle: "Helicopter, Battery Car, Bhawan–Bhairon Ropeway, Tarakote Marg & rail/road hubs.",
    summary:
      "Pilgrims reach Katra via road or SVDK Katra Railway Station and can ascend on foot (traditional track or gentler Tarakote Marg) or use official Shrine Board transit services.",
    keyPoints: [
      "Helicopter Service: Operates Sector-I (Katra Serli Helipad ↔ Sanjichhat) and Sector-II (Jammu ↔ Bhawan). Book exclusively on online.maavaishnodevi.org. Weather-cancellation refunds are processed at Serli Helipad, Sanjichhat Helipad, or Jammu Airport counters.",
      "Battery Car Service: Eco-friendly vehicles running between Adhkuwari and Bhawan, primarily supporting elderly, children, and differently-abled pilgrims.",
      "Bhawan–Bhairon Passenger Ropeway: Cable car linking Bhawan to Bhairon Ji Temple to ease the steep climb (~1.5 km).",
      "Tarakote Marg: A ~7 km dedicated, pony-free, gentler pedestrian alternate route merging toward Adhkuwari.",
      "Pony / Palki / Pitthu rates and current slot tariffs are regulated by SMVDSB — verify official rates on-site or at maavaishnodevi.org rather than relying on touts.",
    ],
    source: OFFICIAL_SOURCES.online,
  },
  {
    id: "medical",
    icon: "Stethoscope",
    title: "Medical Facilities",
    titleHi: "चिकित्सा सुविधाएँ",
    subtitle: "24-hour dispensaries, oxygen posts, Bhawan ICU & Narayana Superspeciality Hospital.",
    summary:
      "No medical certificate is formally mandatory, but pilgrims with heart, respiratory, or orthopedic conditions are advised to consult a physician before undertaking the climb.",
    keyPoints: [
      "Katra Town: Block Hospital Katra and a 24-hour charitable dispensary run by the Shrine Board.",
      "On-Track Medical Aid: Basic medical units, oxygen cylinders, and emergency medicines are stationed at Banganga, Adhkuwari, Sanjichhat, and Bhawan.",
      "Bhawan ICU: Dispensary with a 24-hour Intensive Care Unit (ICU) for acute emergencies at the shrine.",
      "Tertiary Care: Shri Mata Vaishno Devi Narayana Superspeciality Hospital (SMVDNSH) at Kakryal (~12 km from Katra) provides specialized hospital care; advanced care is also available in Jammu.",
      "In distress on the track, immediately alert the nearest Shrine Board staff, security post, or call 1800-180-7212.",
    ],
    source: OFFICIAL_SOURCES.smvdnsh,
  },
  {
    id: "guidelines",
    icon: "ShieldAlert",
    title: "Pilgrimage Guidelines",
    titleHi: "यात्रा दिशानिर्देश व सुविधाएँ",
    subtitle: "Do's & Don'ts, Bhojanalayas, drinking water, cloakrooms & prohibited items.",
    summary:
      "Follow official Shrine Board instructions for safety, hygiene, and smooth darshan along the Trikuta Hills.",
    keyPoints: [
      "Do: Carry only essentials (light snacks, water bottle, prescribed medicines, original photo ID, RFID card). Wear grippy footwear and rain protection.",
      "Do: Check IMD weather updates and @OfficialSMVDSB before trekking; postpone during heavy rain or landslide alerts.",
      "Do: Use official walking tracks only — shortcuts and unmarked paths are strictly prohibited.",
      "Don't: Carry bulky luggage, sharp, flammable, or prohibited items. Leather items, phones, and cameras face restrictions near the sanctum sanctorum.",
      "Don't: Stop or rest near landslide-prone slopes, drainage channels, or trek alone at night in low visibility.",
      "Food & Water: SMVDSB runs hygienic, no-profit no-loss Bhojanalayas at Adhkuwari, Sanjichhat & Bhawan (24×7), controlled-rate Refreshment View Points, and safe drinking water/RO coolers along the tracks.",
      "Cloakrooms: Free cloakrooms operate at Shrine Board guest houses and major stops (including Bhawan). Do not leave cash or jewelry inside deposited luggage.",
    ],
    source: OFFICIAL_SOURCES.portal,
  },
  {
    id: "contacts",
    icon: "PhoneCall",
    title: "Important Contacts",
    titleHi: "महत्वपूर्ण संपर्क सूत्र",
    subtitle: "Official 24×7 SMVDSB toll-free helpline, WhatsApp, email & online support.",
    summary:
      "Always verify booking queries, emergencies, or rumours directly through the Shri Mata Vaishno Devi Shrine Board's official channels.",
    keyPoints: [
      `24×7 Toll-Free Call Centre Helpline: ${OFFICIAL_CONTACTS.tollFree}`,
      `General Enquiries & Reservation Office: ${OFFICIAL_CONTACTS.generalHelplines.join(" / ")}`,
      `Official WhatsApp Helpline: ${OFFICIAL_CONTACTS.whatsapp}`,
      `Online Services & Technical Support: ${OFFICIAL_CONTACTS.onlineSupport.join(" / ")}`,
      "Official Emails: dm_enquiry@maavaishnodevi.net (reservations), online@maavaishnodevi.net (online bookings), helpdesk@maavaishnodevi.org (website support).",
      "Verified Social Media: X handle @OfficialSMVDSB for official announcements and track updates.",
    ],
    source: OFFICIAL_SOURCES.portal,
  },
];

export const FAQ_ITEMS = [
  {
    id: "faq-rfid-cost",
    category: "RFID & Registration",
    question: "Is the RFID Yatra Access Card free, and do children need one?",
    questionHi: "क्या RFID यात्रा कार्ड निःशुल्क है और क्या बच्चों के लिए भी आवश्यक है?",
    answer:
      "Yes. Both Yatra registration and the RFID Yatra Access Card are 100% free of cost. Every pilgrim — including children and infants — must have an individual RFID card to cross Banganga and enter the track.",
  },
  {
    id: "faq-six-hour",
    category: "RFID & Registration",
    question: "What is the 6-hour rule after collecting the RFID card?",
    questionHi: "RFID कार्ड लेने के बाद 6 घंटे का नियम क्या है?",
    answer:
      "After your RFID card is issued at a Katra counter, you must cross the first checkpoint at Banganga within 6 hours. If you miss the 6-hour window, the card is deactivated/confiscated and you must get a fresh card reissued. Register only when you are ready to begin the trek.",
  },
  {
    id: "faq-online-slip",
    category: "RFID & Registration",
    question: "Can I start trekking with just an online booking slip?",
    questionHi: "क्या सिर्फ़ ऑनलाइन बुकिंग स्लिप से यात्रा शुरू कर सकते हैं?",
    answer:
      "No. An online Yatra slip alone cannot cross the checkpoints. You must show your online booking slip and original government photo ID at a designated counter (Bus Stand, Katra Railway Station, Niharika Complex, Jammu Airport, Vaishnavi Dham Jammu, or Tarakote) to collect your physical RFID card.",
  },
  {
    id: "faq-documents",
    category: "Documents",
    question: "Which ID proofs are accepted for Yatra registration?",
    questionHi: "यात्रा पंजीकरण के लिए कौन-से पहचान पत्र मान्य हैं?",
    answer:
      "Adults should carry an original government-issued photo ID such as Aadhaar Card, Voter ID, Driving License, PAN Card, or Passport. Foreign nationals must carry a valid Passport with a valid Indian Visa.",
  },
  {
    id: "faq-medical",
    category: "Medical",
    question: "Is a medical certificate mandatory? Where is medical help available?",
    questionHi: "क्या मेडिकल सर्टिफिकेट अनिवार्य है? चिकित्सा सहायता कहाँ मिलती है?",
    answer:
      "No formal medical certificate is mandatory, though pilgrims with heart, breathing, or orthopedic issues should consult a doctor first. Medical aid units and oxygen cylinders are stationed at Banganga, Adhkuwari, Sanjichhat, and Bhawan (24-hour ICU), plus Katra's charitable dispensary/Block Hospital and SMVD Narayana Superspeciality Hospital at Kakryal (~12 km from Katra).",
  },
  {
    id: "faq-tarakote",
    category: "Route & Transport",
    question: "What is Tarakote Marg and how does it differ from the traditional track?",
    questionHi: "ताराकोट मार्ग क्या है और यह पारंपरिक मार्ग से कैसे अलग है?",
    answer:
      "Tarakote Marg is a ~7 km scenic, gentler, pony-free alternate pedestrian track connecting the Katra side toward Adhkuwari. It also has its own dedicated RFID registration counter. The traditional track passes through Banganga and Charan Paduka.",
  },
  {
    id: "faq-live-info",
    category: "General",
    question: "Does YatraMate show live crowd counts, weather, or helicopter ticket prices?",
    questionHi: "क्या YatraMate लाइव भीड़, मौसम या हेलीकॉप्टर किराया दिखाता है?",
    answer:
      "No. To avoid misleading pilgrims with fabricated or outdated figures, YatraMate does not display live GPS tracking, crowd counts, live weather, or live fares. Please check online.maavaishnodevi.org, @OfficialSMVDSB, or call 1800-180-7212.",
  },
];

/**
 * Concise plain-text knowledge block injected into the Gemini system instruction.
 */
export function buildGeminiKnowledgePrompt() {
  const milestonesText = ROUTE_MILESTONES.map(
    (m) => `- ${m.name}: ${m.distanceKm}, approx. ${m.altitudeFt}`
  ).join("\n");

  const categoriesText = INFO_CATEGORIES.map(
    (c) =>
      `### ${c.title}\n${c.summary}\n${c.keyPoints.map((p) => `- ${p}`).join("\n")}\nSource: ${c.source.url}`
  ).join("\n\n");

  return `
OFFICIAL VERIFIED SMVDSB KNOWLEDGE BASE (Shri Mata Vaishno Devi Shrine Board):
Official Main Website: ${OFFICIAL_SOURCES.portal.url}
Official Online Bookings: ${OFFICIAL_SOURCES.online.url}
Official X Updates: ${OFFICIAL_SOURCES.twitter.url}
24x7 Toll-Free Helpline: ${OFFICIAL_CONTACTS.tollFree}
General Helplines: ${OFFICIAL_CONTACTS.generalHelplines.join(", ")}
WhatsApp Helpline: ${OFFICIAL_CONTACTS.whatsapp}
Online Support: ${OFFICIAL_CONTACTS.onlineSupport.join(", ")}

KEY ROUTE MILESTONES (Cumulative from Katra, approximate elevation):
${milestonesText}

${categoriesText}

INFORMATION EXPLICITLY NOT AVAILABLE IN THIS KNOWLEDGE BASE (must state clearly if asked):
- Live weather, rainfall, fog, snowfall, or landslide closures right now.
- Live darshan queue waiting time, live crowd numbers, or live slot availability.
- Exact live ticket prices/fares for helicopter, battery car, ropeway, pony, palki, pitthu, or specific room tariffs.
- Exact GPS coordinates of individual drinking water taps or individual toilet blocks along the trail.
- Live bus/train/flight schedules or live GPS tracking of pilgrims.
`.trim();
}

/**
 * Transparent offline fallback matcher used ONLY when GEMINI_API_KEY is not configured
 * on the server or the upstream Gemini call fails.
 */
export function matchOfflineKnowledge(query, language = "en") {
  const q = query.toLowerCase();
  const isHi = language === "hi";

  const rules = [
    {
      keywords: ["rfid", "6 hour", "six hour", "card", "banganga", "6 घंटे", "कार्ड", "बाणगंगा"],
      en: {
        answer:
          "**RFID Yatra Access Card (Verified SMVDSB Rules):**\n- **Mandatory & Free:** Required for every pilgrim (including children/infants) and **100% free**.\n- **6-Hour Rule:** Cross Banganga checkpoint within **6 hours** of issue, otherwise the card is deactivated and must be reissued.\n- **Where to Collect:** Katra Bus Stand YRC, YRC Counter No. 2, SVDK Katra Railway Station, Niharika Complex, Serli Helipad, Tarakote, Jammu Airport, or Vaishnavi Dham Jammu.\n- Keep it visible for checkpoint scans up to Bhawan.",
        sources: [OFFICIAL_SOURCES.portal, OFFICIAL_SOURCES.online],
      },
      hi: {
        answer:
          "**RFID यात्रा एक्सेस कार्ड (सत्यापित श्राइन बोर्ड नियम):**\n- **अनिवार्य और निःशुल्क:** बच्चों/शिशुओं सहित प्रत्येक यात्री के लिए आवश्यक और **100% निःशुल्क**।\n- **6 घंटे का नियम:** कार्ड जारी होने के **6 घंटे के भीतर** बाणगंगा चेकपोस्ट पार करना अनिवार्य है, वरना कार्ड निष्क्रिय हो जाता है।\n- **संग्रह केंद्र:** कटरा बस स्टैंड YRC, YRC काउंटर-2, SVDK कटरा रेलवे स्टेशन, निहारिका कॉम्प्लेक्स, सेरली हेलीपैड, ताराकोट, जम्मू एयरपोर्ट या वैष्णवी धाम जम्मू।\n- भवन तक जाँच के लिए कार्ड साथ/दृश्यमान रखें।",
        sources: [OFFICIAL_SOURCES.portal, OFFICIAL_SOURCES.online],
      },
    },
    {
      keywords: ["register", "registration", "parchi", "slip", "document", "id", "aadhaar", "passport", "पंजीकरण", "दस्तावेज़", "आधार", "पर्ची"],
      en: {
        answer:
          "**Yatra Registration & Required Documents:**\n- Pre-register free at **online.maavaishnodevi.org** or register offline at designated Katra counters.\n- An online slip **alone** is not enough — exchange it physically for an RFID card before trekking.\n- **Accepted Original Photo IDs:** Aadhaar Card, Voter ID, Driving License, PAN Card, or Passport (mandatory with valid visa for foreign nationals).\n- Beware of unauthorized agents — SMVDSB registration is completely free.",
        sources: [OFFICIAL_SOURCES.online, OFFICIAL_SOURCES.portal],
      },
      hi: {
        answer:
          "**यात्रा पंजीकरण एवं आवश्यक दस्तावेज़:**\n- **online.maavaishnodevi.org** पर निःशुल्क ऑनलाइन पंजीकरण करें या कटरा में ऑफ़लाइन काउंटर पर जाएँ।\n- केवल ऑनलाइन स्लिप से यात्रा नहीं की जा सकती — उससे भौतिक RFID कार्ड लेना आवश्यक है।\n- **मान्य मूल फोटो पहचान पत्र:** आधार कार्ड, वोटर ID, ड्राइविंग लाइसेंस, पैन कार्ड या पासपोर्ट (विदेशी नागरिकों के लिए वैध वीज़ा अनिवार्य)।\n- किसी अनधिकृत एजेंट को पैसे न दें — पंजीकरण बिल्कुल निःशुल्क है।",
        sources: [OFFICIAL_SOURCES.online, OFFICIAL_SOURCES.portal],
      },
    },
    {
      keywords: ["stay", "hotel", "room", "accommodation", "niharika", "dormitory", "blanket", "आवास", "कमरा", "निहारिका", "रुकने", "कंबल"],
      en: {
        answer:
          "**SMVDSB Accommodation (Verified Overview):**\n- **Katra:** Niharika Complex / Yatri Niwas (near Bus Stand), Shakti Bhawan, Ashirwad Bhawan, Trikuta Bhawan, Spiritual Growth Centre.\n- **Jammu:** Vaishnavi Dham, Kalika Dham, Saraswati Dham (near Railway Station).\n- **On Track:** Ardhkuwari, Sanjichhat, and Bhawan (rooms + free open dormitory halls on first-come, first-served basis).\n- **Blankets:** Issued free against a refundable security deposit (keep receipt).\n- *Note:* Live room availability and tariffs are not available here — verify at online.maavaishnodevi.org or call `01991-234053`.",
        sources: [OFFICIAL_SOURCES.online],
      },
      hi: {
        answer:
          "**श्राइन बोर्ड आवास व्यवस्था:**\n- **कटरा:** निहारिका कॉम्प्लेक्स/यात्री निवास (बस स्टैंड के पास), शक्ति भवन, आशीर्वाद भवन, त्रिकुटा भवन, स्पिरिचुअल ग्रोथ सेंटर।\n- **जम्मू:** वैष्णवी धाम, कालिका धाम, सरस्वती धाम (रेलवे स्टेशन के पास)।\n- **मार्ग पर:** अर्धकुंवारी, सांझीछत और भवन (कमरे व निःशुल्क डॉर्मिटरी, पहले आओ-पहले पाओ)।\n- **कंबल:** वापसी योग्य सुरक्षा जमा पर निःशुल्क (रसीद संभालकर रखें)।\n- *नोट:* लाइव उपलब्धता व किराए के लिए online.maavaishnodevi.org या `01991-234053` पर जाँचें।",
        sources: [OFFICIAL_SOURCES.online],
      },
    },
    {
      keywords: ["helicopter", "chopper", "battery", "ropeway", "bhairon", "tarakote", "transport", "train", "bus", "pony", "palki", "हेलीकॉप्टर", "बैटरी", "रोपवे", "भैरों", "ताराकोट", "परिवहन"],
      en: {
        answer:
          "**Transportation & Route Options:**\n- **Helicopter:** Sector-I (Katra Serli Helipad ↔ Sanjichhat) & Sector-II (Jammu ↔ Bhawan). Book **only** at online.maavaishnodevi.org.\n- **Battery Car:** Adhkuwari ↔ Bhawan (prioritizes elderly, children & differently-abled).\n- **Ropeway:** Bhawan ↔ Bhairon Temple cable car.\n- **Tarakote Marg:** ~7 km pony-free, gentler pedestrian route toward Adhkuwari.\n- *Note:* Live fares, slot availability, and current weather flight status are not available here — verify at online.maavaishnodevi.org or `1800-180-7212`.",
        sources: [OFFICIAL_SOURCES.online, OFFICIAL_SOURCES.portal],
      },
      hi: {
        answer:
          "**परिवहन और मार्ग विकल्प:**\n- **हेलीकॉप्टर:** सेक्टर-I (कटरा सेरली हेलीपैड ↔ सांझीछत) और सेक्टर-II (जम्मू ↔ भवन)। बुकिंग केवल online.maavaishnodevi.org पर।\n- **बैटरी कार:** अर्धकुंवारी ↔ भवन (बुज़ुर्गों, बच्चों व दिव्यांगों को प्राथमिकता)।\n- **रोपवे:** भवन ↔ भैरों मंदिर केबल कार।\n- **ताराकोट मार्ग:** अर्धकुंवारी की ओर ~7 किमी लंबा, खच्चर-मुक्त पैदल मार्ग।\n- *नोट:* लाइव किराया, स्लॉट व उड़ान स्थिति यहाँ उपलब्ध नहीं है — online.maavaishnodevi.org या `1800-180-7212` से पुष्टि करें।",
        sources: [OFFICIAL_SOURCES.online, OFFICIAL_SOURCES.portal],
      },
    },
    {
      keywords: ["medical", "doctor", "hospital", "icu", "oxygen", "health", "emergency", "narayana", "चिकित्सा", "अस्पताल", "डॉक्टर", "ऑक्सीजन", "स्वास्थ्य", "आपात"],
      en: {
        answer:
          "**Medical Facilities & Emergency Help:**\n- No medical certificate is formally mandatory, though pilgrims with heart, respiratory, or orthopedic conditions should consult a doctor beforehand.\n- **Katra:** Block Hospital & 24-hour SMVDSB charitable dispensary.\n- **On Track:** Medical aid units & oxygen cylinders at Banganga, Adhkuwari, Sanjichhat, and **Bhawan (24-hour ICU)**.\n- **Super-Specialty:** SMVD Narayana Superspeciality Hospital at Kakryal (~12 km from Katra).\n- **24×7 Toll-Free Helpline:** `1800-180-7212`.",
        sources: [OFFICIAL_SOURCES.smvdnsh, OFFICIAL_SOURCES.portal],
      },
      hi: {
        answer:
          "**चिकित्सा सुविधाएँ व आपातकालीन सहायता:**\n- कोई मेडिकल सर्टिफिकेट अनिवार्य नहीं है, पर हृदय, श्वास या हड्डी संबंधी समस्या वाले यात्री पहले डॉक्टर से सलाह लें।\n- **कटरा:** ब्लॉक अस्पताल व 24 घंटे चलने वाली धर्मार्थ डिस्पेंसरी।\n- **मार्ग पर:** बाणगंगा, अर्धकुंवारी, सांझीछत और **भवन (24 घंटे ICU)** में चिकित्सा केंद्र व ऑक्सीजन उपलब्ध।\n- **सुपरस्पेशलिटी:** एसएमवीडी नारायणा अस्पताल, ककरियाल (कटरा से ~12 किमी)।\n- **24×7 टोल-फ्री हेल्पलाइन:** `1800-180-7212`।",
        sources: [OFFICIAL_SOURCES.smvdnsh, OFFICIAL_SOURCES.portal],
      },
    },
    {
      keywords: ["water", "food", "bhojanalaya", "cloakroom", "luggage", "toilet", "rule", "guideline", "phone", "camera", "पानी", "भोजन", "भोजनालय", "क्लॉकरूम", "शौचालय", "नियम"],
      en: {
        answer:
          "**Food, Water, Cloakrooms & Guidelines:**\n- **Bhojanalayas:** Hygienic, no-profit no-loss vegetarian meals at Adhkuwari, Sanjichhat & Bhawan (24×7).\n- **Drinking Water & Refreshments:** Safe RO/drinking water points and controlled-rate Refreshment View Points exist along both tracks. *(Exact GPS coordinates of individual taps/toilets are not verified in our dataset.)*\n- **Cloakrooms:** Free at Shrine Board guest houses & major stops (avoid storing cash/jewelry).\n- **Sanctum Rules:** Travel light; leather items, mobile phones, and cameras face restrictions near the Holy Cave. Stick to official tracks only.",
        sources: [OFFICIAL_SOURCES.portal],
      },
      hi: {
        answer:
          "**भोजन, पानी, क्लॉकरूम एवं नियम:**\n- **भोजनालय:** अर्धकुंवारी, सांझीछत व भवन (24×7) में बिना लाभ-हानि के स्वच्छ शाकाहारी भोजन।\n- **पीने का पानी व जलपान:** दोनों मार्गों पर RO/पेयजल बिंदु और नियंत्रित दर वाले रिफ्रेशमेंट पॉइंट। *(व्यक्तिगत नलों/शौचालयों के सटीक GPS निर्देशांक सत्यापित नहीं हैं।)*\n- **क्लॉकरूम:** श्राइन बोर्ड भवनों व प्रमुख पड़ावों पर निःशुल्क (नकदी/आभूषण न छोड़ें)।\n- **मुख्य नियम:** हल्का सामान रखें; पवित्र गुफा के पास चमड़े की वस्तुएँ, मोबाइल व कैमरे प्रतिबंधित हैं।",
        sources: [OFFICIAL_SOURCES.portal],
      },
    },
    {
      keywords: ["contact", "helpline", "number", "phone", "whatsapp", "email", "support", "संपर्क", "हेल्पलाइन", "नंबर", "व्हाट्सएप"],
      en: {
        answer:
          "**Official SMVDSB Contact Channels:**\n- **24×7 Toll-Free Call Centre:** `1800-180-7212`\n- **General / Reservations:** `01991-234804`, `01991-234053`\n- **WhatsApp Helpline:** `+91-9906019494`\n- **Online Support:** `01991-232887`, `01991-232820`\n- **Emails:** `dm_enquiry@maavaishnodevi.net`, `online@maavaishnodevi.net`, `helpdesk@maavaishnodevi.org`\n- **Official X:** `@OfficialSMVDSB`",
        sources: [OFFICIAL_SOURCES.portal, OFFICIAL_SOURCES.twitter],
      },
      hi: {
        answer:
          "**आधिकारिक श्राइन बोर्ड संपर्क सूत्र:**\n- **24×7 टोल-फ्री हेल्पलाइन:** `1800-180-7212`\n- **सामान्य / आरक्षण पूछताछ:** `01991-234804`, `01991-234053`\n- **व्हाट्सएप हेल्पलाइन:** `+91-9906019494`\n- **ऑनलाइन सहायता:** `01991-232887`, `01991-232820`\n- **ईमेल:** `dm_enquiry@maavaishnodevi.net`, `online@maavaishnodevi.net`, `helpdesk@maavaishnodevi.org`\n- **आधिकारिक X:** `@OfficialSMVDSB`",
        sources: [OFFICIAL_SOURCES.portal, OFFICIAL_SOURCES.twitter],
      },
    },
    {
      keywords: ["weather", "crowd", "live", "today", "open", "closed", "fare", "price", "cost", "fee", "मौसम", "भीड़", "किराया", "खुला", "बंद", "आज"],
      en: {
        answer:
          "I **do not** have verified live data for current weather, crowd counts, darshan queue waiting times, track open/closed status, or live ticket fares.\n\nPlease verify directly from official SMVDSB sources:\n- **Live Announcements:** `@OfficialSMVDSB` on X\n- **Bookings & Tariffs:** `online.maavaishnodevi.org`\n- **24×7 Toll-Free Helpline:** `1800-180-7212`",
        sources: [OFFICIAL_SOURCES.twitter, OFFICIAL_SOURCES.online],
      },
      hi: {
        answer:
          "मेरे पास वर्तमान मौसम, भीड़ की संख्या, दर्शन प्रतीक्षा समय, मार्ग खुलने/बंद होने की ताज़ा स्थिति या लाइव टिकट किराए का सत्यापित डेटा उपलब्ध **नहीं** है।\n\nकृपया सीधे आधिकारिक स्रोतों से जाँचें:\n- **ताज़ा घोषणाएँ:** X पर `@OfficialSMVDSB`\n- **बुकिंग व शुल्क:** `online.maavaishnodevi.org`\n- **24×7 टोल-फ्री हेल्पलाइन:** `1800-180-7212`",
        sources: [OFFICIAL_SOURCES.twitter, OFFICIAL_SOURCES.online],
      },
    },
  ];

  for (const rule of rules) {
    if (rule.keywords.some((kw) => q.includes(kw))) {
      return isHi ? rule.hi : rule.en;
    }
  }

  return isHi
    ? {
        answer:
          "इस प्रश्न का सटीक सत्यापित उत्तर मेरे ऑफ़लाइन श्राइन बोर्ड ज्ञान आधार में नहीं मिला। मैं **यात्रा पंजीकरण, RFID कार्ड (6 घंटे का नियम), आवास, परिवहन (हेलीकॉप्टर/बैटरी कार/रोपवे/ताराकोट), चिकित्सा सुविधाएँ, नियम और आधिकारिक हेल्पलाइन** के बारे में सहायता कर सकता हूँ।\n\nअधिक जानकारी के लिए `maavaishnodevi.org` देखें या `1800-180-7212` पर कॉल करें।",
        sources: [OFFICIAL_SOURCES.portal, OFFICIAL_SOURCES.online],
      }
    : {
        answer:
          "I don't have a verified exact answer to that specific query in the offline official SMVDSB knowledge base. I can help with **Yatra registration, RFID card (6-hour rule), accommodation, transport (helicopter/battery car/ropeway/Tarakote), medical facilities, rules, and official helplines**.\n\nFor unverified or live queries, please visit `maavaishnodevi.org` or call `1800-180-7212`.",
        sources: [OFFICIAL_SOURCES.portal, OFFICIAL_SOURCES.online],
      };
}
