import prisma from "../../config/database.js";

/**
 * Full-platform catalog knowledge covering all 22 mega-menu capabilities
 * and 12 industries so the AI answers every technical, commercial, and
 * operational question accurately in English or Hindi.
 */
const CAPABILITIES_KB = [
  {
    slug: "website-development",
    nameEn: "Website Development",
    nameHi: "वेबसाइट डेवलपमेंट",
    keywords: ["website", "web development", "landing page", "company site", "corporate site", "portal", "site banani", "वेबसाइट"],
    price: "From ₹14,999",
    timeline: "2–4 Weeks",
    summaryEn: "Fast, conversion-focused business websites built on React + Node.js + MySQL with self-edit Admin CMS and CRM hooks.",
    summaryHi: "तेज़, मोबाइल-फर्स्ट बिज़नेस वेबसाइट्स जो Admin CMS, द्विभाषी सपोर्ट और लीड CRM से जुड़ी होती हैं।",
    to: "/services/website-development"
  },
  {
    slug: "mobile-app-development",
    nameEn: "Mobile App Development",
    nameHi: "मोबाइल ऐप डेवलपमेंट",
    keywords: ["mobile app", "android app", "ios app", "app development", "app banana", "मोबाइल ऐप"],
    price: "From ₹18,000+",
    timeline: "4–8 Weeks",
    summaryEn: "Customer and internal operations mobile apps connected in real time to your cloud MySQL database and Admin CRM.",
    summaryHi: "ग्राहकों और फील्ड टीम के लिए Android व iOS मोबाइल ऐप्स जो क्लाउड डेटाबेस से सिंक रहते हैं।",
    to: "/services/mobile-app-development"
  },
  {
    slug: "react-native-development",
    nameEn: "React Native Development",
    nameHi: "रिएक्ट नेटिव डेवलपमेंट",
    keywords: ["react native", "cross platform", "hybrid app", "रिएक्ट नेटिव"],
    price: "From ₹24,999+",
    timeline: "4–7 Weeks",
    summaryEn: "Unified iOS and Android apps built on shared React Native JavaScript architecture for faster launches.",
    summaryHi: "सिंगल React Native कोडबेस पर Android और iOS के लिए क्रॉस-प्लेटफ़ॉर्म मोबाइल ऐप्स।",
    to: "/services/react-native-development"
  },
  {
    slug: "flutter-app-development",
    nameEn: "Flutter App Development",
    nameHi: "फ्लटर ऐप डेवलपमेंट",
    keywords: ["flutter", "dart", "60fps app", "फ्लटर"],
    price: "From ₹24,999+",
    timeline: "4–7 Weeks",
    summaryEn: "60fps cross-platform Android and iOS apps built from one Flutter codebase with smooth API sync.",
    summaryHi: "सिंगल Flutter कोडबेस पर तेज़ 60fps Android और iOS मोबाइल ऐप्स।",
    to: "/services/flutter-app-development"
  },
  {
    slug: "progressive-web-apps",
    nameEn: "Progressive Web Apps (PWA)",
    nameHi: "प्रोग्रेसिव वेब ऐप्स (PWA)",
    keywords: ["pwa", "progressive web", "offline app", "installable web"],
    price: "From ₹18,000+",
    timeline: "3–5 Weeks",
    summaryEn: "Installable mobile web apps offering offline-friendly workflows without app-store friction.",
    summaryHi: "सीधे ब्राउज़र से इंस्टॉल होने वाले हल्के व तेज़ मोबाइल वेब ऐप्स।",
    to: "/services/progressive-web-apps"
  },
  {
    slug: "api-integration",
    nameEn: "API Integration",
    nameHi: "API इंटीग्रेशन",
    keywords: ["api", "integration", "razorpay", "payment gateway", "upi", "webhook", "erp sync", "gst api"],
    price: "Custom Scope (From ₹14,999)",
    timeline: "1–3 Weeks",
    summaryEn: "Connect Razorpay/UPI payments, WhatsApp Business API, GST billing, webhooks, and external ERPs safely.",
    summaryHi: "Razorpay/UPI पेमेंट गेटवे, WhatsApp API, GST बिलिंग और थर्ड-पार्टी ERP का सुरक्षित जुड़ाव।",
    to: "/services/api-integration"
  },
  {
    slug: "ui-ux-design",
    nameEn: "UI/UX Design",
    nameHi: "UI/UX डिज़ाइन",
    keywords: ["ui/ux", "ui ux", "design system", "figma", "wireframe", "redesign", "प्रोटोटाइप", "डिज़ाइन"],
    price: "From ₹14,999",
    timeline: "1–3 Weeks",
    summaryEn: "High-contrast corporate design systems, interactive Figma prototypes, and responsive buyer journeys.",
    summaryHi: "आधुनिक कॉर्पोरेट डिज़ाइन सिस्टम, Figma वायरफ्रेम और कन्वर्ज़न-अनुकूल यूज़र फ्लो।",
    to: "/services/ui-ux-design"
  },
  {
    slug: "responsive-web-design",
    nameEn: "Responsive Web Design",
    nameHi: "रिस्पॉन्सिव वेब डिज़ाइन",
    keywords: ["responsive", "mobile friendly", "redesign website", "layout", "रिस्पॉन्सिव"],
    price: "From ₹14,999",
    timeline: "1–3 Weeks",
    summaryEn: "Mobile-first light & dark interfaces tuned cleanly across phones, tablets, and wide monitors.",
    summaryHi: "फ़ोन, टैबलेट और डेस्कटॉप पर समान रूप से सुंदर व तेज़ रिस्पॉन्सिव डिज़ाइन।",
    to: "/services/responsive-web-design"
  },
  {
    slug: "ecommerce-development",
    nameEn: "Ecommerce Development",
    nameHi: "ई-कॉमर्स डेवलपमेंट",
    keywords: ["ecommerce", "e-commerce", "online store", "shopping site", "cart", "checkout", "ई-कॉमर्स"],
    price: "From ₹24,999+",
    timeline: "3–6 Weeks",
    summaryEn: "Custom online storefronts with product variants, inventory tracking, UPI/card checkout, GST receipts, and CRM sync.",
    summaryHi: "प्रोडक्ट कैटलॉग, कार्ट चेकआउट, ऑनलाइन पेमेंट, GST बिलिंग और ऑर्डर ट्रैकिंग वाला ऑनलाइन स्टोर।",
    to: "/services/ecommerce-development"
  },
  {
    slug: "shopify-development",
    nameEn: "Shopify Development",
    nameHi: "Shopify डेवलपमेंट",
    keywords: ["shopify", "shopify store", "shopify theme"],
    price: "From ₹18,000+",
    timeline: "2–4 Weeks",
    summaryEn: "Bespoke Shopify themes, catalog architecture, Razorpay/payment apps, and conversion optimization.",
    summaryHi: "कस्टम Shopify थीम, प्रोडक्ट सेटअप, पेमेंट गेटवे और कन्वर्ज़न सुधार।",
    to: "/services/shopify-development"
  },
  {
    slug: "wordpress-development",
    nameEn: "WordPress Development",
    nameHi: "WordPress डेवलपमेंट",
    keywords: ["wordpress", "wp site", "woocommerce", "cms blog"],
    price: "From ₹14,999",
    timeline: "1–3 Weeks",
    summaryEn: "Security-hardened WordPress corporate sites, custom themes, SEO optimization, and fast editorial editing.",
    summaryHi: "सुरक्षित, तेज़ और SEO-तैयार WordPress बिज़नेस वेबसाइट्स।",
    to: "/services/wordpress-development"
  },
  {
    slug: "digital-business-growth",
    nameEn: "Digital Marketing & Local SEO",
    nameHi: "डिजिटल मार्केटिंग व ग्रोथ",
    keywords: ["seo", "digital marketing", "google business", "google maps", "marketing", "leads growth", "मार्केटिंग"],
    price: "From ₹9,999 / month",
    timeline: "Ongoing / 2-Week Setup",
    summaryEn: "Google Business Profile optimization, local SEO structure, performance analytics, and lead-capture funnels.",
    summaryHi: "Google बिज़नेस प्रोफ़ाइल, लोकल SEO और कन्वर्ज़न-केंद्रित लीड सिस्टम।",
    to: "/services/digital-business-growth"
  },
  {
    slug: "account-verification-api",
    nameEn: "Account Verification API",
    nameHi: "अकाउंट वेरिफिकेशन API",
    keywords: ["verification", "kyc", "gst check", "otp", "onboarding api", "वेरिफिकेशन"],
    price: "Custom Scope",
    timeline: "2–4 Weeks",
    summaryEn: "Automated KYC, GST, email/phone OTP, and role-gated partner onboarding pipelines with audit logs.",
    summaryHi: "ग्राहक और पार्टनर ऑनबोर्डिंग के लिए KYC, GST और डॉक्यूमेंट सत्यापन API पाइपलाइन।",
    to: "/services/account-verification-api"
  },
  {
    slug: "machine-learning-solutions",
    nameEn: "Machine Learning & AI Assistants",
    nameHi: "मशीन लर्निंग व AI समाधान",
    keywords: ["machine learning", "ml", "chatbot", "ai assistant", "forecasting", "predictive", "मशीन लर्निंग"],
    price: "Custom Scope",
    timeline: "3–8 Weeks",
    summaryEn: "Practical demand forecasting, smart FAQ triage, and rule/ML lead scoring grounded in real database metrics.",
    summaryHi: "आपके वास्तविक डेटा पर आधारित डिमांड अनुमान, स्मार्ट FAQ असिस्टेंट और लीड स्कोरिंग।",
    to: "/services/machine-learning-solutions"
  },
  {
    slug: "custom-software-saas",
    nameEn: "Custom Software & SaaS Development",
    nameHi: "कस्टम सॉफ्टवेयर और SaaS",
    keywords: ["custom software", "saas development", "multi-tenant", "erp", "portal", "web app", "सॉफ्टवेयर"],
    price: "From ₹29,999+ / Custom",
    timeline: "4–10 Weeks",
    summaryEn: "Tailored multi-tenant cloud web software, custom CRM/ERP portals, role-based permissions, and MySQL analytics.",
    summaryHi: "आपके व्यवसाय की कार्यप्रणाली के अनुसार कस्टम वेब सॉफ्टवेयर, SaaS और RBAC डैशबोर्ड।",
    to: "/services/custom-software-saas"
  },
  {
    slug: "mvp-development",
    nameEn: "MVP Development",
    nameHi: "MVP डेवलपमेंट",
    keywords: ["mvp", "startup product", "prototype build", "minimum viable", "स्टार्टअप"],
    price: "From ₹24,999+",
    timeline: "4–6 Weeks",
    summaryEn: "Focused 4–6 week launch-ready minimum viable products for founders testing new markets or pitching pilots.",
    summaryHi: "नए स्टार्टअप्स और संस्थापकों के लिए 4–6 सप्ताह में लॉन्च-रेडी MVP निर्माण।",
    to: "/services/mvp-development"
  },
  {
    slug: "software-testing",
    nameEn: "Software Testing & QA",
    nameHi: "सॉफ्टवेयर टेस्टिंग व QA",
    keywords: ["testing", "qa", "bug audit", "security test", "test software", "टेस्टिंग"],
    price: "From ₹14,999",
    timeline: "1–3 Weeks",
    summaryEn: "API contract validation, Zod sanitization reviews, RBAC permission audits, and responsive UI regression testing.",
    summaryHi: "API, सुरक्षा (RBAC/XSS) और रिस्पॉन्सिव UI की संपूर्ण रिग्रेशन QA जांच।",
    to: "/services/software-testing"
  },
  {
    slug: "fintech-app-development",
    nameEn: "Fintech App Development",
    nameHi: "फिनटेक ऐप डेवलपमेंट",
    keywords: ["fintech", "ledger", "payout", "finance app", "billing app", "फिनटेक"],
    price: "From ₹29,999+",
    timeline: "4–8 Weeks",
    summaryEn: "Compliant ledger portals, GST reconciliation, payout workflows, and immutable financial audit trails.",
    summaryHi: "सुरक्षित लेज़र पोर्टल, GST मिलान और ऑडिट-तैयार फाइनेंशियल वर्कफ़्लो।",
    to: "/services/fintech-app-development"
  },
  {
    slug: "wallet-app-development",
    nameEn: "Wallet & Loyalty App Development",
    nameHi: "वॉलेट व लॉयल्टी सिस्टम",
    keywords: ["wallet", "loyalty", "prepaid", "reward points", "membership card", "वॉलेट"],
    price: "From ₹24,999+",
    timeline: "3–6 Weeks",
    summaryEn: "Prepaid customer wallets, salon/cafe membership credits, and ACID-safe balance ledgers.",
    summaryHi: "प्रीपेड कस्टमर वॉलेट, मेंबरशिप कार्ड और सटीक बैलेंस लेज़र।",
    to: "/services/wallet-app-development"
  },
  {
    slug: "travel-app-development",
    nameEn: "Travel & Booking Portal",
    nameHi: "ट्रैवल व बुकिंग पोर्टल",
    keywords: ["travel", "booking portal", "tour", "itinerary", "fleet booking", "hotel", "ट्रैवल"],
    price: "From ₹24,999+",
    timeline: "3–6 Weeks",
    summaryEn: "Itinerary builders, vehicle/tour booking calendars, instant confirmations, and operator portals.",
    summaryHi: "टूर बुकिंग कैलेंडर, फ्लीट शेड्यूलिंग और ऑटोमेटेड बुकिंग कन्फर्मेशन।",
    to: "/services/travel-app-development"
  },
  {
    slug: "food-delivery-app",
    nameEn: "Food & Restaurant Ordering App",
    nameHi: "फूड डिलीवरी व रेस्टोरेंट सिस्टम",
    keywords: ["food delivery", "qr menu", "kot", "kitchen display", "online food", "रेस्टोरेंट ऐप"],
    price: "SaaS from ₹1,499/mo or Custom",
    timeline: "1–4 Weeks",
    summaryEn: "Powered by RestaurantOS: dine-in POS, QR table ordering, KOT display, and direct commission-free delivery.",
    summaryHi: "RestaurantOS पर आधारित POS, QR मेनू, किचन KOT और बिना थर्ड-पार्टी कमीशन वाला ऑर्डर सिस्टम।",
    to: "/services/food-delivery-app"
  },
  {
    slug: "business-automation",
    nameEn: "Business Automation & Support CRM",
    nameHi: "बिज़नेस ऑटोमेशन व CRM",
    keywords: ["automation", "crm", "workflow", "maintenance", "support", "whatsapp automation", "ऑटोमेशन"],
    price: "From ₹18,000+",
    timeline: "2–4 Weeks",
    summaryEn: "Unify lead pipelines, follow-up task queues, WhatsApp notifications, and MySQL database maintenance SLA.",
    summaryHi: "मैन्युअल रजिस्टर हटाकर लीड पाइपलाइन, फॉलो-अप टास्क, WhatsApp अलर्ट और मेंटेनेंस ऑटोमेट करें।",
    to: "/services/business-automation"
  }
];

