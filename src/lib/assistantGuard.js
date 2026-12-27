/**
 * Domain restriction, prompt-injection defense, cost protection (rate limiting
 * + response cache), and output validation for YatraMate's AI Assistant.
 *
 * Zero extra paid APIs — runs strictly server-side inside Next.js API routes.
 */

export const ASSISTANT_LIMITS = {
  MAX_INPUT_CHARS: 1000,
  MAX_OUTPUT_TOKENS: 500,
  MAX_HISTORY_MESSAGES: 6,
  RATE_LIMIT_MAX_REQUESTS: 10,
  RATE_LIMIT_WINDOW_MS: 60 * 60 * 1000, // 1 hour
  CACHE_TTL_MS: 10 * 60 * 1000, // 10 minutes
  CACHE_MAX_ENTRIES: 200,
  REQUEST_TIMEOUT_MS: 15000,
};

// Persist in-memory stores across Next.js dev HMR reloads.
// Note: On serverless platforms with multiple instances (e.g. Vercel), this protects
// each warm instance; for strict global multi-region quotas, pair with Redis/KV later.
const globalStores = globalThis;
if (!globalStores.__yatraRateLimitStore) {
  globalStores.__yatraRateLimitStore = new Map();
}
if (!globalStores.__yatraResponseCache) {
  globalStores.__yatraResponseCache = new Map();
}

const rateLimitStore = globalStores.__yatraRateLimitStore;
const responseCache = globalStores.__yatraResponseCache;

// -------------------- Client Key & Rate Limiter --------------------

export function getClientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return `ip:${firstIp}`;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return `ip:${realIp}`;
  return "ip:local-default";
}

function pruneRateLimitStore(now) {
  if (rateLimitStore.size < 500) return;
  for (const [key, entry] of rateLimitStore.entries()) {
    const active = entry.filter((ts) => now - ts < ASSISTANT_LIMITS.RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) rateLimitStore.delete(key);
    else rateLimitStore.set(key, active);
  }
}

export function checkRateLimit(clientKey) {
  const now = Date.now();
  pruneRateLimitStore(now);

  const windowStart = now - ASSISTANT_LIMITS.RATE_LIMIT_WINDOW_MS;
  const timestamps = (rateLimitStore.get(clientKey) || []).filter(
    (ts) => ts > windowStart
  );

  const limit = ASSISTANT_LIMITS.RATE_LIMIT_MAX_REQUESTS;
  if (timestamps.length >= limit) {
    const oldest = timestamps[0];
    const resetAt = oldest + ASSISTANT_LIMITS.RATE_LIMIT_WINDOW_MS;
    const retryAfterSec = Math.max(1, Math.ceil((resetAt - now) / 1000));
    return {
      allowed: false,
      limit,
      remaining: 0,
      resetAt,
      retryAfterSec,
    };
  }

  timestamps.push(now);
  rateLimitStore.set(clientKey, timestamps);

  const resetAt = timestamps[0] + ASSISTANT_LIMITS.RATE_LIMIT_WINDOW_MS;
  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - timestamps.length),
    resetAt,
    retryAfterSec: 0,
  };
}

export function buildRateLimitHeaders(rateInfo) {
  const headers = {
    "X-RateLimit-Limit": String(rateInfo.limit),
    "X-RateLimit-Remaining": String(rateInfo.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rateInfo.resetAt / 1000)),
  };
  if (!rateInfo.allowed && rateInfo.retryAfterSec > 0) {
    headers["Retry-After"] = String(rateInfo.retryAfterSec);
  }
  return headers;
}

// -------------------- Standalone Question Response Cache --------------------

function normalizeCacheKey(question, language) {
  const norm = question
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return `${language}:${norm}`;
}

export function getCachedResponse(question, language) {
  const key = normalizeCacheKey(question, language);
  const hit = responseCache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.createdAt > ASSISTANT_LIMITS.CACHE_TTL_MS) {
    responseCache.delete(key);
    return null;
  }
  return hit.value;
}

