import { SERVICE_MEGA_COLUMNS } from "./megaMenuData.js";

const CATEGORY_DEFAULTS = {
  DEVELOPMENT: {
    image: "/images/dark-code-desk.jpg",
    timeline: "3–7 Weeks",
    startingPrice: "From ₹14,999",
    stack: [
      { layerEn: "Frontend Layer", layerHi: "फ्रंटएंड लेयर", tech: "React / React Native / Flutter", detailEn: "Responsive dark & light interfaces with strict state predictability.", detailHi: "डार्क और लाइट सपोर्ट के साथ तेज़ और रिस्पॉन्सिव UI।" },
      { layerEn: "API & Services", layerHi: "API व बैकएंड", tech: "Node.js + Express + Zod", detailEn: "Schema-validated REST endpoints with rate limiting and tracing IDs.", detailHi: "Zod-वैलिडेटेड सुरक्षित REST APIs और रेट-लिमिट सुरक्षा।" },
      { layerEn: "Database & ORM", layerHi: "डेटाबेस व सुरक्षा", tech: "MySQL + Prisma ORM", detailEn: "Normalized relational schema with foreign keys and indexed queries.", detailHi: "रिलेशनल MySQL डेटाबेस और एन्क्रिप्टेड सेशन कुकीज़।" },
      { layerEn: "Security & Ops", layerHi: "ऑप्स व होस्टिंग", tech: "httpOnly JWT · RBAC · Audit Log", detailEn: "Role-gated administrative routes and immutable action logs.", detailHi: "भूमिका-आधारित अनुमतियाँ और पूर्ण ऑडिट लॉग।" }
    ],
    roadmap: [
      { phase: "01", titleEn: "Scope & Architecture", titleHi: "योजना व आर्किटेक्चर", timeEn: "Week 1", descEn: "Audit daily workflows, finalize data schema, and approve interactive wireframes.", descHi: "कार्यप्रणाली समझना, डेटाबेस स्ट्रक्चर और वायरफ्रेम तय करना।" },
      { phase: "02", titleEn: "Core Engineering", titleHi: "मुख्य निर्माण", timeEn: "Weeks 2–4", descEn: "Build UI screens, API integrations, CRM hooks, and role-based dashboards.", descHi: "फ्रंटएंड स्क्रीन, API कनेक्शन और एडमिन कंट्रोल तैयार करना।" },
      { phase: "03", titleEn: "QA & Security Review", titleHi: "QA और सुरक्षा जांच", timeEn: "Week 5", descEn: "Test edge cases, responsive breakpoints, validation rules, and load speed.", descHi: "मोबाइल रिस्पॉन्सिवनेस, फॉर्म सुरक्षा और डेटाबेस टेस्टिंग।" },
      { phase: "04", titleEn: "Launch & Training", titleHi: "लॉन्च व प्रशिक्षण", timeEn: "Go-Live", descEn: "Production deployment, staff walkthrough session, and documented handover.", descHi: "लाइव डिप्लॉयमेंट, टीम ट्रेनिंग और तकनीकी डॉक्यूमेंटेशन।" }
    ],
    faqs: [
      { qEn: "Do we get full ownership of our codebase and database?", qHi: "क्या हमें कोड और डेटाबेस का पूरा स्वामित्व मिलेगा?", aEn: "Yes. All custom deliverables, schemas, and repositories belong to your business under the agreed scope.", aHi: "हाँ। आपके प्रोजेक्ट के लिए तैयार कस्टम कोडबेस और MySQL डेटाबेस का पूरा स्वामित्व आपका रहता है।" },
      { qEn: "Can our website or software support both English and Hindi?", qHi: "क्या सिस्टम अंग्रेजी और हिंदी दोनों भाषाओं में चल सकता है?", aEn: "Yes. Orbitex builds database-backed EN/HI bilingual interfaces without breaking layouts.", aHi: "हाँ। ऑर्बिटेक्स द्विभाषी (अंग्रेजी + हिंदी) इंटरफ़ेस के साथ प्रोजेक्ट तैयार करता है।" },
      { qEn: "Can we start with Phase 1 and scale modules later?", qHi: "क्या हम पहले मुख्य मॉड्यूल शुरू करके बाद में नए फीचर जोड़ सकते हैं?", aEn: "Yes. Modular architecture lets you launch core workflows first and plug in automation or mobile apps later.", aHi: "बिल्कुल। मॉड्यूलर डिज़ाइन के कारण आप पहले जरूरी मॉड्यूल लॉन्च कर सकते हैं और बाद में विस्तार कर सकते हैं।" },
      { qEn: "How do post-launch updates and backups work?", qHi: "लॉन्च के बाद अपडेट और डेटा बैकअप कैसे संभाले जाते हैं?", aEn: "You get an Admin CMS panel for daily content edits, plus optional SLA maintenance for code and database backups.", aHi: "रोज़ाना के बदलाव के लिए एडमिन पैनल मिलता है और वैकल्पिक मेंटेनेंस पैकेज में बैकअप व अपडेट शामिल हैं।" }
    ]
  },
  "DESIGN & ECOMMERCE": {
    image: "/images/service-web.jpg",
    timeline: "2–5 Weeks",
    startingPrice: "From ₹14,999",
    stack: [
      { layerEn: "Design System", layerHi: "डिज़ाइन सिस्टम", tech: "Figma + Tailwind CSS Tokens", detailEn: "Accessible typography, contrast-checked dark/light palettes, and motion polish.", detailHi: "सुस्पष्ट टाइपोग्राफी, डार्क/लाइट रंग और स्मूथ एनीमेशन।" },
      { layerEn: "Commerce / CMS", layerHi: "कॉमर्स / CMS इंजन", tech: "React / Shopify / WordPress", detailEn: "Fast catalog filtering, variant management, and easy non-technical editing.", detailHi: "आसान प्रोडक्ट प्रबंधन और बिना कोडिंग के कंटेंट एडिटिंग।" },
      { layerEn: "Payments & Leads", layerHi: "पेमेंट व लीड कैप्चर", tech: "Razorpay · UPI · Lead CRM", detailEn: "Seamless checkout connected directly to follow-up reminders.", detailHi: "सुरक्षित ऑनलाइन पेमेंट और WhatsApp/CRM लीड सिंक।" },
      { layerEn: "SEO & Speed", layerHi: "SEO व स्पीड", tech: "Semantic HTML · Meta · Sitemaps", detailEn: "Search-engine structured pages built for local and organic discovery.", detailHi: "Google खोज और मोबाइल स्पीड के लिए ऑप्टिमाइज़्ड संरचना।" }
    ],
    faqs: [
      { qEn: "Will our team be able to update products, banners, and prices easily?", qHi: "क्या हमारी टीम बिना डेवलपर के प्रोडक्ट और कीमतें अपडेट कर पाएगी?", aEn: "Yes. Every ecommerce and CMS build includes self-serve admin tools so daily updates take seconds.", aHi: "हाँ। हर साइट के साथ आसान एडमिन कंट्रोल मिलता है जिससे कीमतें और फोटो तुरंत बदले जा सकते हैं।" },
      { qEn: "Can you integrate Indian UPI, cards, and GST invoicing?", qHi: "क्या UPI, कार्ड पेमेंट और GST इनवॉइसिंग जोड़ी जा सकती है?", aEn: "Yes. We configure Razorpay/UPI gateways alongside GST-ready order summaries and automated notifications.", aHi: "हाँ। Razorpay/UPI पेमेंट और GST-अनुकूल ऑर्डर रसीद आसानी से जोड़ी जाती है।" },
      { qEn: "Do you redesign existing slow websites without losing SEO?", qHi: "क्या पुरानी वेबसाइट को बिना SEO नुकसान के नया रूप दिया जा सकता है?", aEn: "Yes. We map URL structures carefully and preserve search metadata while modernizing speed and UX.", aHi: "हाँ। पुराने URL और SEO डेटा को सुरक्षित रखते हुए पूरी साइट आधुनिक बनाई जाती है।" }
    ]
  },
  "TRENDING TECH": {
    image: "/images/service-growth.jpg",
    timeline: "3–8 Weeks",
    startingPrice: "Custom Scope",
    stack: [
      { layerEn: "Intelligent Core", layerHi: "स्मार्ट ऑटोमेशन कोर", tech: "APIs · Scoring Rules · Pipelines", detailEn: "Structured automation pipelines replacing slow manual verification or sorting.", detailHi: "मैन्युअल जांच व सॉर्टिंग की जगह सटीक डिजिटल पाइपलाइन।" },
      { layerEn: "SaaS & Multi-Tenancy", layerHi: "SaaS आर्किटेक्चर", tech: "React 19 + Node.js + Prisma", detailEn: "Clean tenant isolation, audit trails, and role-permission governance.", detailHi: "सुरक्षित डेटा आइसोलेशन और भूमिका-आधारित नियंत्रण।" },
      { layerEn: "Verification & QA", layerHi: "टेस्टिंग व सुरक्षा", tech: "Zod · Integration Suites · Logs", detailEn: "Automated API contract validation and strict payload sanitization.", detailHi: "सख्त डेटा वैलिडेशन और एंड-टू-एंड API टेस्टिंग।" },
      { layerEn: "Telemetry", layerHi: "रीयल-टाइम एनालिटिक्स", tech: "KPI Dashboards + CSV Export", detailEn: "Clear visibility into funnel conversion, system health, and response latency.", detailHi: "कन्वर्ज़न रेट, सिस्टम हेल्थ और CSV एक्सपोर्ट डैशबोर्ड।" }
    ],
    faqs: [
      { qEn: "How fast can you launch a working MVP for investor or pilot demos?", qHi: "पायलट या ग्राहक टेस्टिंग के लिए MVP कितनी जल्दी तैयार हो सकता है?", aEn: "Focused MVPs typically launch in 4–6 weeks using modular React, Express, and Prisma templates.", aHi: "एक स्पष्ट स्कोप वाला MVP आमतौर पर 4 से 6 सप्ताह में टेस्टिंग के लिए तैयार हो जाता है।" },
      { qEn: "Do you promise unrealistic AI claims?", qHi: "क्या आप अवास्तविक AI दावे करते हैं?", aEn: "Never. We implement transparent rule engines, verified APIs, and measurable analytics instead of black-box hype.", aHi: "नहीं। हम व्यावहारिक, जांच-योग्य और पारदर्शी तकनीक लागू करते हैं।" },
      { qEn: "Can you audit and test an existing application built by another vendor?", qHi: "क्या आप पहले से बने सॉफ्टवेयर का QA और सुरक्षा ऑडिट करते हैं?", aEn: "Yes. Our Software Testing & Audit engagement identifies broken validations, XSS/RBAC gaps, and UI bottlenecks.", aHi: "हाँ। हमारी QA टीम मौजूदा सिस्टम की सुरक्षा, API त्रुटियों और UI कमियों की पूरी रिपोर्ट देती है।" }
    ]
  },
  "ON-DEMAND SOLUTIONS": {
    image: "/images/service-automation.jpg",
    timeline: "2–6 Weeks",
    startingPrice: "From ₹18,000",
    stack: [
      { layerEn: "Customer Interface", layerHi: "कस्टमर इंटरफ़ेस", tech: "Mobile Web / App + QR / Maps", detailEn: "Fast ordering, wallet balance, booking slots, or trip itineraries in two taps.", detailHi: "सिर्फ कुछ टैप में ऑर्डर, वॉलेट या बुकिंग अनुभव।" },
      { layerEn: "Dispatch & Operator Desk", layerHi: "ऑपरेटर व स्टाफ डेस्क", tech: "Live Queues + KOT / Bay / Slot View", detailEn: "Real-time status transitions for kitchen, drivers, advisors, or staff counters.", detailHi: "स्टाफ, डिलीवरी या सर्विस काउंटर के लिए लाइव स्टेटस बोर्ड।" },
      { layerEn: "Billing & Wallet Ledger", layerHi: "बिलिंग व वॉलेट लेज़र", tech: "Transactional SQL + Receipts", detailEn: "ACID-compliant ledger math using relational MySQL transactions.", detailHi: "त्रुटिरहित लेनदेन के लिए MySQL ट्रांज़ैक्शन आधारित लेज़र।" },
      { layerEn: "Owner Command CRM", layerHi: "ओनर एनालिटिक्स CRM", tech: "Dashboards + Follow-Up Engine", detailEn: "Track repeat buyers, inquiry sources, and daily settlement totals cleanly.", detailHi: "दैनिक आय, दोहराव वाले ग्राहक और लीड स्रोतों का पूरा हिसाब।" }
    ],
    faqs: [
      { qEn: "Can on-demand apps connect to WhatsApp alerts for order or booking updates?", qHi: "क्या ऑर्डर और बुकिंग अपडेट सीधे WhatsApp पर जा सकते हैं?", aEn: "Yes. Booking confirmations, dispatch notifications, and payment links can trigger automated alerts.", aHi: "हाँ। ऑर्डर कन्फर्मेशन, स्टेटस बदलाव और पेमेंट लिंक स्वचालित रूप से भेजे जा सकते हैं।" },
      { qEn: "Is multi-branch or multi-outlet support built in?", qHi: "क्या एक से अधिक शाखाओं या आउटलेट का सपोर्ट मिलता है?", aEn: "Yes. Admin roles allow outlet-wise filtering alongside consolidated head-office reporting.", aHi: "हाँ। मल्टी-ब्रांच संचालन और एकीकृत हेड-ऑफिस रिपोर्ट दोनों संभव हैं।" }
    ]
  }
};

