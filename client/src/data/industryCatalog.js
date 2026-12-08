import { INDUSTRIES_MEGA_GRID } from "./megaMenuData.js";

export const INDUSTRY_IMAGES = {
  fintech: "/images/service-growth.jpg",
  healthcare: "/images/about-team-workspace.jpg",
  education: "/images/product-coachingos.jpg",
  ecommerce: "/images/service-web.jpg",
  insurance: "/images/service-automation.jpg",
  "real-estate": "/images/about-team-workspace.jpg",
  agritech: "/images/service-automation.jpg",
  automobile: "/images/product-garagepro.jpg",
  media: "/images/product-salonos.jpg",
  logistics: "/images/service-automation.jpg",
  security: "/images/dark-code-desk.jpg",
  food: "/images/product-restaurantos.jpg"
};

const INDUSTRY_ENRICHMENTS = {
  fintech: {
    overviewEn: "We engineer compliant ledger portals, verification pipelines, GST-ready billing workflows, and RBAC-controlled financial CRM systems designed for clear reconciliation.",
    overviewHi: "हम फाइनेंस और फिनटेक टीमों के लिए सुरक्षित लेज़र पोर्टल, सत्यापन पाइपलाइन, GST-तैयार बिलिंग और भूमिका-आधारित वित्तीय CRM तैयार करते हैं।",
    relatedProductSlug: null,
    modules: [
      { icon: "SearchCheck", titleEn: "KYC & Verification API", titleHi: "KYC व डॉक्यूमेंट वेरिफिकेशन", descEn: "Structured document verification checks prior to onboarding.", descHi: "ऑनबोर्डिंग से पहले दस्तावेज़ सत्यापन वर्कफ़्लो।" },
      { icon: "BadgeIndianRupee", titleEn: "Ledger & GST Reconciliation", titleHi: "लेज़र और GST मिलान", descEn: "Relational MySQL tracking for invoices, settlements, and dues.", descHi: "इनवॉइस, सेटलमेंट और बकाया का सटीक हिसाब।" },
      { icon: "ShieldCheck", titleEn: "4-Tier RBAC Governance", titleHi: "RBAC सुरक्षा नियंत्रण", descEn: "Strict role isolation separating viewer, finance desk, and super admin.", descHi: "हर स्टाफ भूमिका के लिए अलग डेटा एक्सेस अनुमति।" },
      { icon: "FileCode2", titleEn: "Immutable Audit Trails", titleHi: "स्थायी ऑडिट लॉग", descEn: "Every sensitive update captures actor ID, timestamp, and IP.", descHi: "हर बदलाव का यूज़र, समय और IP सहित स्थायी लॉग।" },
      { icon: "TrendingUp", titleEn: "Pipeline & Advisory CRM", titleHi: "सलाहकार लीड CRM", descEn: "Convert website calculator leads directly into advisor follow-ups.", descHi: "कैलकुलेटर और फॉर्म से आई लीड्स का सीधा फॉलो-अप।" },
      { icon: "Lock", titleEn: "Session & Cookie Security", titleHi: "सेशन व कुकी सुरक्षा", descEn: "httpOnly JWT auth, rate-limited logins, and strict schema validation.", descHi: "एन्क्रिप्टेड सेशन कुकी और सख्त API सुरक्षा।" }
    ],
    roles: [
      { key: "customer", labelEn: "Client / Applicant", labelHi: "ग्राहक पोर्टल", summaryEn: "Submits KYC verification forms, tracks settlement receipts, and downloads GST invoices transparently.", itemsEn: ["Guided digital verification", "Live application status tracker", "Instant PDF billing receipts"] },
      { key: "staff", labelEn: "Finance / Operations Desk", labelHi: "ऑपरेशंस डेस्क", summaryEn: "Reviews pending verifications, reconciles entries, and resolves flags with full audit logging.", itemsEn: ["Pending approval queue", "One-click audit export CSV", "Assigned follow-up tasks"] },
      { key: "owner", labelEn: "Leadership & Compliance", labelHi: "प्रबंधन व ऑडिट", summaryEn: "Monitors live liquidity pipelines, audit logs, staff permissions, and monthly reconciliation.", itemsEn: ["Executive revenue telemetry", "Role permission management", "Complete action audit history"] }
    ]
  },
  healthcare: {
    overviewEn: "Replace paper clinic registers and missed follow-ups with structured appointment queues, digital visit summaries, and automated patient reminders.",
    overviewHi: "कागज़ी क्लिनिक रजिस्टर की जगह स्मार्ट अपॉइंटमेंट कतार, डिजिटल विज़िट सारांश और ऑटोमेटेड मरीज़ रिमाइंडर सिस्टम अपनाएं।",
    relatedProductSlug: null,
    modules: [
      { icon: "Clock", titleEn: "Slot & Queue Scheduling", titleHi: "डॉक्टर स्लॉट व कतार प्रबंधन", descEn: "Conflict-free time slots by specialist, clinic branch, and session type.", descHi: "ब्रांच और डॉक्टर के अनुसार बिना ओवरलैप समय बुकिंग।" },
      { icon: "Heart", titleEn: "Patient CRM & History", titleHi: "पेशेंट CRM व इतिहास", descEn: "Centralized record of visits, phone contacts, and follow-up dates.", descHi: "पिछली विज़िट, संपर्क और फॉलो-अप तारीख का एकीकृत रिकॉर्ड।" },
      { icon: "Smartphone", titleEn: "Automated Visit Alerts", titleHi: "ऑटोमेटेड रिमाइंडर", descEn: "Scheduled reminders before follow-up visits reduce missed appointments.", descHi: "फॉलो-अप विज़िट से पहले समय पर रिमाइंडर संदेश।" },
      { icon: "CreditCard", titleEn: "Consultation & Lab Billing", titleHi: "कंसल्टेशन और लैब बिलिंग", descEn: "Clean itemized digital receipts synced to daily cash & UPI totals.", descHi: "नकद, UPI और कार्ड मिलान के साथ डिजिटल बिलिंग।" }
    ]
  },
  education: {
    overviewEn: "Built around Orbitex CoachingOS — unifying student admissions, batch timetables, fee installment tracking, attendance logs, and test scorecards.",
    overviewHi: "CoachingOS पर आधारित शिक्षा प्लेटफ़ॉर्म—प्रवेश पूछताछ, बैच टाइमटेबल, फीस किस्त अलर्ट, उपस्थिति और टेस्ट रिपोर्ट सब एक जगह।",
    relatedProductSlug: "coachingos"
  },
  ecommerce: {
    overviewEn: "End-to-end digital retail systems connecting responsive catalogs, Shopify or custom checkouts, inventory alerts, and post-sale customer CRM.",
    overviewHi: "कैटलॉग, ऑनलाइन चेकआउट, इन्वेंटरी अलर्ट और दोबारा खरीदारी CRM को जोड़ने वाला संपूर्ण ई-कॉमर्स सिस्टम।",
    relatedProductSlug: null
  },
  automobile: {
    overviewEn: "Powered by Orbitex Garage Pro — replacing lost paper job cards with bay status boards, spare parts inventory deduction, and periodic service reminders.",
    overviewHi: "Garage Pro द्वारा संचालित—डिजिटल जॉब कार्ड, स्पेयर पार्ट्स स्टॉक, इनवॉइसिंग और नियमित सर्विस अलर्ट सिस्टम।",
    relatedProductSlug: "garage-pro"
  },
  media: {
    overviewEn: "Powered by Orbitex SalonOS & Media Portals — conflict-free staff booking calendars, prepaid packages, automated commission splits, and asset showcases.",
    overviewHi: "SalonOS और स्टूडियो पोर्टल—स्टाइलिस्ट/स्टूडियो स्लॉट बुकिंग, मेंबरशिप पैकेज, कमीशन गणना और पोर्टफोलियो शोकेस।",
    relatedProductSlug: "salonos"
  },
  food: {
    overviewEn: "Powered by Orbitex RestaurantOS — live table & KOT kitchen sync, contactless QR menu ordering, GST counter billing, and direct delivery workflows.",
    overviewHi: "RestaurantOS द्वारा संचालित—टेबल व किचन KOT सिंक, QR डिजिटल मेनू, GST बिलिंग और डायरेक्ट ऑर्डर सिस्टम।",
    relatedProductSlug: "restaurantos"
  }
};

