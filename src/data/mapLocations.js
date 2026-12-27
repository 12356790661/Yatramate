/**
 * Verified pilgrimage locations around Katra & Shri Mata Vaishno Devi.
 *
 * Every coordinate below cites its real verification source:
 *  - "OpenStreetMap" => exact node returned from nominatim.openstreetmap.org
 *  - "Wikipedia / GSI / Official Reference" => published coordinate (labelled "approx" where area-level)
 *
 * We intentionally DO NOT fabricate individual drinking-water tap pins,
 * individual toilet block pins, live GPS positions, or live crowd status.
 */

export const MAP_DEFAULT_CENTER = [33.005, 74.941];
export const MAP_DEFAULT_ZOOM = 13;

export const MAP_CATEGORIES = [
  { id: "all", label: "All Locations", labelHi: "सभी स्थान", color: "#0b162c" },
  { id: "shrine", label: "Route & Shrines", labelHi: "मार्ग व मंदिर", color: "#9e472a" },
  { id: "registration", label: "Registration & RFID", labelHi: "पंजीकरण / RFID", color: "#a9731f" },
  { id: "medical", label: "Medical", labelHi: "चिकित्सा", color: "#2f5e4e" },
  { id: "accommodation", label: "Accommodation", labelHi: "आवास", color: "#234070" },
  { id: "transport", label: "Transport", labelHi: "परिवहन", color: "#5b4a78" },
];