const CAPABILITY_OVERRIDES = {
  "website-development": {
    heroSummaryEn: "Fast, conversion-structured company websites, e-commerce storefronts, and web applications engineered for clarity inside the first 10 seconds.",
    heroSummaryHi: "तेज़, आधुनिक और कन्वर्ज़न-केंद्रित बिज़नेस वेबसाइट, ई-कॉमर्स और वेब एप्लिकेशन जो पहले 10 सेकंड में ग्राहक का भरोसा जीतें।",
    comparison: [
      { beforeEn: "Generic static brochure site with no inquiry tracking", afterEn: "Conversion architecture with interactive forms synced to CRM" },
      { beforeEn: "Broken mobile formatting and slow hero scripts", afterEn: "Mobile-first UI with sub-second navigation and clean animations" },
      { beforeEn: "Need developer intervention for every banner or price edit", afterEn: "Self-serve Admin CMS supporting English + Hindi updates" },
      { beforeEn: "Unclear CTA path causing visitor drop-off", afterEn: "Structured Demo, Audit, and Consultation booking funnels" }
    ],
    modules: [
      { icon: "Layout", titleEn: "First-10-Second Hero System", titleHi: "स्पष्ट हीरो आर्किटेक्चर", descEn: "Instant clarity on who you are, what benefit customers get, and how to book.", descHi: "आगंतुक को तुरंत समझ आता है कि आप क्या करते हैं और कैसे शुरू करें।" },
      { icon: "Globe", titleEn: "Bilingual EN + HI Switching", titleHi: "द्विभाषी (EN + HI) सपोर्ट", descEn: "Smooth language switching backed by clean database content fields.", descHi: "बिना पेज टूटे तुरंत अंग्रेजी और हिंदी में बदलाव।" },
      { icon: "TrendingUp", titleEn: "SEO & Speed Foundations", titleHi: "SEO और तेज़ लोडिंग", descEn: "Semantic headings, code-split chunks, metadata, and clean OpenGraph tags.", descHi: "Google खोज और मोबाइल स्पीड के लिए अनुकूलित संरचना।" },
      { icon: "Link2", titleEn: "WhatsApp & Form CRM Hooks", titleHi: "WhatsApp व लीड CRM जुड़ाव", descEn: "Every submission creates an audited CRM lead with source attribution.", descHi: "हर पूछताछ सीधे CRM पाइपलाइन में सुरक्षित दर्ज होती है।" },
      { icon: "ShieldCheck", titleEn: "Admin CMS Governance", titleHi: "एडमिन CMS नियंत्रण", descEn: "Edit sections, services, pricing, portfolio, and team profiles anytime.", descHi: "सेक्शन, कीमतें और केस स्टडी बिना कोडिंग के अपडेट करें।" },
      { icon: "Cpu", titleEn: "Interactive Conversion Tools", titleHi: "इंटरैक्टिव ग्रोथ टूल्स", descEn: "Embed ROI calculators, budget estimators, or self-audit flows.", descHi: "ROI कैलकुलेटर, कॉस्ट एस्टीमेटर और ऑडिट टूल्स का जुड़ाव।" }
    ]
  },
  "mobile-app-development": {
    heroSummaryEn: "Customer-facing and internal operations mobile apps unified with your central MySQL database and admin dashboard.",
    heroSummaryHi: "ग्राहकों और फील्ड स्टाफ के लिए मोबाइल ऐप्स जो सीधे आपके क्लाउड डेटाबेस और एडमिन पैनल से जुड़े रहें।",
    image: "/images/service-automation.jpg"
  },
  "flutter-app-development": {
    heroSummaryEn: "Pixel-consistent Android and iOS mobile apps built from a single Flutter codebase with smooth 60fps UI and API sync.",
    heroSummaryHi: "सिंगल Flutter कोडबेस पर Android और iOS के लिए 60fps स्मूथ मोबाइल ऐप्स, तेज़ रिलीज़ और सुरक्षित API सिंक।",
    image: "/images/dark-code-desk.jpg"
  },
  "ecommerce-development": {
    heroSummaryEn: "Full-cycle digital storefronts featuring catalog search, variants, cart checkout, GST invoicing, and order-tracking CRM.",
    heroSummaryHi: "कैटलॉग, वेरिएंट्स, ऑनलाइन पेमेंट, GST बिलिंग और ऑर्डर ट्रैकिंग के साथ पूर्ण ई-कॉमर्स प्लेटफ़ॉर्म।",
    image: "/images/service-web.jpg"
  },
  "shopify-development": {
    heroSummaryEn: "Custom Shopify stores, fast responsive themes, collection filters, payment setup, and conversion-tuned product pages.",
    heroSummaryHi: "कस्टम Shopify स्टोर सेटअप, तेज़ थीम डिज़ाइन, कलेक्शन फ़िल्टर और कन्वर्ज़न-अनुकूल प्रोडक्ट पेज।",
    image: "/images/service-web.jpg"
  },
  "ui-ux-design": {
    heroSummaryEn: "Enterprise dark & light design systems, interactive Figma prototypes, and low-friction customer flows built for conversion.",
    heroSummaryHi: "एंटरप्राइज़ डार्क व लाइट डिज़ाइन सिस्टम, इंटरैक्टिव प्रोटोटाइप और सरल ग्राहक अनुभव।",
    image: "/images/about-team-workspace.jpg"
  },
  "machine-learning-solutions": {
    heroSummaryEn: "Practical demand forecasting, smart inquiry triage, and structured recommendation engines grounded in your real operational data.",
    heroSummaryHi: "आपके वास्तविक डेटा पर आधारित डिमांड अनुमान, स्मार्ट पूछताछ सहायता और व्यावहारिक ऑटोमेशन मॉडल।",
    image: "/images/service-growth.jpg"
  },
  "account-verification-api": {
    heroSummaryEn: "Structured KYC, GST, email/phone OTP, and partner onboarding API pipelines with strict validation and audit trails.",
    heroSummaryHi: "ग्राहक और पार्टनर ऑनबोर्डिंग के लिए सुरक्षित KYC, GST और डॉक्यूमेंट सत्यापन API वर्कफ़्लो।",
    image: "/images/dark-code-desk.jpg"
  },
  "custom-software-saas": {
    heroSummaryEn: "Custom business web software and vertical SaaS systems (RestaurantOS, SalonOS, Garage Pro, CoachingOS) tailored to real workflows.",
    heroSummaryHi: "रेस्टोरेंट, सैलून, गैराज और कोचिंग संस्थानों के लिए तैयार SaaS और कस्टम बिज़नेस सॉफ्टवेयर।",
    image: "/images/product-restaurantos.jpg",
    relatedProductSlug: "restaurantos"
  },
  "business-automation": {
    heroSummaryEn: "Eliminate copy-paste spreadsheets by connecting inquiries, follow-ups, billing notifications, and management reports.",
    heroSummaryHi: "मैन्युअल रजिस्टर और स्प्रेडशीट हटाकर पूछताछ, फॉलो-अप, नोटिफिकेशन और रिपोर्टिंग को स्वचालित बनाएं।",
    image: "/images/service-automation.jpg"
  },
  "digital-business-growth": {
    heroSummaryEn: "Measurable local search visibility, Google Business Profile optimization, SEO playbooks, and lead-capture landing flows.",
    heroSummaryHi: "Google बिज़नेस प्रोफ़ाइल सुधार, लोकल SEO और मापने योग्य लीड जनरेशन सिस्टम।",
    image: "/images/service-growth.jpg"
  },
  "food-delivery-app": {
    heroSummaryEn: "Unified dine-in POS, contactless QR menus, KOT kitchen screens, and direct commission-free ordering flows.",
    heroSummaryHi: "डाइन-इन POS, QR मेनू ऑर्डरिंग, किचन KOT और बिना थर्ड-पार्टी कमीशन वाला डायरेक्ट ऑर्डर सिस्टम।",
    image: "/images/product-restaurantos.jpg",
    relatedProductSlug: "restaurantos"
  }
};

