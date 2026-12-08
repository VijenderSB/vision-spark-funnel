import { ageGroups, type AgeGroup, type ChatTopic } from "@/lib/aditi/schema";

// Deterministic conversation helpers for Aditi: language detection, intent
// detection, field extraction and all fixed copy (English / Hindi / Hinglish).
// No network access here — this works even when the AI service is unavailable.

export type Lang = "en" | "hi" | "hinglish";
export type Intent =
  | "urgent"
  | "cost"
  | "mediclaim"
  | "lens"
  | "diagnosis"
  | "blurred"
  | "cataract"
  | "counsellor"
  | "greeting"
  | "thanks"
  | "decline"
  | "unknown";
export type YesNo = "yes" | "no" | "not_sure";

const DEVANAGARI = /[ऀ-ॿ]/;
const HINGLISH_STRONG =
  /\b(kya|kyaa|kitna|kitni|kitne|kaise|kaisa|kaisi|mujhe|mera|meri|mere|nahi|nahin|chahiye|motiyabind|motiyabindu|kharcha|kharch|hai|hain|batao|bataiye|bataye|karwana|karana|hoga|hogi|dikhta|dikhai|dhundhla|dhundla|ilaj|aankh|aankhon|haan|ji|accha|acha|theek|samajh|pata|kab|kaun|kahan)\b/gi;

export function detectLang(text: string, current: Lang): Lang {
  const t = text.trim();
  if (DEVANAGARI.test(t)) return "hi";
  const letters = t.replace(/[^a-z]/gi, "");
  if (letters.length < 3) return current; // numbers, "ok", emojis: keep language
  const hits = t.match(HINGLISH_STRONG)?.length ?? 0;
  if (hits >= 1) return "hinglish";
  // A short English-looking reply should not flip a Hinglish/Hindi conversation.
  if (current !== "en" && letters.length < 12) return current;
  return "en";
}