export const MAP_LOCATIONS = [
  // ---- Route & Shrines ----
  {
    id: "bhawan",
    name: "Bhawan — Shri Mata Vaishno Devi Holy Cave",
    nameHi: "भवन — श्री माता वैष्णो देवी पवित्र गुफा",
    category: "shrine",
    lat: 33.0299,
    lng: 74.9482,
    distance: "~13 km from Katra (traditional track)",
    altitude: "~5,200 ft",
    precision: "verified",
    coordSource: "Wikipedia / SMVDSB Shrine Location",
    description:
      "The sacred Holy Cave shrine of Shri Mata Vaishno Devi in the Trikuta Hills. Houses a 24-hour medical dispensary with ICU, Bhojanalaya (24×7), free cloakrooms, blanket store, and dormitory/room accommodation.",
    facilities: [
      "24-hour ICU & Medical Dispensary",
      "24×7 Bhojanalaya (no-profit veg meals)",
      "Free Cloakrooms & Blanket Store",
      "SMVDSB Rooms & Free Dormitory Halls",
      "Bhawan–Bhairon Ropeway Lower Terminal",
    ],
    officialNote: "Leather items, mobile phones, and cameras face restrictions near the sanctum sanctorum.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },
  {
    id: "bhairon-temple",
    name: "Bhairon Temple (Bhairavnath)",
    nameHi: "भैरों मंदिर (भैरवनाथ)",
    category: "shrine",
    lat: 33.0249166,
    lng: 74.9447663,
    distance: "~14.5 km via Bhawan",
    altitude: "~6,619 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (Hathimata Route, Reasi)",
    description:
      "Traditionally visited after Bhawan darshan to complete the pilgrimage. Connected to Bhawan via a steep walking track as well as the SMVDSB Bhawan–Bhairon Passenger Ropeway.",
    facilities: [
      "Bhawan–Bhairon Passenger Ropeway",
      "Refreshment & drinking water units (SMVDSB track-wide)",
    ],
    officialNote: "Verify ropeway timings and weather operations at maavaishnodevi.org.",
    sourceUrl: "https://online.maavaishnodevi.org",
  },
  {
    id: "sanjichhat-helipad",
    name: "Sanjichhat Helipad & Stop",
    nameHi: "सांझीछत हेलीपैड व पड़ाव",
    category: "transport",
    lat: 33.0210575,
    lng: 74.938843,
    distance: "~9.5 km from Katra",
    altitude: "~6,200 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (Sanji Chhat Helipad)",
    description:
      "Highest point along the main ascent and arrival/departure helipad for Sector-I Katra–Sanjichhat helicopter flights. Includes SMVDSB medical aid, Bhojanalaya, accommodation, and weather-refund desk.",
    facilities: [
      "Helicopter Terminal (Sector-I)",
      "Medical Aid & Oxygen Unit",
      "Bhojanalaya & Refreshments",
      "Accommodation & Free Dormitory",
      "Weather-Cancellation Refund Counter",
    ],
    officialNote: "Book helicopter seats exclusively on online.maavaishnodevi.org.",
    sourceUrl: "https://online.maavaishnodevi.org",
  },
  {
    id: "ardhkuwari",
    name: "Ardhkuwari (Adhkuwari)",
    nameHi: "अर्धकुंवारी (आदकुंवारी)",
    category: "shrine",
    lat: 33.0243,
    lng: 74.9383,
    distance: "~6 km from Katra",
    altitude: "~4,800 ft",
    precision: "approximate",
    coordSource: "Geological Survey of India / SMVDSB Ref.",
    description:
      "Midway sacred cave temple (Garbhjoon Cave) and major rest junction. Battery car service operates between Adhkuwari and Bhawan, primarily supporting elderly, children, and differently-abled pilgrims.",
    facilities: [
      "Garbhjoon Cave Shrine",
      "Battery Car Boarding (to Bhawan)",
      "Medical Aid & Oxygen Post",
      "Bhojanalaya (no-profit veg meals)",
      "SMVDSB Rooms & Free Dormitory",
    ],
    officialNote: "Approximate landmark coordinate — verify exact battery car boarding point on-site.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },
  {
    id: "himkoti",
    name: "Himkoti Route Junction",
    nameHi: "हिमकोटी मार्ग पड़ाव",
    category: "shrine",
    lat: 33.0176265,
    lng: 74.9320183,
    distance: "~8.5 km from Katra",
    altitude: "~5,120 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (Himkoti Route)",
    description:
      "Scenic viewpoint along the gentler alternate pedestrian/battery-car route toward Bhawan, featuring valley views, gardens, rest spaces, and SMVDSB refreshment facilities.",
    facilities: [
      "Alternate Pedestrian & Battery Car Corridor",
      "Refreshment View Point",
      "Rest Sheds & Seating",
    ],
    officialNote: "Stick strictly to the official paved track during rain or low visibility.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },
  {
    id: "charan-paduka",
    name: "Charan Paduka",
    nameHi: "चरण पादुका",
    category: "shrine",
    lat: 33.0035,
    lng: 74.938,
    distance: "~2.5 km from Katra",
    altitude: "~3,380 ft",
    precision: "approximate",
    coordSource: "Published Route Reference (approx.)",
    description:
      "Important sacred stop along the traditional climbing track above Banganga, marking the footprints associated with Goddess Vaishno Devi.",
    facilities: [
      "Traditional Track Temple Stop",
      "Drinking water & rest facilities nearby (official track)",
    ],
    officialNote: "Approximate coordinate — follow physical trail signage on the traditional track.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },
  {
    id: "banganga",
    name: "Banganga Checkpoint (Darshani Deodi)",
    nameHi: "बाणगंगा चेकपोस्ट (दर्शनी ड्योढ़ी)",
    category: "registration",
    lat: 32.9972,
    lng: 74.9367,
    distance: "~1 km from Katra",
    altitude: "~2,800 ft",
    precision: "approximate",
    coordSource: "Official Record Reference (approx.)",
    description:
      "First mandatory RFID scanning checkpoint at the start of the traditional trek. Every pilgrim must cross here within 6 hours of RFID card issuance in Katra. Houses a medical aid unit.",
    facilities: [
      "Mandatory RFID Checkpoint (6-Hour Rule)",
      "Medical Aid & Oxygen Post",
      "Traditional Track Entry Gate",
    ],
    officialNote: "No entry beyond this checkpoint without a valid, active RFID Yatra Access Card.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },

  // ---- Katra Town: Registration, Accommodation, Transport & Medical ----
  {
    id: "katra-bus-stand",
    name: "Katra Bus Stand & Yatra Registration Counter (YRC)",
    nameHi: "कटरा बस स्टैंड एवं यात्रा पंजीकरण काउंटर (YRC)",
    category: "registration",
    lat: 32.9928554,
    lng: 74.9305529,
    distance: "0 km (Base Camp)",
    altitude: "~2,500 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (Katra Bus Stand, Banganga Rd)",
    description:
      "Primary town transit hub and main free offline Yatra Registration / RFID card issuance counter. Online-registered pilgrims can also collect their RFID cards here before walking to Banganga.",
    facilities: [
      "Free Spot Registration & RFID Issuance",
      "Online Slip → RFID Card Exchange",
      "Bus & Shared Taxi Hub",
      "Nearby Shakti & Ashirwad Bhawan Stays",
    ],
    officialNote: "Register only when ready to trek — the 6-hour Banganga timer begins upon issuance.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },
  {
    id: "niharika-complex",
    name: "Niharika Complex (SMVDSB Hub & Yatri Niwas)",
    nameHi: "निहारिका कॉम्प्लेक्स (श्राइन बोर्ड केंद्र व यात्री निवास)",
    category: "accommodation",
    lat: 32.991,
    lng: 74.9305,
    distance: "Central Katra (near Bus Stand)",
    altitude: "~2,500 ft",
    precision: "approximate",
    coordSource: "Published Location Reference (near Bus Stand)",
    description:
      "Central Shrine Board administrative, enquiry, and accommodation complex near Katra Bus Stand. Offers pilgrim rooms, reservation/enquiry counters, and RFID registration facilities.",
    facilities: [
      "SMVDSB Enquiry & Reservation Office",
      "Niharika Yatri Niwas Accommodation",
      "RFID Registration & Card Collection",
      "Free Cloakroom for Guests",
    ],
    officialNote: "General Enquiries: 01991-234053. Approximate complex pin near Bus Stand.",
    sourceUrl: "https://online.maavaishnodevi.org",
  },
  {
    id: "svdk-station",
    name: "SVDK Katra Railway Station",
    nameHi: "श्री माता वैष्णो देवी कटरा रेलवे स्टेशन (SVDK)",
    category: "transport",
    lat: 32.9830209,
    lng: 74.9351616,
    distance: "Katra Rail Terminus",
    altitude: "~2,500 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (train_station, SVDK)",
    description:
      "Main railway terminus serving Katra pilgrims from across India. Houses an official SMVDSB Yatra registration & RFID card collection counter right inside the station premises.",
    facilities: [
      "Major Rail Terminus (SVDK)",
      "On-Site SMVDSB RFID Registration Counter",
      "Local Autos & Taxis to Town / Banganga",
    ],
    officialNote: "Keep original photo ID handy when collecting your free RFID card at the station counter.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },
  {
    id: "serli-helipad",
    name: "Katra Helipad (Serli)",
    nameHi: "कटरा हेलीपैड (सेरली)",
    category: "transport",
    lat: 32.9901458,
    lng: 74.9478092,
    distance: "Katra–Udhampur Road",
    altitude: "~2,550 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (Katra Helipad)",
    description:
      "Primary departure terminal in Katra for Sector-I helicopter flights operating to Sanjichhat. Features an official SMVDSB registration counter and weather-refund desk.",
    facilities: [
      "Helicopter Departure (Katra → Sanjichhat)",
      "RFID Registration Counter",
      "Weather-Suspension Refund Counter",
    ],
    officialNote: "Do not buy helicopter tickets from agents — book only at online.maavaishnodevi.org.",
    sourceUrl: "https://online.maavaishnodevi.org",
  },
  {
    id: "katra-hospital",
    name: "Government Sub-District Hospital, Katra",
    nameHi: "सरकारी उप-जिला अस्पताल, कटरा",
    category: "medical",
    lat: 32.991816,
    lng: 74.936604,
    distance: "Katra–Udhampur Road",
    altitude: "~2,500 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (hospital, Katra)",
    description:
      "Primary public hospital in Katra town supporting pilgrims and residents with emergency and general medical services before or after the trek.",
    facilities: [
      "Emergency & General Medical Care",
      "Accessible from Katra Town & Bus Stand",
    ],
    officialNote: "For shrine emergencies, dial SMVDSB 24×7 Toll-Free: 1800-180-7212.",
    sourceUrl: "https://www.maavaishnodevi.org",
  },
  {
    id: "smvdnsh",
    name: "SMVD Narayana Superspeciality Hospital",
    nameHi: "एसएमवीडी नारायणा सुपरस्पेशलिटी अस्पताल, ककरियाल",
    category: "medical",
    lat: 32.9461679,
    lng: 74.946964,
    distance: "~12 km south of Katra (Kakryal)",
    altitude: "~1,700 ft",
    precision: "verified",
    coordSource: "OpenStreetMap (hospital, Reasi)",
    description:
      "Tertiary-care NABH-accredited superspeciality hospital established under the aegis of SMVDSB at Kakryal, providing advanced cardiac, trauma, and critical care for the region.",
    facilities: [
      "24×7 Tertiary & Emergency Care",
      "Cardiac & Critical Care Units",
      "SMVDSB-Affiliated Superspeciality Hospital",
    ],
    officialNote: "Advanced hospital facility outside main Katra town (~12 km drive).",
    sourceUrl: "https://www.smvdnsh.in",
  },
];

/**
 * Schematic polyline connecting verified/official route landmarks in trekking order.
 * Clearly disclosed in UI as an approximate corridor, NOT a turn-by-turn GPS track.
 */
export const APPROXIMATE_ROUTE_LINE = [
  [32.9928554, 74.9305529], // Katra Bus Stand
  [32.9972, 74.9367],       // Banganga
  [33.0035, 74.938],        // Charan Paduka
  [33.0176265, 74.9320183], // Himkoti (corridor reference)
  [33.0243, 74.9383],       // Ardhkuwari
  [33.0210575, 74.938843],  // Sanjichhat
  [33.0299, 74.9482],       // Bhawan
  [33.0249166, 74.9447663], // Bhairon Temple
];

export const UNVERIFIED_FACILITIES_NOTE = {
  title: "Drinking Water, Toilets & Bhojanalayas — Data Transparency",
  titleHi: "पेयजल, शौचालय और भोजनालय — डेटा पारदर्शिता",
  body: "Official SMVDSB documentation confirms that RO/safe drinking water points, public toilets, rest sheds (Vishram Sthals), and controlled-rate Refreshment View Points are installed at regular intervals along both the traditional track and Tarakote Marg. Hygienic Bhojanalayas operate at Adhkuwari, Sanjichhat, and Bhawan (24×7). Because exact GPS coordinates for individual taps and toilet blocks are not publicly verified, YatraMate does not fabricate separate pins for them.",
};