const INDUSTRIES_KB = [
  { id: "fintech", nameEn: "Fintech", nameHi: "फिनटेक", keywords: ["fintech", "finance", "nbfc", "loan", "ledger"], summaryEn: "Ledger portals, KYC verification APIs, RBAC governance, and immutable financial audit logs." },
  { id: "healthcare", nameEn: "Healthcare", nameHi: "हेल्थकेयर व क्लिनिक", keywords: ["healthcare", "clinic", "hospital", "doctor", "patient", "medical"], summaryEn: "Doctor appointment scheduling queues, patient history CRM, lab billing, and automated follow-up reminders." },
  { id: "education", nameEn: "Education & Coaching", nameHi: "शिक्षा और कोचिंग", keywords: ["education", "school", "college", "edtech", "coaching", "institute", "students"], summaryEn: "Powered by CoachingOS: batch scheduling, fee installment alerts, QR attendance, and test scorecards." },
  { id: "ecommerce", nameEn: "Ecommerce & Retail", nameHi: "ई-कॉमर्स और रिटेल", keywords: ["retail", "shop", "store", "ecommerce", "grocery", "inventory"], summaryEn: "Responsive online stores, stock sync, WhatsApp order alerts, and repeat-buyer CRM." },
  { id: "insurance", nameEn: "Insurance & Advisory", nameHi: "बीमा व सलाहकार", keywords: ["insurance", "policy", "renewal", "advisory"], summaryEn: "Automated policy renewal alerts, interactive quote estimators, and advisor CRM tracking." },
  { id: "real-estate", nameEn: "Real Estate", nameHi: "रियल एस्टेट", keywords: ["real estate", "property", "builder", "broker", "flat", "housing"], summaryEn: "Property galleries, site-visit slot booking calendars, and multi-stage buyer deal pipelines." },
  { id: "agritech", nameEn: "Agritech & Supply", nameHi: "एग्रीटेक", keywords: ["agritech", "agri", "farm", "mandi", "distributor"], summaryEn: "Regional distributor ordering portals with simple Hindi + English bilingual UI and dispatch tracking." },
  { id: "automobile", nameEn: "Automobile & Garages", nameHi: "ऑटोमोबाइल व गैराज", keywords: ["automobile", "garage", "car", "bike", "service center", "workshop", "auto"], summaryEn: "Powered by Garage Pro: paperless job cards, spare parts inventory deduction, GST estimates, and 90-day service alerts." },
  { id: "media", nameEn: "Media, Salons & Lifestyle", nameHi: "सैलून व स्टूडियो", keywords: ["media", "salon", "spa", "studio", "beauty", "parlor", "grooming"], summaryEn: "Powered by SalonOS: stylist conflict-free booking calendars, prepaid memberships, and automatic commission splits." },
  { id: "logistics", nameEn: "Logistics & Fleet", nameHi: "लॉजिस्टिक्स और फ्लीट", keywords: ["logistics", "fleet", "transport", "truck", "delivery", "dispatch", "courier"], summaryEn: "Consignment status tracking, POD uploads, trip invoicing, and B2B client portals." },
  { id: "security", nameEn: "Security & Compliance", nameHi: "सिक्योरिटी और कॉम्प्लायंस", keywords: ["security industry", "compliance software", "rbac system", "audit log", "audit trail", "iso", "access control"], summaryEn: "4-tier RBAC portals, httpOnly JWT cookies, actor/IP audit trails, and bcrypt credential security." },
  { id: "food", nameEn: "Food & Hospitality", nameHi: "फूड व रेस्टोरेंट", keywords: ["food", "restaurant", "cafe", "bakery", "cloud kitchen", "hotel", "resort", "dining"], summaryEn: "Powered by RestaurantOS: table layout POS, QR contactless dining menus, real-time KOT kitchen screens, and GST reports." }
];