const R = {
  urgent: [
    /\bsudden(ly)?\b.*\b(vision|sight|see|seeing|blind|dark|black|loss|lost)\b/i,
    /\b(lost|losing|loss of)\b.*\b(vision|sight)\b.*\bsudden/i,
    /\b(severe|intense|unbearable|extreme|bad)\b.*\b(eye )?pain\b/i,
    /\beye pain\b.*\b(severe|intense|unbearable|extreme)\b/i,
    /\bflash(es|ing)?\b/i,
    /\b(new|sudden|many|lots of)\b.*\bfloaters?\b/i,
    /\bfloaters?\b.*\b(sudden|new)\b/i,
    /\bcurtain\b|\bshadow\b.*\b(vision|eye|sight)\b|\b(vision|eye|sight)\b.*\bshadow\b|\bveil\b/i,
    /\bachanak\b.*\b(dikhna|dikhai|nazar|roshni|andhera|band)\b/i,
    /\b(tez|bahut|zyada|jyada)\b.*\bdard\b/i,
    /\bchamak\b|\bparda\b|\bparchhai\b/i,
    /अचानक.*(दिख|नज़र|नजर|रोशनी|अंधेरा|अँधेरा|बंद)/,
    /(तेज़|तेज|बहुत|ज़्यादा|ज्यादा).*दर्द/,
    /चमक|पर्दा|परदा|परछाई/,
  ],
  counsellor:
    /\b(call ?back|call me|callback|speak|talk|counsell?or|contact|appointment|book(ing)?|consult(ation)?|baat|sampark|phone kar|call kar)\b|फोन|फ़ोन|बात|कॉल|संपर्क|अपॉइंटमेंट|काउंसलर/i,
  cost:
    /\b(cost|costs|price|prices|pricing|charges?|fees?|expense|expensive|cheap|kitna|kitne|kitni|kharch|kharcha|paisa|paise|rate|package|packages|budget|afford|emi)\b|खर्च|कीमत|लागत|पैसे|दाम|फीस|कितना|कितने|सस्ता|महंगा/i,
  mediclaim:
    /\b(insurance|insured|mediclaim|cashless|claim|policy|tpa|cghs|echs|dgehs|ayushman|pmjay|bima|reimburse(ment)?)\b|बीमा|इंश्योरेंस|मेडिक्लेम|क्लेम|आयुष्मान|पॉलिसी/i,
  lens: /\b(lens|lenses|iol|iols|monofocal|multifocal|trifocal|toric|edof|premium lens)\b|लेंस/i,
  diagnosis:
    /\b(do i have|have i got|is it|is this|could it be|kya mujhe|kya ye|kya yeh)\b.*\b(cataract|motiyabind)\b|क्या मुझे.*मोतियाबिंद|क्या यह मोतियाबिंद/i,
  blurred:
    /\b(blur|blurry|blurred|hazy|haze|cloudy|foggy|dim|dhundh\w*|dhundl\w*|glare|halos?|night driving|can'?t see|cannot see|kam dikh\w*|saaf nahi|vision problem|weak (eye)?sight)\b|धुंधला|धुंध|कम दिख|साफ नहीं|साफ़ नहीं|चश्मा/i,
  cataract:
    /\b(cataract|cataracts|motiyabind\w*|motia|motiya|surgery|operation|recovery|phaco|flacs|laser)\b|मोतियाबिंद|ऑपरेशन|सर्जरी|इलाज/i,
  greeting: /^\s*(hi+|hello+|hey+|hii+|namaste|namaskar|namasté|good (morning|afternoon|evening)|नमस्ते|नमस्कार|हेलो|हाय)\b/i,
  thanks: /\b(thank|thanks|thx|thankyou|dhanyavad|dhanyawad|shukriya)\b|धन्यवाद|शुक्रिया/i,
  decline:
    /\b(no thanks|no thank you|not now|later|not interested|don'?t want|do not want|nahi chahiye|abhi nahi|baad mein|nahin chahiye|skip)\b|बाद में|अभी नहीं|नहीं चाहिए/i,
};

export function isUrgent(text: string): boolean {
  return R.urgent.some((r) => r.test(text));
}

export function detectIntent(text: string): Intent {
  if (isUrgent(text)) return "urgent";
  if (R.decline.test(text)) return "decline";
  if (R.diagnosis.test(text)) return "diagnosis";
  if (R.cost.test(text)) return "cost";
  if (R.mediclaim.test(text)) return "mediclaim";
  if (R.lens.test(text)) return "lens";
  if (R.blurred.test(text)) return "blurred";
  if (R.counsellor.test(text)) return "counsellor";
  if (R.cataract.test(text)) return "cataract";
  if (R.thanks.test(text)) return "thanks";
  if (R.greeting.test(text)) return "greeting";
  return "unknown";
}

export function intentTopic(intent: Intent): ChatTopic | null {
  switch (intent) {
    case "cost":
      return "Surgery cost";
    case "mediclaim":
      return "Mediclaim coverage";
    case "lens":
      return "Lens options";
    case "blurred":
    case "diagnosis":
      return "Blurred vision";
    case "cataract":
      return "Cataract problem";
    case "counsellor":
      return "Counsellor callback";
    default:
      return null;
  }
}

/** Questions (as opposed to answers to Aditi's question). */
export function looksLikeQuestion(text: string): boolean {
  return /\?|\b(what|how|why|which|when|where|can|does|is|kya|kaise|kyun|kitna|kab|kaun)\b|क्या|कैसे|क्यों|कितना|कब|कौन/i.test(text);
}

// ---------------------------------------------------------------- extraction

export function parseYesNo(text: string): YesNo | null {
  const t = text.trim().toLowerCase();
  if (/not sure|unsure|don'?t know|do not know|no idea|pata nahi|pata nahin|maloom nahi|nahi pata|पता नहीं|मालूम नहीं|नहीं पता|confirm nahi/.test(t)) return "not_sure";
  if (/^(no|nope|nah|na|nahi|nahin|nai|not really|none)\b|\b(no|nahi|nahin) (insurance|mediclaim|policy)\b|\b(insurance|mediclaim|policy) (nahi|nahin|nhi)\b|^(नहीं|ना|जी नहीं)|बीमा नहीं|नहीं है/.test(t)) return "no";
  if (/^(yes|yeah|yep|yup|ya|haan|han|haa|ha|ji|ji haan|sure|ok|okay|confirmed)\b|\b(i have|we have|hai)\b|\bconfirm(ed)?\b|^(हाँ|हां|जी)|है/.test(t)) return "yes";
  return null;
}

const PANEL_PATTERNS: Array<[RegExp, string]> = [
  [/\bcghs\b|सीजीएचएस/i, "CGHS"],
  [/\bechs\b|ईसीएचएस/i, "ECHS"],
  [/\bdgehs\b/i, "DGEHS"],
  [/\b(ayushman|pmjay|pm-jay|ab-pmjay)\b|आयुष्मान/i, "Ayushman Bharat"],
  [/\b(corporate|company|office|employer|group policy)\b|कंपनी|ऑफिस/i, "Corporate"],
  [/\b(personal|individual|family floater|own policy|self)\b|पर्सनल|खुद की/i, "Personal"],
];

export function detectPanel(text: string): string | null {
  for (const [re, label] of PANEL_PATTERNS) if (re.test(text)) return label;
  return null;
}

/** Insurer / panel answer: a known panel, or the insurer name the visitor typed. */
export function parseInsurer(text: string): string | null {
  const panel = detectPanel(text);
  if (panel) return panel;
  if (parseYesNo(text) === "not_sure") return "Not sure";
  const cleaned = text.replace(/[^\p{L}\p{M}\p{N} .,'()&/-]/gu, " ").replace(/\s+/g, " ").trim();
  if (cleaned.length < 2 || !/\p{L}/u.test(cleaned)) return null;
  return cleaned.slice(0, 80);
}

const AGE_CONTEXT = /(age|aged|years?|yrs?|yr|saal|sal|umar|umr|year old|y\/o|वर्ष|साल|उम्र)/i;

export function parseAge(text: string, requireContext: boolean): { age?: number; ageGroup?: AgeGroup } | null {
  const t = text.trim();
  for (const g of ageGroups) if (t.toLowerCase() === g.toLowerCase()) return { ageGroup: g };
  if (/below\s*40|under\s*40|40\s*se\s*kam|40 से कम/i.test(t)) return { ageGroup: "Below 40" };
  if (/(80\s*\+|above\s*80|over\s*80|80 से ज़्यादा|80 से अधिक)/i.test(t)) return { ageGroup: "80+" };
  const range = t.match(/\b([4-7]0)\s*[-–to]+\s*([4-7]9)\b/);
  if (range) {
    const g = `${range[1]}-${range[2]}`;
    if ((ageGroups as readonly string[]).includes(g)) return { ageGroup: g as AgeGroup };
  }
  if (requireContext && !AGE_CONTEXT.test(t)) return null;
  const digits = t.replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));
  const nums = digits.match(/\b\d{1,3}\b/g);
  if (!nums || nums.length !== 1) return null;
  const n = Number(nums[0]);
  if (n >= 1 && n <= 120) return { age: n };
  return null;
}

export function parseName(text: string, explicitOnly: boolean): string | null {
  const t = text.trim();
  const explicit =
    t.match(/\b(?:my name is|my name's|this is|naam|name)\s*(?:is|hai|:)?\s*([\p{L}\p{M} .'-]{2,60}?)(?:\s+(?:hai|hain|here|and|,)\b|[,.!]|$)/iu) ||
    t.match(/\bmera naam\s+([\p{L}\p{M} .'-]{2,60}?)\s*(?:hai|h)?\s*$/iu) ||
    t.match(/मेरा नाम\s+([\p{L}\p{M} .'-]{2,60}?)\s*(?:है)?\s*$/u);
  let candidate = explicit?.[1] ?? (explicitOnly ? null : t);
  if (!candidate) return null;
  candidate = candidate
    .replace(/^(i am|i'm|im|main|mai|मैं)\s+/i, "")
    .replace(/\s+(hoon|hun|hu|हूँ|हूं|है|hai)$/i, "")
    .replace(/[^\p{L}\p{M} .'-]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (candidate.length < 2 || candidate.length > 60 || candidate.split(" ").length > 5) return null;
  if (detectIntent(candidate) !== "unknown" && detectIntent(candidate) !== "greeting") return null;
  return candidate.replace(/\b\p{Ll}/gu, (c) => c.toUpperCase());
}

const KNOWN_PLACES = [
  "New Delhi", "Delhi", "Greater Noida", "Noida", "Gurugram", "Gurgaon", "Ghaziabad", "Faridabad", "Navi Mumbai", "Mumbai", "Thane",
  "Pune", "Bengaluru", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Dehradun",
  "Kanpur", "Indore", "Bhopal", "Patna", "Surat", "Nagpur", "Meerut", "Agra", "Varanasi", "Ludhiana", "Amritsar", "Kochi", "Coimbatore",
  "Visakhapatnam", "Bhubaneswar", "Guwahati", "Ranchi", "Raipur", "Vadodara", "Rajkot", "Nashik", "Aurangabad", "Mysuru", "Sonipat", "Panipat",
];
const HINDI_PLACES: Record<string, string> = {
  "दिल्ली": "Delhi", "नई दिल्ली": "New Delhi", "नोएडा": "Noida", "गुड़गांव": "Gurugram", "गुरुग्राम": "Gurugram", "गाज़ियाबाद": "Ghaziabad",
  "गाजियाबाद": "Ghaziabad", "फरीदाबाद": "Faridabad", "मुंबई": "Mumbai", "पुणे": "Pune", "बेंगलुरु": "Bengaluru", "चेन्नई": "Chennai",
  "हैदराबाद": "Hyderabad", "कोलकाता": "Kolkata", "अहमदाबाद": "Ahmedabad", "जयपुर": "Jaipur", "लखनऊ": "Lucknow", "चंडीगढ़": "Chandigarh",
  "देहरादून": "Dehradun", "कानपुर": "Kanpur", "पटना": "Patna", "मेरठ": "Meerut", "आगरा": "Agra", "वाराणसी": "Varanasi",
};

/** Finds a well-known city name inside free text (used to skip the location question). */
export function findKnownPlace(text: string): string | null {
  for (const [hi, en] of Object.entries(HINDI_PLACES)) if (text.includes(hi)) return en;
  for (const p of KNOWN_PLACES) if (new RegExp(`\\b${p}\\b`, "i").test(text)) return p === "Gurgaon" ? "Gurugram" : p === "Bangalore" ? "Bengaluru" : p;
  return null;
}

export function parseLocation(text: string): string | null {
  const known = findKnownPlace(text);
  const cleaned = text
    .replace(/^(i am|i'm|we are|we're|i live|we live|living|staying)?\s*(from|in|at|near)\s+/i, "")
    .replace(/^(main|hum|mai)\s+/i, "")
    .replace(/\s+(se|mein|me|में|से)\s*(hoon|hun|hu|hai|hain|हूँ|हूं|है|हैं|rehta|rehti|रहता|रहती)?.*$/i, "")
    .replace(/[^\p{L}\p{M}\p{N} .,'()&/-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length >= 2 && cleaned.length <= 80 && /\p{L}/u.test(cleaned) && cleaned.split(" ").length <= 8) {
    return cleaned.replace(/\b\p{Ll}/gu, (c) => c.toUpperCase());
  }
  return known;
}

// ---------------------------------------------------------------- copy

export type VisionKey = "blurred" | "glare" | "glasses" | "diagnosed" | "none";
export const visionKeys: VisionKey[] = ["blurred", "glare", "glasses", "diagnosed", "none"];
export type InsuranceKey = "personal" | "corporate" | "cghs" | "echs" | "dgehs" | "ayushman" | "none" | "not_sure";
export const insuranceKeys: InsuranceKey[] = ["personal", "corporate", "cghs", "echs", "dgehs", "ayushman", "none", "not_sure"];
/** Stored (English) values for insurance options. */
export const insuranceValue: Record<InsuranceKey, { mediclaim: YesNo; insurer: string | null }> = {
  personal: { mediclaim: "yes", insurer: "Personal" },
  corporate: { mediclaim: "yes", insurer: "Corporate" },
  cghs: { mediclaim: "yes", insurer: "CGHS" },
  echs: { mediclaim: "yes", insurer: "ECHS" },
  dgehs: { mediclaim: "yes", insurer: "DGEHS" },
  ayushman: { mediclaim: "yes", insurer: "Ayushman Bharat" },
  none: { mediclaim: "no", insurer: null },
  not_sure: { mediclaim: "not_sure", insurer: null },
};

type Copy = {
  label: string;
  launcher: string;
  welcome: string;
  quick: { cost: string; mediclaim: string; lens: string; blurred: string; counsellor: string };
  answers: Record<"cost" | "mediclaim" | "lens" | "diagnosis" | "blurred" | "cataract" | "greeting" | "thanks" | "unknown", string>;
  urgent: string;
  askPhone: string;
  askPhoneSoft: string;
  phoneHint: string;
  phoneInvalid: string;
  phoneInvalidIntl: string;
  consentPrompt: string;
  consentText: string;
  privacy: string;
  consentSubmit: string;
  consentDecline: string;
  consentNeedTick: string;
  declined: string;
  phoneRequired: string;
  saving: string;
  saveFailed: string;
  retry: string;
  saved: string;
  alreadySaved: string;
  askAge: string;
  ageInvalid: string;
  askMediclaim: string;
  noMediclaim: string;
  askInsurer: string;
  askLocation: string;
  locationInvalid: string;
  askName: string;
  nameInvalid: string;
  askCataract: string;
  askVision: string;
  visionInvalid: string;
  vision: Record<VisionKey, string>;
  insurance: Record<InsuranceKey, string>;
  resume: string;
  done: string;
  skip: string;
  notNow: string;
  yes: string;
  no: string;
  notSure: string;
  placeholder: string;
  send: string;
  minimise: string;
  close: string;
  continueChat: string;
  typing: string;
  expired: string;
  restart: string;
};

export const COPY: Record<Lang, Copy> = {
  en: {
    label: "AI Cataract Care Assistant",
    launcher: "Ask Aditi",
    welcome: "Namaste! 🙏 I'm Aditi, your AI Cataract Care Assistant. A few quick questions will help our counsellor guide you.",
    quick: {
      cost: "Cataract Surgery Cost",
      mediclaim: "Mediclaim Coverage",
      lens: "Cataract Lens Options",
      blurred: "Blurred Vision / Cataract Problem",
      counsellor: "Speak to a Cataract Counsellor",
    },
    answers: {
      cost: "Cataract surgery cost depends on the lens, technology and insurance coverage.",
      mediclaim: "Coverage depends on your policy and hospital eligibility. Most mediclaim policies and government panels cover cataract surgery, subject to their terms and limits.",
      lens: "Cataract lens options include monofocal, multifocal, toric and EDOF lenses. Suitability depends on your eye examination.",
      diagnosis: "Blurred vision can have several causes. An eye examination can help determine whether you have cataract.",
      blurred: "Blurred vision can have several causes, and cataract is a common one after 50. An eye examination can help determine whether you have cataract.",
      cataract: "A cataract is clouding of the eye's natural lens. It is treated with a short day-care surgery that replaces the cloudy lens with a clear artificial lens.",
      greeting: "Hello! I can help with cataract surgery cost, mediclaim, lens options or symptoms.",
      thanks: "You're welcome! Is there anything else I can help you with?",
      unknown: "I can help with cataract surgery cost, mediclaim coverage, lens options and cataract symptoms. Our counsellor can answer anything more specific.",
    },
    urgent: "⚠️ Sudden vision loss, severe eye pain, sudden flashes or new floaters, or a curtain-like shadow need urgent care. Please get an immediate eye examination or go to the nearest hospital emergency now. Please don't wait for a callback.",
    askPhone: "Please share your mobile number so our cataract counsellor can connect with you.",
    askPhoneSoft: "Whenever you're ready, you can share your mobile number for a free counsellor call.",
    phoneHint: "10-digit mobile, or +country code",
    phoneInvalid: "That doesn't look like a valid Indian mobile number. Please enter 10 digits starting with 6, 7, 8 or 9.",
    phoneInvalidIntl: "That number doesn't look valid. For numbers outside India, please include the country code, e.g. +44 7700 900123.",
    consentPrompt: "Thanks! Please confirm below so our counsellor can contact you on",
    consentText: "I agree to be contacted by CataractRx regarding my enquiry.",
    privacy: "Privacy Policy",
    consentSubmit: "Submit",
    consentDecline: "No thanks",
    consentNeedTick: "Please tick the consent box and press Submit so our counsellor can contact you.",
    declined: "No problem, your number has not been saved. You can keep asking me any cataract questions.",
    phoneRequired: "I understand. Our counsellor needs your mobile number to share the right cost, mediclaim and lens details for you. It is used only for your enquiry.",
    saving: "Saving your enquiry…",
    saveFailed: "Sorry, I couldn't save that just now. Please try again.",
    retry: "Try again",
    saved: "Thank you, your number is saved. A few quick questions will help our counsellor guide you better.",
    alreadySaved: "We already have your number for this enquiry.",
    askAge: "May I know the patient's age?",
    ageInvalid: "Please choose an age group or type the age in years.",
    askMediclaim: "Do you have any health insurance or mediclaim?",
    noMediclaim: "No problem. Our counsellor can explain available self-payment options.",
    askInsurer: "Which insurance company or government health panel do you have?",
    askLocation: "Which city or locality are you based in?",
    locationInvalid: "Please type your city or locality.",
    askName: "May I know your name?",
    nameInvalid: "Please type your name in letters.",
    askCataract: "Has an eye doctor confirmed cataract?",
    askVision: "Any vision problem you are facing?",
    visionInvalid: "Please choose an option or describe the problem in a few words.",
    vision: { blurred: "Blurred / cloudy vision", glare: "Glare or halos at night", glasses: "Frequent change of glasses", diagnosed: "Doctor said cataract", none: "No problem" },
    insurance: { personal: "Personal mediclaim", corporate: "Corporate", cghs: "CGHS", echs: "ECHS", dgehs: "DGEHS", ayushman: "Ayushman Bharat", none: "No insurance", not_sure: "Not sure" },
    resume: "Continue",
    done: "Thank you! Our cataract counsellor will shortly connect with you.",
    skip: "Skip",
    notNow: "Not now",
    yes: "Yes",
    no: "No",
    notSure: "Not sure",
    placeholder: "Type your message…",
    send: "Send",
    minimise: "Minimise chat",
    close: "Close chat",
    continueChat: "Continue chat with Aditi",
    typing: "Aditi is typing…",
    expired: "This chat session has expired. Please share your number again to start a new enquiry.",
    restart: "Start a new chat",
  },
  hi: {
    label: "AI मोतियाबिंद केयर असिस्टेंट",
    launcher: "अदिति से पूछें",
    welcome: "नमस्ते! 🙏 मैं अदिति हूँ, आपकी AI मोतियाबिंद केयर असिस्टेंट। मैं आपकी क्या मदद कर सकती हूँ?",
    quick: {
      cost: "मोतियाबिंद सर्जरी खर्च",
      mediclaim: "मेडिक्लेम कवरेज",
      lens: "मोतियाबिंद लेंस विकल्प",
      blurred: "धुंधला दिखना / मोतियाबिंद समस्या",
      counsellor: "मोतियाबिंद काउंसलर से बात करें",
    },
    answers: {
      cost: "मोतियाबिंद सर्जरी का खर्च लेंस, तकनीक और बीमा कवरेज पर निर्भर करता है।",
      mediclaim: "कवरेज आपकी पॉलिसी और अस्पताल की पात्रता पर निर्भर करता है। ज़्यादातर मेडिक्लेम और सरकारी पैनल अपनी शर्तों और सीमाओं के अनुसार मोतियाबिंद सर्जरी कवर करते हैं।",
      lens: "मोतियाबिंद लेंस के विकल्पों में मोनोफोकल, मल्टीफोकल, टॉरिक और EDOF लेंस शामिल हैं। कौन-सा लेंस उपयुक्त है, यह आँखों की जाँच से तय होता है।",
      diagnosis: "धुंधला दिखने के कई कारण हो सकते हैं। आँखों की जाँच से पता चल सकता है कि मोतियाबिंद है या नहीं।",
      blurred: "धुंधला दिखने के कई कारण हो सकते हैं, और 50 की उम्र के बाद मोतियाबिंद एक आम कारण है। आँखों की जाँच से पता चल सकता है कि मोतियाबिंद है या नहीं।",
      cataract: "मोतियाबिंद में आँख का प्राकृतिक लेंस धुंधला हो जाता है। इसका इलाज एक छोटी डे-केयर सर्जरी है, जिसमें धुंधले लेंस की जगह साफ़ कृत्रिम लेंस लगाया जाता है।",
      greeting: "नमस्ते! मैं सर्जरी खर्च, मेडिक्लेम, लेंस विकल्प या लक्षणों के बारे में मदद कर सकती हूँ।",
      thanks: "आपका स्वागत है! क्या मैं और कोई मदद कर सकती हूँ?",
      unknown: "मैं मोतियाबिंद सर्जरी खर्च, मेडिक्लेम, लेंस विकल्प और लक्षणों के बारे में मदद कर सकती हूँ। ज़्यादा जानकारी हमारे काउंसलर दे सकते हैं।",
    },
    urgent: "⚠️ अचानक दिखना बंद होना, आँख में तेज़ दर्द, अचानक चमक या नए फ्लोटर्स, या पर्दे जैसी परछाई — इनमें तुरंत इलाज ज़रूरी है। कृपया अभी तुरंत आँखों की जाँच कराएँ या नज़दीकी अस्पताल की इमरजेंसी जाएँ। कॉल का इंतज़ार न करें।",
    askPhone: "कृपया अपना मोबाइल नंबर बताएँ, ताकि हमारे मोतियाबिंद काउंसलर आपसे संपर्क कर सकें।",
    askPhoneSoft: "जब चाहें, मुफ़्त काउंसलर कॉल के लिए अपना मोबाइल नंबर दे सकते हैं।",
    phoneHint: "10 अंकों का मोबाइल नंबर, या +देश कोड",
    phoneInvalid: "यह सही भारतीय मोबाइल नंबर नहीं लग रहा। कृपया 6, 7, 8 या 9 से शुरू होने वाला 10 अंकों का नंबर लिखें।",
    phoneInvalidIntl: "यह नंबर सही नहीं लग रहा। भारत से बाहर के नंबर के लिए देश कोड लगाएँ, जैसे +44 7700 900123।",
    consentPrompt: "धन्यवाद! कृपया नीचे पुष्टि करें ताकि हमारे काउंसलर इस नंबर पर संपर्क कर सकें:",
    consentText: "मैं अपनी पूछताछ के संबंध में CataractRx द्वारा संपर्क किए जाने के लिए सहमत हूँ।",
    privacy: "गोपनीयता नीति",
    consentSubmit: "सबमिट करें",
    consentDecline: "नहीं, धन्यवाद",
    consentNeedTick: "कृपया सहमति बॉक्स पर टिक करें और सबमिट दबाएँ, ताकि हमारे काउंसलर आपसे संपर्क कर सकें।",
    declined: "कोई बात नहीं, आपका नंबर सेव नहीं किया गया है। आप मुझसे मोतियाबिंद के बारे में कुछ भी पूछ सकते हैं।",
    phoneRequired: "मैं समझती हूँ। आपके लिए सही खर्च, मेडिक्लेम और लेंस की जानकारी देने के लिए हमारे काउंसलर को आपका मोबाइल नंबर चाहिए। इसका उपयोग केवल आपकी पूछताछ के लिए होगा।",
    saving: "आपकी पूछताछ सेव की जा रही है…",
    saveFailed: "माफ़ कीजिए, अभी सेव नहीं हो पाया। कृपया फिर से कोशिश करें।",
    retry: "फिर से कोशिश करें",
    saved: "धन्यवाद, आपका नंबर सेव हो गया है। कुछ छोटे सवाल हमारे काउंसलर को आपकी बेहतर मदद करने में सहायक होंगे।",
    alreadySaved: "इस पूछताछ के लिए आपका नंबर हमारे पास पहले से है।",
    askAge: "मरीज़ की उम्र क्या है?",
    ageInvalid: "कृपया उम्र का समूह चुनें या उम्र वर्षों में लिखें।",
    askMediclaim: "क्या आपके पास कोई हेल्थ इंश्योरेंस या मेडिक्लेम है?",
    noMediclaim: "कोई बात नहीं। हमारे काउंसलर स्वयं-भुगतान के उपलब्ध विकल्प समझा सकते हैं।",
    askInsurer: "आपकी बीमा कंपनी या सरकारी हेल्थ पैनल कौन-सा है?",
    askLocation: "आप किस शहर या इलाके में रहते हैं?",
    locationInvalid: "कृपया अपना शहर या इलाका लिखें।",
    askName: "आपका नाम क्या है?",
    nameInvalid: "कृपया अपना नाम अक्षरों में लिखें।",
    askCataract: "क्या किसी आँखों के डॉक्टर ने मोतियाबिंद की पुष्टि की है?",
    askVision: "आपको आँखों से जुड़ी कोई समस्या है?",
    visionInvalid: "कृपया कोई विकल्प चुनें या समस्या कुछ शब्दों में लिखें।",
    vision: { blurred: "धुंधला दिखना", glare: "रात में चमक या घेरे दिखना", glasses: "चश्मे का नंबर बार-बार बदलना", diagnosed: "डॉक्टर ने मोतियाबिंद बताया", none: "कोई समस्या नहीं" },
    insurance: { personal: "पर्सनल मेडिक्लेम", corporate: "कॉर्पोरेट", cghs: "CGHS", echs: "ECHS", dgehs: "DGEHS", ayushman: "आयुष्मान भारत", none: "कोई बीमा नहीं", not_sure: "पता नहीं" },
    resume: "आगे बढ़ें",
    done: "धन्यवाद! हमारे मोतियाबिंद काउंसलर जल्द ही आपसे संपर्क करेंगे।",
    skip: "छोड़ें",
    notNow: "अभी नहीं",
    yes: "हाँ",
    no: "नहीं",
    notSure: "पता नहीं",
    placeholder: "अपना संदेश लिखें…",
    send: "भेजें",
    minimise: "चैट छोटा करें",
    close: "चैट बंद करें",
    continueChat: "अदिति के साथ चैट जारी रखें",
    typing: "अदिति लिख रही है…",
    expired: "यह चैट सत्र समाप्त हो गया है। नई पूछताछ के लिए कृपया अपना नंबर फिर से दें।",
    restart: "नई चैट शुरू करें",
  },
  hinglish: {
    label: "AI Cataract Care Assistant",
    launcher: "Ask Aditi",
    welcome: "Namaste! 🙏 Main Aditi hoon, aapki AI Cataract Care Assistant. Main aapki kya madad kar sakti hoon?",
    quick: {
      cost: "Cataract Surgery ka Kharcha",
      mediclaim: "Mediclaim Coverage",
      lens: "Cataract Lens Options",
      blurred: "Dhundhla Dikhna / Motiyabind",
      counsellor: "Counsellor se Baat Karein",
    },
    answers: {
      cost: "Cataract surgery ka kharcha lens, technology aur insurance coverage par depend karta hai.",
      mediclaim: "Coverage aapki policy aur hospital eligibility par depend karta hai. Zyadatar mediclaim aur government panels apni terms aur limits ke hisaab se cataract surgery cover karte hain.",
      lens: "Cataract lens mein monofocal, multifocal, toric aur EDOF options hote hain. Kaunsa lens sahi hai, yeh aankhon ki jaanch se tay hota hai.",
      diagnosis: "Dhundhla dikhne ke kai kaaran ho sakte hain. Aankhon ki jaanch se pata chal sakta hai ki motiyabind hai ya nahi.",
      blurred: "Dhundhla dikhne ke kai kaaran ho sakte hain, aur 50 ke baad motiyabind ek common kaaran hai. Aankhon ki jaanch se pata chal sakta hai ki motiyabind hai ya nahi.",
      cataract: "Motiyabind mein aankh ka natural lens dhundhla ho jata hai. Iska ilaaj ek chhoti day-care surgery hai jisme dhundhle lens ki jagah saaf artificial lens lagaya jata hai.",
      greeting: "Namaste! Main surgery kharcha, mediclaim, lens options ya symptoms ke baare mein madad kar sakti hoon.",
      thanks: "Aapka swagat hai! Kya main aur kuch madad kar sakti hoon?",
      unknown: "Main cataract surgery kharcha, mediclaim, lens options aur symptoms ke baare mein madad kar sakti hoon. Zyada details hamare counsellor de sakte hain.",
    },
    urgent: "⚠️ Achanak dikhna band hona, aankh mein tez dard, achanak chamak ya naye floaters, ya parde jaisi parchhai — inme turant ilaaj zaroori hai. Please abhi turant aankhon ki jaanch karwayein ya nazdeeki hospital emergency jaayein. Callback ka intezaar na karein.",
    askPhone: "Please apna mobile number share karein, taaki hamare cataract counsellor aapse connect kar sakein.",
    askPhoneSoft: "Jab chahein, free counsellor call ke liye apna mobile number share kar sakte hain.",
    phoneHint: "10-digit mobile, ya +country code",
    phoneInvalid: "Yeh sahi Indian mobile number nahi lag raha. Please 6, 7, 8 ya 9 se shuru hone wala 10-digit number likhein.",
    phoneInvalidIntl: "Yeh number sahi nahi lag raha. India ke bahar ke number ke liye country code lagayein, jaise +44 7700 900123.",
    consentPrompt: "Thank you! Please neeche confirm karein taaki hamare counsellor is number par contact kar sakein:",
    consentText: "Main apni enquiry ke liye CataractRx dwara contact kiye jaane ke liye sehmat hoon.",
    privacy: "Privacy Policy",
    consentSubmit: "Submit",
    consentDecline: "Nahi, thanks",
    consentNeedTick: "Please consent box tick karke Submit dabayein, taaki hamare counsellor aapse contact kar sakein.",
    declined: "Koi baat nahi, aapka number save nahi hua hai. Aap mujhse cataract ke baare mein kuch bhi pooch sakte hain.",
    phoneRequired: "Main samajhti hoon. Aapke liye sahi kharcha, mediclaim aur lens details dene ke liye hamare counsellor ko aapka mobile number chahiye. Iska use sirf aapki enquiry ke liye hoga.",
    saving: "Aapki enquiry save ho rahi hai…",
    saveFailed: "Sorry, abhi save nahi ho paya. Please dobara try karein.",
    retry: "Dobara try karein",
    saved: "Thank you, aapka number save ho gaya hai. Kuch chhote sawaal hamare counsellor ko aapki behtar madad karne mein help karenge.",
    alreadySaved: "Is enquiry ke liye aapka number hamare paas pehle se hai.",
    askAge: "Patient ki umar kya hai?",
    ageInvalid: "Please age group chunein ya umar saal mein likhein.",
    askMediclaim: "Kya aapke paas koi health insurance ya mediclaim hai?",
    noMediclaim: "Koi baat nahi. Hamare counsellor self-payment ke available options samjha sakte hain.",
    askInsurer: "Aapki insurance company ya government health panel kaunsa hai?",
    askLocation: "Aap kis city ya area mein rehte hain?",
    locationInvalid: "Please apna city ya area likhein.",
    askName: "Aapka naam kya hai?",
    nameInvalid: "Please apna naam letters mein likhein.",
    askCataract: "Kya kisi eye doctor ne motiyabind confirm kiya hai?",
    askVision: "Aapko aankhon se judi koi problem hai?",
    visionInvalid: "Please koi option chunein ya problem kuch shabdon mein likhein.",
    vision: { blurred: "Dhundhla dikhna", glare: "Raat mein glare / halos", glasses: "Chashme ka number baar-baar badalna", diagnosed: "Doctor ne motiyabind bataya", none: "Koi problem nahi" },
    insurance: { personal: "Personal mediclaim", corporate: "Corporate", cghs: "CGHS", echs: "ECHS", dgehs: "DGEHS", ayushman: "Ayushman Bharat", none: "Koi insurance nahi", not_sure: "Pata nahi" },
    resume: "Aage badhein",
    done: "Thank you! Hamare cataract counsellor jald hi aapse connect karenge.",
    skip: "Skip",
    notNow: "Abhi nahi",
    yes: "Haan",
    no: "Nahi",
    notSure: "Pata nahi",
    placeholder: "Apna message likhein…",
    send: "Send",
    minimise: "Chat chhota karein",
    close: "Chat band karein",
    continueChat: "Aditi ke saath chat jaari rakhein",
    typing: "Aditi likh rahi hai…",
    expired: "Yeh chat session expire ho gaya hai. Nayi enquiry ke liye please apna number dobara dein.",
    restart: "Nayi chat shuru karein",
  },
};