function buildDefaultModules(item) {
  return [
    { icon: item.icon || "Code2", titleEn: `${item.labelEn} Core Engine`, titleHi: `${item.labelHi} मुख्य सिस्टम`, descEn: item.descEn, descHi: item.descHi },
    { icon: "ShieldCheck", titleEn: "Role-Based Access Control", titleHi: "भूमिका-आधारित सुरक्षा", descEn: "Granular permission separation for admins, managers, and operators.", descHi: "एडमिन, मैनेजर और स्टाफ के लिए अलग सुरक्षित अनुमतियाँ।" },
    { icon: "Globe", titleEn: "Mobile-First & Bilingual UI", titleHi: "मोबाइल-फर्स्ट व द्विभाषी UI", descEn: "Seamless responsive layouts across phones, tablets, and desktops.", descHi: "फ़ोन, टैबलेट और डेस्कटॉप पर समान तेज़ अनुभव।" },
    { icon: "Link2", titleEn: "CRM & Notification Sync", titleHi: "CRM व अलर्ट जुड़ाव", descEn: "Capture leads, trigger alerts, and keep operational timelines synchronized.", descHi: "हर अनुरोध सीधे CRM और नोटिफिकेशन से जुड़ा रहे।" },
    { icon: "BarChart3", titleEn: "Real-Time Reporting & CSV", titleHi: "रीयल-टाइम रिपोर्ट व CSV", descEn: "Structured operational analytics dashboards and clean data exports.", descHi: "स्पष्ट KPI डैशबोर्ड और एक-क्लिक डेटा एक्सपोर्ट।" },
    { icon: "Headphones", titleEn: "Documentation & Handover", titleHi: "प्रशिक्षण व तकनीकी सहायता", descEn: "Complete deployment notes, walkthrough sessions, and ongoing SLA readiness.", descHi: "टीम ट्रेनिंग, डॉक्यूमेंटेशन और लॉन्च के बाद सपोर्ट।" }
  ];
}