function includesAny(text, list = []) {
  return list.some((term) => text.includes(term));
}

function findBestCapability(q) {
  const genericSlugs = new Set(["website-development", "mobile-app-development", "business-automation"]);
  let best = null;
  let bestScore = 0;

  for (const cap of CAPABILITIES_KB) {
    let score = 0;
    for (const kw of cap.keywords) {
      if (q.includes(kw)) {
        score += kw.length + (genericSlugs.has(cap.slug) ? 0 : 10);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = cap;
    }
  }
  return best;
}

function pick(row, field, lang) {
  const hi = row?.[`${field}Hi`];
  const en = row?.[`${field}En`];
  return lang === "hi" ? hi || en || "" : en || hi || "";
}

async function loadLivePlatformContext() {
  const [
    settingsRows,
    services,
    products,
    pricingPlans,
    projects,
    internships,
    team,
    posts,
    solutionCategories,
    solutionCount
  ] = await Promise.all([
    prisma.siteSetting.findMany(),
    prisma.service.findMany({ where: { isActive: true }, include: { category: true }, orderBy: { sortOrder: "asc" } }),
    prisma.product.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    prisma.pricingPlan.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    prisma.project.findMany({ where: { isPublished: true }, orderBy: { sortOrder: "asc" } }),
    prisma.internshipProgram.findMany({ where: { isOpen: true }, orderBy: { sortOrder: "asc" } }),
    prisma.teamMember.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    prisma.blogPost.findMany({ where: { isPublished: true }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.solutionCategory.findMany({
      where: { isActive: true },
      orderBy: { orderNo: "asc" },
      select: {
        id: true,
        slug: true,
        orderNo: true,
        nameEn: true,
        nameHi: true,
        descriptionEn: true,
        descriptionHi: true
      }
    }),
    prisma.solutionItem.count({ where: { isActive: true } })
  ]);

  const settings = {};
  for (const r of settingsRows) settings[r.key] = r.value;

  return {
    settings,
    services,
    products,
    pricingPlans,
    projects,
    internships,
    team,
    posts,
    solutionCategories,
    solutionCount
  };
}

const STOP_WORDS = new Set([
  "what", "does", "orbitex", "have", "need", "want", "tell", "about", "show", "with", "for",
  "your", "best", "software", "system", "platform", "management", "solution", "solutions",
  "please", "price", "cost", "pricing", "demo", "features", "can", "you", "build", "make",
  "looking", "interested", "available", "info", "details", "more", "how", "much"
]);

async function findMatchingSolutionFromCatalog(rawQuery, categories = []) {
  const clean = String(rawQuery || "").toLowerCase().trim();
  const normalizedSlug = clean.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const tokens = clean
    .replace(/[^a-z0-9\u0900-\u097F\s]/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));

  const orFilters = [];
  if (clean.length >= 4) {
    orFilters.push({ nameEn: { contains: clean } });
    orFilters.push({ slug: { contains: normalizedSlug } });
  }
  for (const token of tokens.slice(0, 5)) {
    orFilters.push({ nameEn: { contains: token } });
    orFilters.push({ nameHi: { contains: token } });
    orFilters.push({ summaryEn: { contains: token } });
  }

  let bestItem = null;
  let bestScore = 0;

  if (orFilters.length > 0) {
    const candidates = await prisma.solutionItem.findMany({
      where: { isActive: true, OR: orFilters },
      include: { category: true },
      take: 25,
      orderBy: [{ priorityRank: "asc" }, { sortOrder: "asc" }]
    });

    for (const item of candidates) {
      const nameLow = item.nameEn.toLowerCase();
      const summaryLow = `${item.taglineEn} ${item.summaryEn}`.toLowerCase();
      let score = 0;
      if (clean.includes(nameLow) || nameLow.includes(clean)) score += 28;
      if (normalizedSlug && item.slug === normalizedSlug) score += 35;
      for (const tok of tokens) {
        if (nameLow.includes(tok)) score += 10;
        else if (summaryLow.includes(tok)) score += 4;
      }
      if (item.priorityRank) score += 3;
      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    }
  }

  let matchedCat = null;
  let bestCatScore = 0;
  for (const cat of categories) {
    const cName = cat.nameEn.toLowerCase();
    let score = 0;
    if (clean.includes(cName)) score += 20;
    for (const tok of tokens) {
      if (cName.includes(tok)) score += 8;
    }
    if (score > bestCatScore) {
      bestCatScore = score;
      matchedCat = cat;
    }
  }

  return { bestItem, bestScore, matchedCat, bestCatScore };
}

/**
 * Resolves any user query against live Orbitex MySQL records + full 22 capabilities +
 * 12 industries + architecture, pricing, tools, internships, team, and contact channels.
 */
export async function answerAssistantQuery({ message, lang = "en", contextTopic = null }) {
  const raw = String(message || "").trim();
  const q = raw.toLowerCase();
  const isHi = lang === "hi" || /[\u0900-\u097F]/.test(raw);
  const db = await loadLivePlatformContext();

  const wantsPrice = includesAny(q, ["cost", "price", "pricing", "plan", "package", "budget", "fee", "fees", "kitna", "kitne", "rupee", "₹", "rate", "charge", "लागत", "कीमत", "पैकेज", "खर्च"]);
  const wantsDemo = includesAny(q, ["demo", "trial", "preview", "walkthrough", "show me", "डेमो", "दिखाओ"]);
  const wantsBook = includesAny(q, ["book", "meeting", "schedule", "appointment", "consult", "call back", "callback", "talk", "contact team", "परामर्श", "मीटिंग", "कॉलबैक", "कॉल"]);

  // 1. Check greetings & polite closings first
  if (/^(hi|hello|hey|namaste|good morning|good evening|hii+|नमस्ते|हेलो)[!.\s]*$/i.test(raw)) {
    return {
      reply: isHi
        ? `नमस्ते! मैं Orbitex AI Guide हूँ। आप मुझसे हमारी 50+ बिज़नेस कैटेगरी के ${db.solutionCount || 500}+ सॉफ्टवेयर सॉल्यूशंस, 22 इंजीनियरिंग सेवाओं, तैयार SaaS प्रोडक्ट्स (RestaurantOS, SalonOS, Garage Pro, CoachingOS), कीमतों, या डेमो बुकिंग के बारे में कोई भी सवाल पूछ सकते हैं।`
        : `Hello! I'm the Orbitex AI Guide. Ask me anything about our ${db.solutionCount || 500}+ software solutions across ${db.solutionCategories.length || 50} business categories, our 22 engineering services, ready SaaS suites (RestaurantOS, SalonOS, Garage Pro, CoachingOS), pricing plans, or demo booking.`,
      topic: "greeting",
      links: [
        { label: isHi ? "500+ सॉफ्टवेयर कैटलॉग देखें" : "Explore 500+ Solutions", to: "/solutions" },
        { label: isHi ? "SaaS प्रोडक्ट्स देखें" : "Explore SaaS Suite", to: "/products" }
      ],
      suggestedFollowUps: isHi
        ? ["500 सॉफ्टवेयर कैटलॉग की जानकारी दें", "RestaurantOS की कीमत क्या है?", "अस्पताल या जिम सॉफ्टवेयर दिखाएं"]
        : ["Show Top 10 priority software solutions", "Do you have Hospital or Pharmacy software?", "How much does RestaurantOS cost?"]
    };
  }

  if (/^(thanks|thank you|thx|ok|okay|great|nice|धन्यवाद|शुक्रिया|ठीक है)[!.\s]*$/i.test(raw)) {
    return {
      reply: isHi
        ? "आपका स्वागत है! यदि आप लाइव डेमो, कॉलबैक या प्रोजेक्ट अनुमान चाहते हैं तो कभी भी पूछ सकते हैं।"
        : "You're welcome! Whenever you're ready for a live demo, cost breakdown, or specialist callback, just ask or use the quick actions below.",
      topic: contextTopic || "closing",
      links: [
        { label: isHi ? "डेमो बुक करें" : "Book SaaS Demo", action: "demo" },
        { label: isHi ? "कॉलबैक अनुरोध" : "Request Callback", action: "callback" }
      ]
    };
  }

  // 2. Match a specific SaaS Product in DB (or carry over contextTopic if follow-up like "price?" or "features?")
  let matchedProduct = db.products.find((p) => {
    const slugWord = p.slug.replace(/-/g, " ");
    const aliasMap = {
      restaurantos: ["restaurant", "cafe", "qr menu", "kot", "pos", "रेस्टोरेंट"],
      salonos: ["salon", "spa", "parlor", "stylist", "beauty", "सैलून", "स्पा"],
      "garage-pro": ["garage", "mechanic", "workshop", "job card", "auto service", "car service", "गैराज", "वर्कशॉप"],
      coachingos: ["coaching", "academy", "tuition", "institute", "batch", "attendance", "कोचिंग"]
    };
    const aliases = aliasMap[p.slug] || [];
    return q.includes(p.slug) || q.includes(slugWord) || q.includes(p.nameEn.toLowerCase()) || includesAny(q, aliases);
  });

  if (!matchedProduct && contextTopic?.startsWith("product:") && (wantsPrice || includesAny(q, ["feature", "module", "who", "detail", "more", "demo", "क्या", "फीचर"]))) {
    const prevSlug = contextTopic.split(":")[1];
    matchedProduct = db.products.find((p) => p.slug === prevSlug);
  }

  if (matchedProduct) {
    const name = pick(matchedProduct, "name", isHi ? "hi" : "en");
    const tagline = pick(matchedProduct, "tagline", isHi ? "hi" : "en");
    const desc = pick(matchedProduct, "description", isHi ? "hi" : "en");
    const features = (matchedProduct.featuresJson || []).map((f) => f[isHi ? "hi" : "en"] || f.en).slice(0, 4);
    const modules = (matchedProduct.modulesJson || []).map((m) => m[isHi ? "hi" : "en"] || m.en);
    const priceLine = matchedProduct.pricingSummary || (isHi ? "कस्टम लाइसेंस उपलब्ध" : "Flexible monthly plans available");

    const reply = isHi
      ? `${name} — ${tagline}।\n\n• कीमत: ${priceLine}\n• मुख्य मॉड्यूल: ${modules.join(", ")}\n• विशेषताएँ: ${features.join(" • ")}\n\n${desc}`
      : `${name} — ${tagline}.\n\n• Pricing: ${priceLine}\n• Core Modules: ${modules.join(", ")}\n• Key Capabilities: ${features.join(" • ")}\n\n${desc}`;

    return {
      reply,
      topic: `product:${matchedProduct.slug}`,
      demoProductSlug: matchedProduct.slug,
      links: [
        { label: isHi ? `${matchedProduct.nameEn} पेज खोलें` : `Open ${matchedProduct.nameEn}`, to: `/products/${matchedProduct.slug}` },
        { label: isHi ? "लाइव डेमो बुक करें" : "Book Live Demo", action: "demo", productSlug: matchedProduct.slug }
      ],
      suggestedFollowUps: isHi
        ? [`${matchedProduct.nameEn} का डेमो कैसे मिलेगा?`, "अन्य SaaS प्रोडक्ट्स दिखाएं"]
        : [`Book a live demo for ${matchedProduct.nameEn}`, "Compare with custom software"]
    };
  }

  // 2.5 Check platform architecture, RBAC security, Admin CRM, themes & language BEFORE generic industries
  if (includesAny(q, ["tech stack", "stack", "react", "node", "mysql", "prisma", "admin portal", "crm portal", "rbac", "jwt", "theme", "dark mode", "bilingual", "ctrl+k", "which language", "what technology", "what tools", "टेक स्टैक", "एडमिन", "थीम", "कौन सी तकनीक"])) {
    const reply = isHi
      ? `ऑर्बिटेक्स प्लेटफ़ॉर्म आधुनिक फुल-स्टैक आर्किटेक्चर पर बना है:\n• फ्रंटएंड: React, Tailwind CSS, Framer Motion (5 कॉर्पोरेट थीम्स: Corporate Navy, Navy Command Dark, Pearl Sapphire, Carbon Emerald, Obsidian Gold, EN | हिं द्विभाषी स्विचिंग व Ctrl+K सर्च)।\n• बैकएंड व डेटाबेस: Node.js + Express REST API + Zod वैलिडेशन + MySQL व Prisma ORM।\n• सुरक्षा व Admin CRM: httpOnly SameSite JWT कुकी, bcrypt पासवर्ड हैशिंग, 4-स्तरीय RBAC (Super Admin, Admin, Sales Manager, Content Manager), लीड कानबन बोर्ड, CSV एक्सपोर्ट और ऑडिट लॉग।`
      : `Orbitex is powered by a clean full-stack architecture:\n• Frontend: React, Tailwind CSS & Framer Motion with 5 Theme Studio themes (Corporate Navy, Navy Command Dark, Pearl Sapphire, Carbon Emerald, Obsidian Gold), EN | HI bilingual switching, and Ctrl+K command search.\n• Backend & Data: Node.js + Express API with Zod validation and normalized MySQL via Prisma ORM.\n• Security & Admin CRM: httpOnly SameSite JWT cookies, bcrypt hashing, 4-tier RBAC, CRM Lead Kanban/Table pipeline, CSV export, and immutable audit logs.`;

    return {
      reply,
      topic: "architecture",
      links: [
        { label: isHi ? "एडमिन / पार्टनर पोर्टल" : "Partner / Admin Portal", to: "/admin/login" },
        { label: isHi ? "प्राइवेसी व सुरक्षा नीति" : "Security & Privacy", to: "/privacy-policy" }
      ],
      suggestedFollowUps: isHi
        ? ["क्या मेरी वेबसाइट में Admin CMS मिलेगा?", "कस्टम सॉफ्टवेयर बनवाना है"]
        : ["Does Growth Platform include Admin CMS?", "Explore Custom Software & SaaS"]
    };
  }

  // 2.6 Full 500+ Software Solutions Catalogue & Priority Top-10 Overview
  if (includesAny(q, ["500", "catalogue", "catalog", "50 categories", "all solutions", "priority software", "top 10 software", "kitne software", "सॉफ्टवेयर कैटलॉग", "50 कैटेगरी", "सभी सॉफ्टवेयर"])) {
    const totalCats = db.solutionCategories.length || 50;
    const totalItems = db.solutionCount || 500;
    const reply = isHi
      ? `ऑर्बिटेक्स टेक्नोलॉजीज़ के पास ${totalCats} बिज़नेस कैटेगरी में ${totalItems}+ सॉफ्टवेयर सॉल्यूशंस का संपूर्ण पोर्टफोलियो उपलब्ध है:\n\n• प्रमुख 10 प्राथमिकता वाले प्रोडक्ट्स: RestaurantOS, CoachingOS, SalonOS, Retail POS, Gym Management, Hospital Management, Pharmacy Software, Garage Management, Hotel Management और CRM Software।\n• बिज़नेस मॉडल: वन-टाइम सेटअप/डेवलपमेंट शुल्क + किफ़ायती मासिक सब्सक्रिप्शन + वार्षिक मेंटेनेंस व सपोर्ट SLA।\n• आप सभी ${totalCats} कैटेगरी और प्रत्येक सॉफ्टवेयर के फीचर्स, मॉड्यूल व प्लान्स को हमारे /solutions पोर्टल पर देख सकते हैं।`
      : `Orbitex Technologies maintains a ${totalItems}+ Software Solutions portfolio spanning ${totalCats} specialized industry categories:\n\n• Top 10 Local Market Priorities: RestaurantOS, CoachingOS, SalonOS, Retail POS, Gym Management, Hospital Management, Pharmacy Software, Garage Management, Hotel Management, and Business CRM.\n• Commercial Model: Flexible One-Time Setup + Monthly Cloud Subscription + Ongoing Maintenance & Compliance Support.\n• Every single solution has its own dedicated overview, modules list, dashboard preview, and quote/demo page inside our Solutions Hub.`;

    return {
      reply,
      topic: "solutions-catalogue",
      links: [
        { label: isHi ? `सभी ${totalItems}+ सॉल्यूशंस देखें` : `Browse All ${totalItems}+ Solutions`, to: "/solutions" },
        { label: isHi ? "डेमो व कोटेशन मांगें" : "Request Demo / Quote", action: "demo" }
      ],
      suggestedFollowUps: isHi
        ? ["जिम या फार्मेसी सॉफ्टवेयर दिखाएं", "प्राइसिंग प्लान्स कैसे काम करते हैं?", "कस्टम डेवलपमेंट करवाना है"]
        : ["Show Gym Management System details", "Tell me about Hospital Management System", "How does Setup + Monthly pricing work?"]
    };
  }

  // 2.7 Exact or High-Confidence Match in the 500-Software Solutions Catalogue
  const catalogMatch = await findMatchingSolutionFromCatalog(raw, db.solutionCategories);
  if (catalogMatch.bestItem && catalogMatch.bestScore >= 14) {
    const sol = catalogMatch.bestItem;
    const solName = pick(sol, "name", isHi ? "hi" : "en");
    const solTag = pick(sol, "tagline", isHi ? "hi" : "en");
    const solSummary = pick(sol, "summary", isHi ? "hi" : "en");
    const catName = sol.category ? pick(sol.category, "name", isHi ? "hi" : "en") : "Software Solution";
    const feats = Array.isArray(sol.featuresJson)
      ? sol.featuresJson.slice(0, 4).map((f) => (typeof f === "string" ? f : f?.[isHi ? "hi" : "en"] || f?.en)).filter(Boolean)
      : [];
    const reply = isHi
      ? `${solName} (${catName} कैटेगरी) — ${solTag}।\n\n${solSummary}${feats.length ? `\n• प्रमुख विशेषताएँ: ${feats.join(" • ")}` : ""}\n• मॉडल: सेटअप + मासिक सब्सक्रिप्शन + मेंटेनेंस सपोर्ट।`
      : `${solName} (${catName}) — ${solTag}.\n\n${solSummary}${feats.length ? `\n• Key Features: ${feats.join(" • ")}` : ""}\n• Pricing Model: One-time Setup + Affordable Monthly Subscription + Maintenance SLA.`;

    return {
      reply,
      topic: `solution:${sol.slug}`,
      demoProductSlug: sol.relatedProductSlug || undefined,
      links: [
        { label: isHi ? `${sol.nameEn} पेज खोलें` : `View ${sol.nameEn}`, to: `/solutions/${sol.slug}` },
        { label: isHi ? "डेमो / कोटेशन बुक करें" : "Request Demo / Quote", action: "demo", productSlug: sol.relatedProductSlug || undefined }
      ],
      suggestedFollowUps: isHi
        ? [`${sol.category?.nameEn || "इस कैटेगरी"} के अन्य सॉफ्टवेयर`, "सभी 500 सॉल्यूशंस देखें"]
        : [`More in ${sol.category?.nameEn || "this category"}`, "Browse all 500+ solutions"]
    };
  }

  if (catalogMatch.matchedCat && catalogMatch.bestCatScore >= 12) {
    const cat = catalogMatch.matchedCat;
    const catItems = await prisma.solutionItem.findMany({
      where: { categoryId: cat.id, isActive: true },
      orderBy: { sortOrder: "asc" },
      take: 5,
      select: { slug: true, nameEn: true, nameHi: true }
    });
    const catTitle = pick(cat, "name", isHi ? "hi" : "en");
    const listText = catItems.map((i) => `• ${pick(i, "name", isHi ? "hi" : "en")}`).join("\n");
    const reply = isHi
      ? `${catTitle} कैटेगरी में हमारे तैयार सॉफ्टवेयर समाधान:\n${listText}\n\nप्रत्येक सॉफ्टवेयर का अपना पूरा विवरण, फीचर्स, मॉड्यूल और प्राइसिंग पेज उपलब्ध है।`
      : `In our ${catTitle} category, Orbitex offers multiple ready & customizable platforms including:\n${listText}\n\nExplore the full category to view features, live workflow previews, and deployment plans.`;

    return {
      reply,
      topic: `solution-cat:${cat.slug}`,
      links: [
        { label: isHi ? `${catTitle} सॉल्यूशंस देखें` : `Explore ${catTitle}`, to: `/solutions?category=${cat.slug}` },
        ...(catItems[0] ? [{ label: catItems[0].nameEn, to: `/solutions/${catItems[0].slug}` }] : [])
      ],
      suggestedFollowUps: isHi
        ? ["सेटअप और मासिक शुल्क क्या है?", "डेमो बुक करें"]
        : ["Request a custom quote", "Browse all 50 categories"]
    };
  }

  // 3. Specificity-weighted match across all 22 mega-menu capabilities
  const matchedCap = findBestCapability(q);
  if (matchedCap) {
    const dbSrv = db.services.find((s) => s.slug === matchedCap.slug);
    const title = dbSrv ? pick(dbSrv, "title", isHi ? "hi" : "en") : isHi ? matchedCap.nameHi : matchedCap.nameEn;
    const summary = dbSrv ? pick(dbSrv, "summary", isHi ? "hi" : "en") : isHi ? matchedCap.summaryHi : matchedCap.summaryEn;
    const price = dbSrv?.startingPrice || matchedCap.price;
    const timeline = dbSrv?.timelineText || matchedCap.timeline;

    const reply = wantsPrice
      ? isHi
        ? `${title}: ${summary}\n\n• शुरुआती लागत: ${price}\n• डिलीवरी समय: ${timeline}\n• वेबसाइट पैकेज विकल्प: Business Launch (₹14,999) और Growth Platform + Admin CMS (₹29,999)।\n\nआप Cost Estimator से तुरंत अपने मॉड्यूल चुनकर सटीक बजट भी देख सकते हैं।`
        : `${title}: ${summary}\n\n• Starting Investment: ${price}\n• Delivery Timeline: ${timeline}\n• Packaged Options: Business Launch (₹14,999) · Growth Platform + Admin CMS (₹29,999).\n\nYou can also calculate an itemized scope inside our interactive Cost Estimator.`
      : isHi
        ? `${title}: ${summary}\n\n• शुरुआती लागत: ${price}\n• डिलीवरी समय: ${timeline}\n\nआप लागत अनुमान टूल (Cost Estimator) से तुरंत सटीक बजट भी निकाल सकते हैं।`
        : `${title}: ${summary}\n\n• Starting Investment: ${price}\n• Delivery Timeline: ${timeline}\n\nYou can also customize scope and calculate an instant quote inside our Project Cost Estimator.`;

    return {
      reply,
      topic: `service:${matchedCap.slug}`,
      links: [
        { label: isHi ? `${title} विवरण` : `Explore ${title}`, to: matchedCap.to },
        { label: isHi ? (wantsPrice ? "प्राइसिंग प्लान्स" : "कॉस्ट एस्टीमेटर खोलें") : (wantsPrice ? "Compare Pricing" : "Run Cost Estimator"), to: wantsPrice ? "/pricing" : "/contact?tab=estimator" }
      ],
      suggestedFollowUps: isHi
        ? ["Growth Platform पैकेज में क्या मिलता है?", "कॉल बुक करनी है"]
        : ["What is included in Growth Platform?", "Book a 20-min technical call"]
    };
  }

  // 3.5 Growth Tools (ROI Calculator, Cost Estimator, Free Business Audit)
  if (includesAny(q, ["roi", "calculator", "audit", "tools", "score", "readiness", "cost estimator", "ऑडिट", "कैलकुलेटर"])) {
    const reply = isHi
      ? "ऑर्बिटेक्स पर 3 मुफ़्त इंटरैक्टिव बिज़नेस टूल्स उपलब्ध हैं:\n1. ROI कैलकुलेटर: हर महीने बचे समय और राजस्व लाभ की गणना।\n2. प्रोजेक्ट कॉस्ट एस्टीमेटर: मॉड्यूल चुनकर तुरंत बजट व समय सीमा देखें।\n3. मुफ़्त बिज़नेस डिजिटल ऑडिट: 8 प्रश्नों से तुरंत 0–100 डिजिटल स्कोर और सुधार सुझाव प्राप्त करें।"
      : "Orbitex includes 3 interactive planning tools:\n1. ROI Calculator: calculates monthly operational hours saved and revenue impact.\n2. Project Cost Estimator: pick project type & modules for instant range + timeline.\n3. Free Business Digital Audit: 8-point check generating an instant 0–100 readiness score & actionable recommendations.";

    return {
      reply,
      topic: "growth-tools",
      links: [
        { label: isHi ? "मुफ़्त ऑडिट शुरू करें" : "Start Free Business Audit", to: "/contact?tab=audit" },
        { label: isHi ? "कॉस्ट एस्टीमेटर" : "Open Cost Estimator", to: "/contact?tab=estimator" }
      ],
      suggestedFollowUps: isHi
        ? ["वेबसाइट पैकेज की कीमत बताएं", "परामर्श कॉल बुक करें"]
        : ["Show transparent pricing plans", "Book a consultation call"]
    };
  }

  // 4. Specific Industry match across all 12 industries
  const matchedInd = INDUSTRIES_KB.find((ind) => q.includes(ind.id) || includesAny(q, ind.keywords));
  if (matchedInd) {
    const title = isHi ? matchedInd.nameHi : matchedInd.nameEn;
    const reply = isHi
      ? `${title} उद्योग समाधान: ${matchedInd.summaryEn} हम 4-चरणीय ऑनबोर्डिंग प्रक्रिया के साथ आपकी कार्यप्रणाली के अनुसार इसे कस्टमाइज़ करते हैं।`
      : `Orbitex for ${title}: ${matchedInd.summaryEn} We provide role-based workflows for customers, staff, and management plus optional bilingual EN/HI UI.`;

    return {
      reply,
      topic: `industry:${matchedInd.id}`,
      links: [
        { label: isHi ? `${title} सॉल्यूशन देखें` : `${title} Playbook`, to: `/solutions/${matchedInd.id}` },
        { label: isHi ? "फ्री बिज़नेस ऑडिट" : "Run Free Audit", to: "/contact?tab=audit" }
      ],
      suggestedFollowUps: isHi
        ? ["फ्री बिज़नेस ऑडिट कैसे काम करता है?", "कुल खर्च कितना होगा?"]
        : ["How does the Free Business Audit work?", "Estimate cost for this industry"]
    };
  }

  // 5. Internship, Hiring, Cohort, Stipend & Training
  if (includesAny(q, ["intern", "internship", "training", "cohort", "stipend", "fresher", "student", "career", "apply", "इंटर्नशिप", "ट्रेनिंग", "स्टाइपेंड"])) {
    const cohortLines = db.internships.map(
      (prog) =>
        `• ${pick(prog, "title", isHi ? "hi" : "en")} (${prog.duration} · ${prog.mode} — ${prog.stipendInfo})`
    );
    const reply = isHi
      ? `ऑर्बिटेक्स में प्रैक्टिकल कोड रिव्यू और प्रकाशित मूल्यांकन मानकों (Rubric) पर आधारित इंटर्नशिप कोहोर्ट्स खुले हैं:\n${cohortLines.join("\n")}\n\nआप सीधे Internship पेज से ऑनलाइन आवेदन कर सकते हैं।`
      : `Orbitex offers practical mentorship cohorts evaluated on published weekly rubrics:\n${cohortLines.join("\n")}\n\nCandidates submit GitHub/portfolio links directly on our Internship page and receive transparent evaluation scores.`;

    return {
      reply,
      topic: "internships",
      links: [{ label: isHi ? "इंटर्नशिप के लिए आवेदन करें" : "View & Apply for Internships", to: "/internship" }],
      suggestedFollowUps: isHi
        ? ["मूल्यांकन मानदंड क्या हैं?", "ऑर्बिटेक्स टीम से मिलें"]
        : ["How are internship applicants evaluated?", "Meet the engineering team"]
    };
  }

  // 6. All Pricing Plans & Cost FAQ
  if (wantsPrice || includesAny(q, ["estimator", "budget", "affordable", "cheap", "expensive", "kharcha", "पैसा"])) {
    const planLines = db.pricingPlans.map(
      (pl) => `• ${pick(pl, "name", isHi ? "hi" : "en")}: ${pick(pl, "priceDisplay", isHi ? "hi" : "en")} (${pl.billingCycle})`
    );
    const reply = isHi
      ? `ऑर्बिटेक्स के पारदर्शी पैकेज (कोई छुपा शुल्क नहीं):\n${planLines.join("\n")}\n\nअपनी exact आवश्यकता के अनुसार सटीक बजट देखने के लिए Interactive Cost Estimator का उपयोग करें।`
      : `Here are Orbitex's transparent live plans (zero hidden charges):\n${planLines.join("\n")}\n\nNeed an itemized estimate? Try our interactive Project Cost Estimator or request a 20-minute scoping call.`;

    return {
      reply,
      topic: "pricing",
      links: [
        { label: isHi ? "प्राइसिंग व तुलना देखें" : "View Pricing & Matrix", to: "/pricing" },
        { label: isHi ? "कॉस्ट एस्टीमेटर" : "Cost Estimator", to: "/contact?tab=estimator" }
      ],
      suggestedFollowUps: isHi
        ? ["Growth Platform में क्या-क्या शामिल है?", "कस्टम सॉफ्टवेयर डेमो दिखाएं"]
        : ["What's inside Growth Platform + Admin CMS?", "Show RestaurantOS & SaaS pricing"]
    };
  }

  // 8. Portfolio & Case Studies
  if (includesAny(q, ["portfolio", "case study", "case studies", "project", "client work", "examples", "पोर्टफोलियो", "केस स्टडी"])) {
    const projLines = db.projects.map(
      (p) => `• ${pick(p, "title", isHi ? "hi" : "en")} (${p.category})`
    );
    const reply = isHi
      ? `हमारे प्रकाशित आर्किटेक्चर केस स्टडी और सिस्टम ब्लूप्रिंट:\n${projLines.join("\n")}\n\nप्रत्येक केस स्टडी में समस्या, तकनीकी समाधान और टेक-स्टैक विस्तार से दिया गया है।`
      : `Here are our published engineering case studies & real workflow breakdowns:\n${projLines.join("\n")}\n\nEach case study documents the business challenge, database/API architecture, and outcomes with zero fake metrics.`;

    return {
      reply,
      topic: "portfolio",
      links: [{ label: isHi ? "पोर्टफोलियो देखें" : "Explore Case Studies", to: "/portfolio" }],
      suggestedFollowUps: isHi
        ? ["SaaS प्रोडक्ट्स का डेमो दिखाएं", "आप कौन-सी टेक्नोलॉजी उपयोग करते हैं?"]
        : ["Book a live SaaS demo", "What tech stack does Orbitex use?"]
    };
  }

  // 9. All SaaS Products overview
  if (includesAny(q, ["saas", "product", "software suite", "ready software", "products", "प्रोडक्ट्स", "तैयार सॉफ्टवेयर"])) {
    const prodLines = db.products.map(
      (p) => `• ${pick(p, "name", isHi ? "hi" : "en")} (${p.category}): ${p.pricingSummary || p.statusLabel}`
    );
    const reply = isHi
      ? `ऑर्बिटेक्स के ${db.products.length} मुख्य तैयार (Ready-to-Deploy) SaaS प्लेटफ़ॉर्म:\n${prodLines.join("\n")}\n\nआप किसी भी सॉफ्टवेयर का लाइव सिम्युलेटर चला सकते हैं या पर्सनलाइज़्ड डेमो बुक कर सकते हैं।`
      : `Orbitex offers ${db.products.length} flagship industry-ready SaaS suites:\n${prodLines.join("\n")}\n\nYou can test live interactive workflow previews on our Products page or request a personalized walkthrough.`;

    return {
      reply,
      topic: "products",
      demoProductSlug: db.products[0]?.slug || "restaurantos",
      links: [
        { label: isHi ? "सभी SaaS प्रोडक्ट्स देखें" : "Explore All Products", to: "/products" },
        { label: isHi ? "लाइव डेमो बुक करें" : "Book Live Demo", action: "demo" }
      ],
      suggestedFollowUps: isHi
        ? ["RestaurantOS की जानकारी दें", "SalonOS कैसे काम करता है?"]
        : ["Tell me about RestaurantOS", "Tell me about SalonOS", "Tell me about Garage Pro"]
    };
  }

  // 10. All Services Overview
  if (includesAny(q, ["service", "services", "build", "what do you do", "capabilities", "offer", "सेवा", "क्या बनाते", "क्या करते"])) {
    const coreLines = db.services.map(
      (s) => `• ${pick(s, "title", isHi ? "hi" : "en")} (${s.startingPrice || "Custom"})`
    );
    const reply = isHi
      ? `ऑर्बिटेक्स मुख्यतः 5 इंजीनियरिंग स्तंभों और 22 विशेष तकनीकी क्षमताओं में काम करता है:\n${coreLines.join("\n")}\n\nइनमें Web, React Native/Flutter ऐप्स, Shopify/Ecommerce, API/KYC इंटीग्रेशन, SaaS और QA टेस्टिंग शामिल हैं।`
      : `Orbitex delivers end-to-end engineering across 5 core pillars and 22 specialized capabilities:\n${coreLines.join("\n")}\n\nWe cover Web, Flutter/React Native Mobile, Ecommerce/Shopify, UI/UX, Verification/Payment APIs, SaaS MVPs, and QA Testing.`;

    return {
      reply,
      topic: "services",
      links: [
        { label: isHi ? "सभी 22 सेवाएँ देखें" : "Explore All 22 Capabilities", to: "/services" },
        { label: isHi ? "सभी 12 उद्योग देखें" : "Explore 12 Industries", to: "/solutions" }
      ],
      suggestedFollowUps: isHi
        ? ["वेबसाइट डेवलपमेंट की कीमत?", "मोबाइल ऐप बनाने का समय?"]
        : ["Tell me about Mobile App Development", "How much does a website cost?"]
    };
  }

  // 11. Contact Info, Phone, WhatsApp, Email, Address, Working Hours
  if (includesAny(q, ["phone", "number", "whatsapp", "email", "mail", "address", "location", "office", "hours", "timing", "नंबर", "पता", "ईमेल", "कहाँ", "ऑफिस"])) {
    const phone = db.settings.contact_phone || "+91 97583 98954";
    const email = db.settings.contact_email || "hello@orbitextechnologies.com";
    const hours = db.settings.working_hours || "Mon – Sat, 10:00 AM – 7:00 PM IST";
    const addr = isHi
      ? db.settings.office_address_hi || db.settings.office_address_en || "Noida / Remote Pan-India"
      : db.settings.office_address_en || "Tech Innovation Hub, Sector 62, Noida / Remote Pan-India";

    const reply = isHi
      ? `ऑर्बिटेक्स संपर्क विवरण:\n• फ़ोन / WhatsApp: ${phone}\n• ईमेल: ${email}\n• कार्य समय: ${hours}\n• ऑफिस: ${addr}\n\nआप नीचे 'Request Callback' दबाकर सीधे कॉल अनुरोध भी भेज सकते हैं।`
      : `Direct Orbitex contact channels:\n• Phone / WhatsApp: ${phone}\n• Email: ${email}\n• Working Hours: ${hours}\n• Office: ${addr}\n\nYou can also tap 'Request Callback' right below and our specialist desk will reach out shortly.`;

    return {
      reply,
      topic: "contact-info",
      links: [
        { label: isHi ? "कॉलबैक फॉर्म खोलें" : "Request Callback Now", action: "callback" },
        { label: isHi ? "Contact पेज देखें" : "Go to Contact Desk", to: "/contact" }
      ],
      suggestedFollowUps: isHi ? ["परामर्श मीटिंग बुक करें"] : ["Schedule a 20-minute consultation"]
    };
  }

  // 12. Team, Founder & About Company
  if (includesAny(q, ["team", "founder", "manish kumar patel", "manish patel", "manish", "mani patel", "about", "what is orbitex", "who are you", "company", "who built", "trust", "fake", "ऑर्बिटेक्स क्या है", "टीम", "कंपनी", "संस्थापक", "कौन"])) {
    const memberNames = db.team.map((m) => `${m.name} (${pick(m, "role", isHi ? "hi" : "en")})`);
    const reply = isHi
      ? `ऑर्बिटेक्स टेक्नोलॉजीज की स्थापना **Manish Kumar Patel** (Founder & Principal Systems Architect) द्वारा की गई है। हम 50+ कैटेगरी में 500+ सॉफ्टवेयर सॉल्यूशंस, कस्टम वेबसाइट्स और CRM ऑटोमेशन बनाते हैं—बिना किसी नकली आँकड़े के।\n\nनेतृत्व व प्रमुख डेस्क: ${memberNames.join(" • ")}.`
      : `Orbitex Technologies is founded by **Manish Kumar Patel** (Founder & Principal Systems Architect), delivering 500+ software solutions across 50 business categories alongside custom SaaS and CRM automation—with zero fabricated metrics.\n\nLeadership & Desks: ${memberNames.join(" • ")}.`;

    return {
      reply,
      topic: "about-team",
      links: [
        { label: isHi ? "टीम देखें" : "Meet the Team", to: "/team" },
        { label: isHi ? "कंपनी के बारे में" : "About Orbitex", to: "/about" }
      ],
      suggestedFollowUps: isHi
        ? ["ऑर्बिटेक्स कौन-सी तकनीक उपयोग करता है?", "इंटर्नशिप कोहोर्ट देखें"]
        : ["What security & tech stack does Orbitex use?", "Are internships open right now?"]
    };
  }

  // 13. Security & Login fallback if not caught in step 2.5
  if (includesAny(q, ["admin", "login", "security", "hindi", "language", "सुरक्षा", "हिंदी", "लॉगिन"])) {
    const reply = isHi
      ? `ऑर्बिटेक्स प्लेटफ़ॉर्म में httpOnly JWT सुरक्षा, bcrypt पासवर्ड, 4-स्तरीय RBAC एडमिन पोर्टल, EN | हिं द्विभाषी सपोर्ट और 5 एंटरप्राइज़ थीम्स पहले से शामिल हैं।`
      : `Orbitex features httpOnly JWT session cookies, bcrypt password hashing, a 4-tier RBAC Partner/Admin portal, instant EN | HI bilingual switching, and 5 Theme Studio presets.`;

    return {
      reply,
      topic: "architecture",
      links: [
        { label: isHi ? "एडमिन / पार्टनर पोर्टल" : "Partner / Admin Portal", to: "/admin/login" },
        { label: isHi ? "प्राइवेसी व सुरक्षा नीति" : "Security & Privacy", to: "/privacy-policy" }
      ],
      suggestedFollowUps: isHi
        ? ["क्या मेरी वेबसाइट में Admin CMS मिलेगा?", "कस्टम सॉफ्टवेयर बनवाना है"]
        : ["Does Growth Platform include Admin CMS?", "Explore Custom Software & SaaS"]
    };
  }

  // 14. Consultation, Meeting Booking, Demo Intent or Onboarding Steps
  if (wantsDemo || wantsBook || includesAny(q, ["process", "step", "how it works", "start", "kickoff", "कैसे शुरू", "प्रक्रिया"])) {
    if (wantsDemo && !wantsBook) {
      return {
        reply: isHi
          ? "आप तुरंत लाइव डेमो बुक कर सकते हैं! हमारे पास RestaurantOS, SalonOS, Garage Pro और CoachingOS के इंटरैक्टिव वॉकथ्रू उपलब्ध हैं।"
          : "We offer guided live walkthroughs and interactive previews for RestaurantOS, SalonOS, Garage Pro, CoachingOS, and custom CRM systems. Tap 'Book SaaS Demo' below to pick a product and time!",
        topic: "book-demo",
        demoProductSlug: db.products[0]?.slug || "restaurantos",
        links: [
          { label: isHi ? "अभी डेमो बुक करें" : "Book SaaS Demo", action: "demo" },
          { label: isHi ? "प्रोडक्ट्स पेज" : "View Products", to: "/products" }
        ],
        suggestedFollowUps: isHi
          ? ["प्राइसिंग प्लान्स दिखाएं", "प्रोजेक्ट कैसे शुरू करें?"]
          : ["Show SaaS subscription pricing", "How does project onboarding work?"]
      };
    }

    const reply = isHi
      ? "ऑर्बिटेक्स के साथ काम शुरू करने के 4 स्पष्ट चरण:\n1. अपनी प्रोजेक्ट आवश्यकता या कॉस्ट एस्टीमेटर भेजें।\n2. टेक्निकल एनालिस्ट के साथ मुफ़्त 20-मिनट कॉल पर API व स्कोप तय करें।\n3. फिक्स्ड प्रोजेक्ट, रेडी SaaS या मासिक प्लान चुनें।\n4. लाइव स्टेजिंग लिंक और ट्रेनिंग के साथ तेज़ डिलीवरी पाएं।"
      : "You can schedule a focused 20-minute strategy consultation directly, or start in 4 transparent steps:\n1. Post your project scope or run the Cost Estimator.\n2. Map workflows & schema on a discovery call.\n3. Pick fixed milestone build, SaaS plan, or retainer.\n4. Launch with live staging previews and staff onboarding.";

    return {
      reply,
      topic: "consultation",
      links: [
        { label: isHi ? "मीटिंग शेड्यूल करें" : "Schedule Consultation", to: "/contact?tab=meeting" },
        { label: isHi ? "कॉलबैक अनुरोध भेजें" : "Request Callback", action: "callback" }
      ],
      suggestedFollowUps: isHi
        ? ["संपर्क नंबर व ऑफिस समय बताएं", "प्राइसिंग देखें"]
        : ["Share your direct phone & hours", "Show transparent pricing plans"]
    };
  }

  // 15. Blog & Playbooks
  if (includesAny(q, ["blog", "article", "guide", "read", "insight", "ब्लॉग", "लेख"])) {
    const titles = db.posts.slice(0, 3).map((b) => `• ${pick(b, "title", isHi ? "hi" : "en")} (${b.readMinutes} min)`);
    const reply = isHi
      ? `हमारे ताज़ा टेक्नोलॉजी और ग्रोथ गाइड लेख:\n${titles.join("\n")}\n\nआप Blog पेज पर विषय-वार सभी लेख पढ़ सकते हैं।`
      : `Recent Orbitex Insights & Engineering Playbooks:\n${titles.join("\n")}\n\nRead full articles with topic search on our Blog page.`;

    return {
      reply,
      topic: "blog",
      links: [{ label: isHi ? "ब्लॉग पढ़ें" : "Open Blog & Playbooks", to: "/blog" }]
    };
  }

  // 16. Helpful, honest fallback grounded cleanly in real Orbitex capabilities
  return {
    reply: isHi
      ? "मैं ऑर्बिटेक्स टेक्नोलॉजीज से जुड़े हर प्रश्न का सटीक उत्तर दे सकता हूँ—जैसे हमारी 22 वेब/मोबाइल/AI सेवाएँ, SaaS प्रोडक्ट्स (RestaurantOS, SalonOS, Garage Pro, CoachingOS), पैकेज कीमतें (₹14,999 से), 12 उद्योग समाधान, इंटर्नशिप, ROI टूल या कॉलबैक बुकिंग। कृपया अपना विषय या प्रश्न थोड़ा स्पष्ट लिखें या नीचे दिए विकल्पों में से चुनें।"
      : "I'm trained on every detail of the Orbitex platform—including our 22 engineering services, SaaS suites (RestaurantOS, SalonOS, Garage Pro, CoachingOS), pricing packages (starting ₹14,999), 12 industry playbooks, internships, ROI/Audit tools, and contact channels. Ask about any specific service, industry, or product below!",
    topic: "clarify",
    links: [
      { label: isHi ? "सभी सेवाएँ देखें" : "All 22 Services", to: "/services" },
      { label: isHi ? "SaaS प्रोडक्ट्स" : "SaaS Products", to: "/products" },
      { label: isHi ? "कॉलबैक माँगें" : "Request Callback", action: "callback" }
    ],
    suggestedFollowUps: isHi
      ? ["RestaurantOS की कीमत क्या है?", "वेबसाइट और ई-कॉमर्स की लागत?", "इंटर्नशिप कैसे जॉइन करें?"]
      : ["What does RestaurantOS include?", "How much does a Growth Platform website cost?", "Tell me about internships"]
  };
}