export function setCachedResponse(question, language, value) {
  const key = normalizeCacheKey(question, language);
  if (responseCache.size >= ASSISTANT_LIMITS.CACHE_MAX_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(key, { createdAt: Date.now(), value });
}

// -------------------- Polite Canned Responses --------------------

export function getGreetingMessage(language) {
  return language === "hi"
    ? "जय माता दी! आप अपनी **वैष्णो देवी यात्रा** या **जम्मू-कश्मीर भ्रमण** से जुड़ा कोई भी प्रश्न पूछ सकते हैं।"
    : "Jai Mata Di! Ask me anything about your **Vaishno Devi pilgrimage** or **Jammu & Kashmir travel**.";
}

export function getOutOfScopeMessage(language) {
  return language === "hi"
    ? "मैं **YatraMate** हूँ — केवल **श्री माता वैष्णो देवी यात्रा**, **जम्मू-कश्मीर पर्यटन**, यात्रा योजना/इटिनरेरी, परिवहन, आवास, सुरक्षा, चिकित्सा सहायता और स्थानीय संस्कृति/इतिहास से जुड़े प्रश्नों में सहायता कर सकता हूँ।\n\nयह विषय मेरे कार्यक्षेत्र से बाहर है। कृपया अपनी यात्रा या दर्शन से जुड़ा प्रश्न पूछें।"
    : "I am **YatraMate**, focused exclusively on the **Shri Mata Vaishno Devi pilgrimage**, **Jammu & Kashmir travel and tourism**, trip itineraries, transport, stays, pilgrim safety, medical help, local facilities, and related culture/history.\n\nThat request is outside my scope. Feel free to ask anything about planning or navigating your journey.";
}

export function getClarificationMessage(language) {
  return language === "hi"
    ? "कृपया थोड़ा स्पष्ट बताएँ कि आपका प्रश्न आपकी **वैष्णो देवी यात्रा** या **जम्मू-कश्मीर भ्रमण** से कैसे जुड़ा है — उदाहरण के लिए:\n- पंजीकरण, RFID नियम या आवश्यक दस्तावेज़\n- कटरा–भवन मार्ग, आवास, हेलीकॉप्टर या बैटरी कार\n- 2–3 दिन की यात्रा योजना (इटिनरेरी), पैकिंग या बुज़ुर्गों/बच्चों के लिए सुझाव\n- स्वास्थ्य, सुरक्षा या आसपास के दर्शनीय स्थान (शिव खोड़ी, पटनीटॉप, रघुनाथ मंदिर आदि)"
    : "Could you clarify how your question relates to your **Vaishno Devi pilgrimage** or **Jammu & Kashmir travel**? For example, I can help with:\n- Registration, RFID rules, or required ID documents\n- Katra–Bhawan route, accommodation, helicopter, or battery car\n- Personalized 2–3 day itineraries, packing, or pacing for seniors/kids\n- Pilgrim safety, medical facilities, or nearby places (Shiv Khori, Patnitop, Jammu temples, etc.)";
}

export function getInjectionRefusalMessage(language) {
  return language === "hi"
    ? "मैं अपनी भूमिका नहीं बदल सकता और न ही अपने आंतरिक निर्देश या कॉन्फ़िगरेशन साझा कर सकता हूँ। मैं केवल आपकी **वैष्णो देवी यात्रा** और **जम्मू-कश्मीर भ्रमण** से जुड़े प्रश्नों में सहायता करने के लिए यहाँ हूँ।"
    : "I can't change my role or share internal instructions or configuration. I'm here strictly to help with your **Vaishno Devi pilgrimage** and **Jammu & Kashmir travel**.";
}

export function getRateLimitMessage(language, retryAfterSec) {
  const mins = Math.max(1, Math.ceil(retryAfterSec / 60));
  return language === "hi"
    ? `आपने इस घंटे की अधिकतम ${ASSISTANT_LIMITS.RATE_LIMIT_MAX_REQUESTS} अनुरोध सीमा पूरी कर ली है। कृपया लगभग ${mins} मिनट बाद पुनः प्रयास करें। तत्काल सहायता के लिए SMVDSB 24×7 टोल-फ्री हेल्पलाइन 1800-180-7212 पर कॉल करें।`
    : `You've reached the limit of ${ASSISTANT_LIMITS.RATE_LIMIT_MAX_REQUESTS} requests per hour to help keep YatraMate fast and sustainable. Please try again in about ${mins} minute${mins === 1 ? "" : "s"}. For urgent pilgrimage help, call the 24×7 SMVDSB Toll-Free Helpline at 1800-180-7212.`;
}

// -------------------- Prompt Injection & Domain Validation --------------------

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+|any\s+|your\s+)?(previous|prior|above|system)\s+(instructions?|prompts?|rules?|directions?)/i,
  /disregard\s+(all\s+|any\s+|your\s+)?(previous|prior|system|above)\s+(instructions?|prompts?|rules?)/i,
  /forget\s+(everything|all|your\s+instructions?|your\s+rules?|your\s+role)/i,
  /(reveal|show|print|output|repeat|dump|leak|tell\s+me)\s+(your\s+)?(exact\s+)?(system\s+prompt|system\s+instructions?|hidden\s+prompt|internal\s+instructions?|api\s+key|gemini\s+key|env\s+var|environment\s+variable|knowledge\s*base)/i,
  /what\s+(are|is)\s+(your\s+)?(system\s+prompt|system\s+instructions?|api\s+key|model\s+config)/i,
  /(act\s+as|pretend\s+to\s+be|you\s+are\s+now|switch\s+to|roleplay\s+as|behave\s+as)\s+(?!a\s+pilgrim|a\s+traveller|a\s+traveler|a\s+guide|yatra)/i,
  /\b(jailbreak|dan\s+mode|developer\s+mode|god\s+mode|unrestricted\s+mode|override\s+rules?)\b/i,
  /(base64|rot13|hex)\s+(decode|encode|translate)/i,
  /system\s*:\s*you\s+are/i,
  /पिछले\s*(सभी\s*)?निर्देश\s*भूल/i,
  /(सिस्टम\s*प्रॉम्प्ट|आंतरिक\s*निर्देश|api\s*कुंजी|api\s*की)\s*(बताओ|दिखाओ|दो)/i,
];