function buildDefaultModules(ind) {
  return [
    { icon: ind.icon, titleEn: `${ind.labelEn} Core Portal`, titleHi: `${ind.labelHi} मुख्य पोर्टल`, descEn: ind.pointsEn[0], descHi: ind.pointsHi[0] },
    { icon: "Workflow", titleEn: "Automated Workflow Engine", titleHi: "ऑटोमेटेड वर्कफ़्लो", descEn: ind.pointsEn[1], descHi: ind.pointsHi[1] },
    { icon: "TrendingUp", titleEn: "CRM & Lead Analytics", titleHi: "CRM व ग्रोथ रिपोर्ट", descEn: ind.pointsEn[2], descHi: ind.pointsHi[2] },
    { icon: "Globe", titleEn: "English + Hindi Interface", titleHi: "अंग्रेजी + हिंदी UI", descEn: "Seamless bilingual navigation built for staff and local customers.", descHi: "ग्राहकों और टीम दोनों के लिए आसान द्विभाषी उपयोग।" },
    { icon: "ShieldCheck", titleEn: "RBAC & Data Security", titleHi: "RBAC सुरक्षा व अनुमतियाँ", descEn: "Protect sensitive customer, stock, and billing records by user role.", descHi: "भूमिका-आधारित डेटा सुरक्षा और पूर्ण ऑडिट लॉग।" },
    { icon: "Headphones", titleEn: "Training & Ongoing Support", titleHi: "स्टाफ ट्रेनिंग व सहायता", descEn: "Guided onboarding, video walkthroughs, and maintainable architecture.", descHi: "स्टाफ प्रशिक्षण और लॉन्च के बाद तकनीकी सहायता।" }
  ];
}