function buildDefaultComparison(item) {
  return [
    { beforeEn: `Disconnected manual spreadsheets around ${item.labelEn.toLowerCase()} workflows`, afterEn: `Centralized database-backed ${item.labelEn} workspace` },
    { beforeEn: "Unvalidated inputs and fragile vendor workarounds", afterEn: "Zod-validated APIs and maintainable clean architecture" },
    { beforeEn: "Zero visibility on inquiry follow-ups or conversion stages", afterEn: "Integrated CRM tracking with real-time executive telemetry" },
    { beforeEn: "Desktop-only cluttered legacy tools", afterEn: "Responsive dark & light MNC interface engineered for daily teams" }
  ];
}

export function getAllCapabilitiesList() {
  return SERVICE_MEGA_COLUMNS.flatMap((col) =>
    col.items.map((item) => ({
      ...item,
      slug: item.to.replace("/services/", ""),
      categoryEn: col.headingEn,
      categoryHi: col.headingHi
    }))
  );
}

export function getCapabilityBlueprint(slug, dbServices = []) {
  const flat = getAllCapabilitiesList();
  const matchedMega = flat.find((c) => c.id === slug || c.slug === slug);
  const matchedDb = dbServices.find((s) => s.slug === slug);

  if (!matchedMega && !matchedDb) return null;

  const base = matchedMega || {
    id: matchedDb.slug,
    slug: matchedDb.slug,
    labelEn: matchedDb.titleEn,
    labelHi: matchedDb.titleHi,
    descEn: matchedDb.summaryEn,
    descHi: matchedDb.summaryHi,
    icon: matchedDb.icon || "Code2",
    tone: "blue",
    categoryEn: matchedDb.category?.nameEn || "DEVELOPMENT",
    categoryHi: matchedDb.category?.nameHi || "डेवलपमेंट",
    to: `/services/${matchedDb.slug}`
  };

  const catDefault = CATEGORY_DEFAULTS[base.categoryEn] || CATEGORY_DEFAULTS.DEVELOPMENT;
  const override = CAPABILITY_OVERRIDES[slug] || CAPABILITY_OVERRIDES[base.id] || {};

  return {
    ...base,
    dbRecord: matchedDb || null,
    image: override.image || matchedDb?.imageUrl || catDefault.image,
    timeline: matchedDb?.timelineText || override.timeline || catDefault.timeline,
    startingPrice: matchedDb?.startingPrice || override.startingPrice || catDefault.startingPrice,
    heroSummaryEn: matchedDb?.descriptionEn || override.heroSummaryEn || base.descEn,
    heroSummaryHi: matchedDb?.descriptionHi || override.heroSummaryHi || base.descHi,
    comparison: override.comparison || buildDefaultComparison(base),
    modules: override.modules || buildDefaultModules(base),
    stack: override.stack || catDefault.stack,
    roadmap: override.roadmap || CATEGORY_DEFAULTS.DEVELOPMENT.roadmap,
    faqs: override.faqs || catDefault.faqs,
    relatedProductSlug: override.relatedProductSlug || null,
    siblings: flat.filter((c) => c.slug !== base.slug && c.categoryEn === base.categoryEn).slice(0, 4)
  };
}