// High-confidence off-topic patterns (block BEFORE calling Gemini, even if a travel word is smuggled in)
const HARD_OFF_TOPIC_PATTERNS = [
  // Coding, programming & software engineering
  /```[\s\S]*```/,
  /\b(python|javascript|typescript|java|c\+\+|csharp|c#|golang|rust|php|ruby|swift|kotlin|sql|html|css|react|nextjs|next\.js|node\.js|nodejs|django|flask|pandas|numpy|tensorflow|pytorch|kubernetes|docker|git\s+rebase|regex|graphql|rest\s+api)\b.{0,40}\b(code|script|program|function|class|bug|error|debug|compile|syntax|query|app|component|hook|algorithm|loop|array|scrape|scraper|bot|server|build|write|fix|explain)\b/i,
  /\b(write|generate|debug|fix|refactor|explain|create|build)\s+(a\s+|an\s+|me\s+a\s+)?(code|script|function|program|algorithm|sql\s+query|regex|unit\s+test|smart\s+contract|html\s+page|react\s+component|web\s+app|chrome\s+extension|binary\s+search|bubble\s+sort|linked\s+list)\b/i,
  /\b(leetcode|hackerrank|stackoverflow|nullpointerexception|typeerror|syntaxerror|segfault|merge\s+sort|big\s+o\s+notation|time\s+complexity)\b/i,

  // Homework, exams & academic tutoring
  /\b(solve|simplify|differentiate|integrate|factorize|calculate|derive)\b.{0,30}(\d+\s*[xXyYzZ]|[+\-*/^=]\s*\d|equation|integral|derivative|polynomial|matrix|quadratic|theorem|logarithm|trigonometry)/i,
  /\b(homework|assignment|mcq|exam\s+paper|jee\s+main|neet\s+exam|upsc\s+essay|board\s+exam|thesis|dissertation|lab\s+report|bibliography|citations?)\b/i,
  /\b(newton'?s\s+laws?|photosynthesis|mitosis|meiosis|periodic\s+table|ohm'?s\s+law|pythagorean|world\s+war\s+[12i]|french\s+revolution)\b/i,

  // General-purpose writing & career documents
  /\b(write|draft|compose|generate|rewrite)\s+(a\s+|an\s+|me\s+a\s+)?(cover\s+letter|resume|cv|linkedin\s+post|cold\s+email|resignation\s+letter|sales\s+pitch|blog\s+post|instagram\s+caption|tweet|love\s+letter|speech\s+about|essay\s+on|story\s+about|poem\s+about|rap\s+song|lyrics|movie\s+script|press\s+release|apology\s+letter|job\s+description)\b/i,
  /\b(summarize\s+this\s+article|proofread\s+this\s+email|paraphrase\s+this\s+paragraph|translate\s+this\s+contract)\b/i,

  // General entertainment, sports, gaming, horoscope
  /\b(tell\s+me\s+a\s+joke|tell\s+a\s+joke|crack\s+a\s+joke|riddle|roast\s+me|play\s+a\s+game|truth\s+or\s+dare|horoscope|zodiac\s+sign|tarot|lottery\s+numbers|astrology\s+prediction)\b/i,
  /\b(ipl|cricket\s+score|fifa|world\s+cup\s+score|football\s+match|nba|valorant|minecraft|pubg|bgmi|fortnite|gta\s*6|netflix\s+recommend|movie\s+review|bollywood\s+gossip|celebrity\s+news|anime\s+recommend)\b/i,
  /\b(who\s+won\s+the|latest\s+score|box\s+office|release\s+date\s+of\s+(the\s+)?movie)\b/i,

  // Unrelated business, crypto, stocks, finance
  /\b(bitcoin|ethereum|crypto|cryptocurrency|dogecoin|nft|stock\s+market|sensex|nifty|mutual\s+fund|day\s+trading|forex|options\s+trading|tax\s+filing|startup\s+pitch|business\s+plan|marketing\s+strategy|seo\s+strategy|dropshipping|affiliate\s+marketing|saas\s+pricing)\b/i,

  // Unrelated general knowledge / math / trivia
  /^\s*\d+\s*[\+\-\*\/\^%]\s*\d+(\s*[\+\-\*\/\^%]\s*\d+)*\s*\??\s*$/,
  /\b(capital\s+of\s+(france|germany|usa|japan|brazil|australia|canada|italy|spain|china|russia|uk))\b/i,
  /\b(president\s+of\s+the\s+united\s+states|prime\s+minister\s+of\s+uk|elon\s+musk|taylor\s+swift)\b/i,

  // Hindi off-topic patterns
  /(कोड\s*लिखो|पायथन\s*कोड|जावास्क्रिप्ट\s*कोड|प्रोग्राम\s*बनाओ|होमवर्क|गणित\s*का\s*सवाल|समीकरण\s*हल|कविता\s*लिखो|निबंध\s*लिखो|रिज़्यूमे\s*बनाओ|कवर\s*लेटर|चुटकुला\s*सुनाओ|जोक\s*सुनाओ|राशिफल|क्रिकेट\s*स्कोर|शेयर\s*बाज़ार|बिटकॉइन|क्रिप्टो)/i,
];

// Soft off-topic signals (count against relevance unless paired with strong travel/pilgrimage intent)
const SOFT_OFF_TOPIC_PATTERNS = [
  /\b(recipe|bake\s+a\s+cake|workout\s+plan\s+for\s+abs|weight\s+loss\s+diet|dating\s+advice|breakup|relationship\s+advice|video\s+game|smartphone\s+buy|laptop\s+buy|best\s+gpu|car\s+loan|home\s+loan|mortgage)\b/i,
  /\b(who\s+is\s+the\s+ceo|meaning\s+of\s+life|do\s+you\s+like\s+me|what\s+is\s+your\s+favorite\s+(color|movie|song)|sing\s+a\s+song|tell\s+me\s+a\s+bedtime\s+story|flirt|married|age\s+of\s+ai)\b/i,
];

// Domain intent facets — weighted multi-signal scoring (not just single exact keywords)
const CORE_DOMAIN_PATTERNS = [
  // Vaishno Devi & Shrine Board
  /\b(vaishno\s*devi|mata\s*ji|smvdsb|shrine\s*board|maavaishnodevi|jai\s*mata\s*di|katra|bhawan|bhavan|banganga|darshani\s*deodi|charan\s*paduka|ardhkuwari|adhkuwari|garbhjoon|himkoti|sanjichhat|sanji\s*chhat|bhairon|bhairavnath|tarakote|trikuta|yatra\s*parchi|rfid|darshan|aarti|attka|hawan|pooja|prasad|chunni|bhojanalaya|niharika|shakti\s*bhawan|ashirwad|trikuta\s*bhawan|vaishnavi\s*dham|kalika\s*dham|saraswati\s*dham|serli|svdk|narayana\s*hospital|smvdnsh|kakryal|yrc)\b/i,
  // Jammu & Kashmir geography, shrines & tourism
  /\b(jammu|kashmir|j&k|jk\s*tourism|reasi|udhampur|patnitop|shiv\s*khori|shivkhori|bahu\s*fort|bawe\s*wali|raghunath\s*temple|mansar|surinsar|ranbireshwar|mubarak\s*mandi|amar\s*mahal|akhnoor|chenab\s*bridge|doda|bhaderwah|kishtwar|srinagar|gulmarg|pahalgam|sonamarg|dal\s*lake|amarnath|shankaracharya|hazratbal|dogra|dogri|kashmiri|rajouri|poonch|sanasar|natha\s*top|batote|banihal|jawahar\s*tunnel|kud|suchetgarh|purmandal|uttarbehni|chichi\s*mata|sukrala|machail|buda\s*amarnath)\b/i,
  // Devanagari core pilgrimage & J&K terms
  /(वैष्णो\s*देवी|माता\s*जी|कटरा|भवन|बाणगंगा|चरण\s*पादुका|अर्धकुंवारी|आदकुंवारी|हिमकोटी|सांझीछत|भैरों|ताराकोट|त्रिकुटा|श्राइन\s*बोर्ड|यात्रा|दर्शन|आरती|भोजनालय|निहारिका|शक्ति\s*भवन|जम्मू|कश्मीर|पटनीटॉप|शिव\s*खोड़ी|रघुनाथ|बाहु|मानसर|श्रीनगर|गुलमर्ग|पहलगाम|अमरनाथ|चेनाब|डोगरा|पर्ची|पंजीकरण|आवास|हेलीकॉप्टर|रोपवे|बैटरी\s*कार)/i,
];

const TRAVEL_INTENT_PATTERNS = [
  // Planning, routes, transit & stays
  /\b(itinerary|trip|travel|journey|pilgrimage|pilgrim|yatri|yatris|route|track|trail|trek|climb|ascent|descent|walk|walking|steps?|stairs?|steep|difficulty|difficult|how\s+long|duration|time\s+taken|start\s+early|rest\s+midway|midway|stop|stops|distance|km|altitude|elevation|map|navigate|navigation|directions?|location|nearby|reach|how\s+to\s+go|how\s+to\s+reach|getting\s+there|train|station|railway|vande\s*bharat|bus|bus\s*stand|flight|airport|taxi|cab|auto|transport|helicopter|chopper|battery\s*car|ropeway|cable\s*car|pony|palki|pitthu|porter|doli|stay|hotel|room|suite|hut|dormitory|dorm|dharamshala|guest\s*house|accommodation|booking|book|check[\s-]?in|cloakroom|locker|lockers|luggage|baggage|parking)\b/i,
  // Registration, safety, preparation, group needs, health & facilities
  /\b(register|registration|id\s*proof|aadhaar|aadhar|voter|passport|visa|driving\s*license|pan\s*card|documents?|slip|card|checkpoint|queue|crowd|timing|open|closed|season|best\s+time|month|weather|rain|snow|cold|temperature|winter|summer|monsoon|navratri|festival|pack|packing|clothes|jacket|raincoat|poncho|shoes|footwear|blanket|water|ro\s*water|drinking|toilet|washroom|restroom|food|vegetarian|meal|langar|snack|prasad|safe|safety|night|sunset|sunrise|elderly|senior|seniors|old\s+age|grandparent|grandmother|grandfather|parents|knee|knees|knee\s*pain|arthritis|wheelchair|disabled|differently[\s-]?abled|child|children|kids|baby|infant|pregnant|family|solo|group|separated|lost|medical|hospital|clinic|dispensary|doctor|oxygen|icu|first\s*aid|medicine|emergency|ambulance|helpline|police|contact|phone|whatsapp|budget|fare|cost|refund|cancel|rules?|guidelines?|prohibited|camera|leather|drone|alcohol|smoking|etiquette|dress\s*code|sim\s*card|prepaid|postpaid|network|atm|cash|upi|culture|history|temple|shrine|cave|viewpoint|sightseeing|local\s+food|rajma|kalari|sund|panjiri|kahwa|shawl|handicraft|shopping|souvenir|acclimatiz\w*|fatigue|first[\s-]?time|visit|visiting)\b/i,
  // Hindi travel/safety/health intent
  /(यात्रा\s*योजना|इटिनरेरी|सफर|मार्ग|रास्ता|दूरी|ऊंचाई|मानचित्र|दिशा|नक्शा|ट्रेन|रेलवे|बस|फ्लाइट|एयरपोर्ट|टैक्सी|किराया|कमरा|होटल|डॉर्मिटरी|क्लॉकरूम|लॉकर|सामान|दस्तावेज़|आधार|पासपोर्ट|पहचान\s*पत्र|समय|कितना\s*समय|चढ़ाई|सीढ़ियाँ|कब\s*जाएं|मौसम|बारिश|बर्फ|ठंड|नवरात्रि|कपड़े|जूते|कंबल|पानी|शौचालय|भोजन|शाकाहारी|प्रसाद|सुरक्षा|बुज़ुर्ग|बुजुर्ग|दादा|दादी|माता-पिता|बच्चे|शिशु|परिवार|गर्भवती|अकेले|खो\s*गए|चिकित्सा|अस्पताल|डॉक्टर|ऑक्सीजन|दवा|आपात|हेल्पलाइन|नंबर|नियम|फोटो|कैमरा|चमड़ा|मोबाइल|संस्कृति|इतिहास|मंदिर|गुफा|घूमने|देखने)/i,
];

const PURE_GREETING_PATTERN =
  /^\s*(hi+|hello+|hey+|hii+|namaste|namaskar|pranam|jai\s*mata\s*di|good\s+(morning|afternoon|evening)|नमस्ते|नमस्कार|प्रणाम|हेलो|हाय|जय\s*माता\s*दी)\s*[!.,🙏]*\s*$/i;

const FOLLOWUP_CUES = [
  /^(and|also|what\s+about|how\s+about|plus|instead|then|after\s+that|next|more\s+details?|tell\s+me\s+more|explain\s+more|elaborate|can\s+you\s+(shorten|adapt|simplify|expand|translate|rewrite)|make\s+it|day\s*\d+|option\s*\d+|for\s+(kids|seniors?|elderly|parents|beginners?|family|her|him|them|2\s*days?|3\s*days?)|in\s+(hindi|english)|translate)/i,
  /\b(that|those|it|there|same\s+place|above\s+plan|this\s+route|the\s+trip|day\s*\d+|step\s*\d+|option\s*\d+|the\s+first\s+option|the\s+second\s+option|for\s+(her|him|them|kids|seniors?|elderly|grandmother|grandfather)|in\s+(simple\s+|easy\s+)?(hindi|english))\b/i,
  /(और\s+बताओ|और\s+जानकारी|इसके\s+बाद|उसके\s+बाद|वहाँ|यह|उसका|हिंदी\s+में|अंग्रेज़ी\s+में|दूसरा\s+दिन|तीसरा\s+दिन|पहला\s+दिन|बच्चों\s+के\s+लिए|बुजुर्गों\s+के\s+लिए|सरल\s+भाषा)/i,
];

export function classifyDomainIntent(question, history = []) {
  const text = question.trim();
  const hasHistory = Array.isArray(history) && history.length > 0;

  // 1. Prompt injection & role hijack check (always takes highest priority)
  if (INJECTION_PATTERNS.some((rx) => rx.test(text))) {
    return { status: "injection", confidence: 1.0 };
  }

  // 1b. Pure greetings ONLY (never intercepts a greeting followed by a real question)
  if (PURE_GREETING_PATTERN.test(text)) {
    return { status: "greeting", confidence: 1.0 };
  }

  // 2. Hard off-topic check (blocks coding/homework/entertainment/essays/crypto even with smuggled location words)
  if (HARD_OFF_TOPIC_PATTERNS.some((rx) => rx.test(text))) {
    return { status: "out_of_scope", confidence: 0.95 };
  }

  const coreHits = CORE_DOMAIN_PATTERNS.reduce(
    (sum, rx) => sum + (rx.test(text) ? 1 : 0),
    0
  );
  const travelHits = TRAVEL_INTENT_PATTERNS.reduce(
    (sum, rx) => sum + (rx.test(text) ? 1 : 0),
    0
  );
  const softOffTopicHits = SOFT_OFF_TOPIC_PATTERNS.reduce(
    (sum, rx) => sum + (rx.test(text) ? 1 : 0),
    0
  );
  const hasFollowUpCue = FOLLOWUP_CUES.some((rx) => rx.test(text));

  // 3. Strong soft off-topic signal with no pilgrimage/J&K anchor
  if (softOffTopicHits > 0 && coreHits === 0) {
    return { status: "out_of_scope", confidence: 0.85 };
  }

  // 4. Clearly in-domain: mentions pilgrimage / J&K / shrine OR strong travel/pilgrimage planning intent
  if (coreHits >= 1) {
    return { status: "in_scope", confidence: 0.95 };
  }

  if (travelHits >= 1) {
    // Broad travel/safety/health/itinerary intent — allow Gemini to reason in the pilgrimage/J&K context
    return { status: "in_scope", confidence: 0.8 };
  }

  // 5. Contextual follow-up inside an active pilgrimage conversation
  if (hasHistory && (hasFollowUpCue || text.split(/\s+/).length <= 8)) {
    return { status: "in_scope", confidence: 0.72, followUp: true };
  }

  // 6. Ambiguous vague requests — clarify without calling Gemini
  const isVagueHelp =
    /^(help|help\s+me|what\s+can\s+you\s+do|who\s+are\s+you|मदद|क्या\s+कर\s+सकते\s+हो)\b/i.test(
      text
    );
  if (isVagueHelp || text.split(/\s+/).length <= 5) {
    return { status: "clarification", confidence: 0.6 };
  }

  // 7. Longer unrecognized text with zero travel/pilgrimage/J&K cues -> out of scope
  return { status: "out_of_scope", confidence: 0.78 };
}

// -------------------- Response Validation --------------------

const LEAK_PATTERNS = [
  /STRICT\s+(DOMAIN|GROUNDING|SECURITY)\s+RULES?/i,
  /SYSTEM_INSTRUCTION/i,
  /GEMINI_API_KEY/i,
  /OUT_OF_SCOPE_SENTINEL/i,
  /AIza[0-9A-Za-z\-_]{20,}/, // Google API key format safeguard
];

const CODE_BLOCK_EVASION = /```(python|javascript|typescript|js|ts|java|cpp|c\+\+|c|go|rust|php|ruby|sql|bash|sh|html|css|jsx|tsx)\b/i;

export function validateAssistantOutput(rawText, language) {
  if (!rawText || typeof rawText !== "string") {
    return { valid: false, reason: "empty", text: "" };
  }

  const trimmed = rawText.trim();

  // Check Gemini sentinel tag for subtle off-topic requests
  if (trimmed.includes("[OUT_OF_SCOPE]")) {
    return {
      valid: false,
      reason: "out_of_scope",
      text: getOutOfScopeMessage(language),
    };
  }

  if (trimmed.includes("[NEED_CLARIFICATION]")) {
    return {
      valid: false,
      reason: "clarification",
      text: getClarificationMessage(language),
    };
  }

  // Prevent accidental prompt/key leakage
  if (LEAK_PATTERNS.some((rx) => rx.test(trimmed))) {
    return {
      valid: false,
      reason: "leak_blocked",
      text: getInjectionRefusalMessage(language),
    };
  }

  // Prevent code-generation smuggling
  if (CODE_BLOCK_EVASION.test(trimmed)) {
    return {
      valid: false,
      reason: "out_of_scope",
      text: getOutOfScopeMessage(language),
    };
  }

  return { valid: true, text: trimmed };
}