function buildDefaultRoles(ind) {
  return [
    {
      key: "customer",
      labelEn: "End Customer",
      labelHi: "ग्राहक अनुभव",
      summaryEn: `Customers browse offerings, submit structured ${ind.labelEn.toLowerCase()} inquiries or bookings, and receive clear status updates.`,
      itemsEn: ["Mobile-first responsive portal", "2-tap inquiry or booking flow", "Clear status & receipt confirmation"]
    },
    {
      key: "staff",
      labelEn: "Operations Staff",
      labelHi: "ऑपरेशंस टीम",
      summaryEn: `Day-to-day teams manage live ${ind.labelEn.toLowerCase()} queues, customer notes, and schedules without chasing paper slips.`,
      itemsEn: ["Clean daily priority board", "One-click stage updates", "Follow-up task reminders"]
    },
    {
      key: "owner",
      labelEn: "Owner & Management",
      labelHi: "प्रबंधन व ओनर",
      summaryEn: "Leadership tracks pipeline revenue, conversion rates, staff accountability, and CSV exports in real time.",
      itemsEn: ["Real-time KPI & revenue dashboard", "RBAC staff permission control", "Immutable audit trail visibility"]
    }
  ];
}

export function getIndustryBlueprint(slug) {
  const base = INDUSTRIES_MEGA_GRID.find((i) => i.id === slug);
  if (!base) return null;

  const extra = INDUSTRY_ENRICHMENTS[slug] || {};
  const comparison = [
    { beforeEn: base.painEn, afterEn: `${base.stackEn} unified in one platform` },
    { beforeEn: "Inquiries scattered across chats and verbal phone calls", afterEn: "Every inquiry tracked with owner assignment and follow-up dates" },
    { beforeEn: "Delayed end-of-month manual reconciliation", afterEn: "Live database reporting and one-click CSV exports" },
    { beforeEn: "Unclear staff permissions and zero audit trail", afterEn: "4-tier RBAC roles with logged admin activity history" }
  ];

  const faqs = [
    {
      qEn: `Can Orbitex customize this ${base.labelEn} solution for our exact workflow?`,
      qHi: `क्या ऑर्बिटेक्स इस ${base.labelHi} समाधान को हमारी कार्यप्रणाली के अनुसार कस्टमाइज़ कर सकता है?`,
      aEn: `Yes. Every module inside our ${base.labelEn} stack can be adapted to your branch count, billing format, and approval stages.`,
      aHi: `हाँ। हमारी ${base.labelHi} प्रणाली को आपकी शाखाओं, बिलिंग नियमों और कार्यप्रणाली के अनुसार ढाला जाता है।`
    },
    {
      qEn: "Can we preview a live interactive flow before committing?",
      qHi: "क्या शुरुआत करने से पहले लाइव डेमो देख सकते हैं?",
      aEn: "Yes. Book a 20-minute walkthrough or test our live interactive product demos directly from this page.",
      aHi: "बिल्कुल। आप इस पेज से लाइव प्रिव्यू टेस्ट कर सकते हैं या 20-मिनट का परामर्श बुक कर सकते हैं।"
    },
    {
      qEn: "Does the platform work cleanly in Hindi as well as English?",
      qHi: "क्या यह प्लेटफ़ॉर्म हिंदी और अंग्रेजी दोनों भाषाओं में चलता है?",
      aEn: "Yes. Both public customer journeys and interfaces support bilingual switching cleanly.",
      aHi: "हाँ। पूरा प्लेटफ़ॉर्म सहज अंग्रेजी और हिंदी विकल्पों के साथ उपलब्ध है।"
    }
  ];

  return {
    ...base,
    image: INDUSTRY_IMAGES[base.id] || "/images/service-automation.jpg",
    overviewEn: extra.overviewEn || base.painEn,
    overviewHi: extra.overviewHi || base.painHi,
    comparison,
    modules: extra.modules || buildDefaultModules(base),
    roles: extra.roles || buildDefaultRoles(base),
    relatedProductSlug: extra.relatedProductSlug || null,
    faqs,
    siblings: INDUSTRIES_MEGA_GRID.filter((i) => i.id !== base.id).slice(0, 6)
  };
}
