import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      brand: {
        name: "ORBITEX",
        sub: "Technologies",
        tagline: "Technology That Powers Your Business."
      },
      nav: {
        home: "Home",
        about: "About",
        services: "Services",
        solutions: "Solutions",
        products: "Products",
        portfolio: "Portfolio",
        pricing: "Pricing",
        internship: "Internship",
        blog: "Blog",
        contact: "Contact",
        bookCall: "Book a Call",
        admin: "Admin"
      },
      hero: {
        badge: "Business Growth & Technology Platform",
        ctaPrimary: "Explore Solutions",
        ctaSecondary: "Book a Free Consultation",
        ctaAudit: "Free Business Audit",
        steps: {
          discover: { num: "01", title: "Discover", desc: "Audit workflows & growth gaps" },
          build: { num: "02", title: "Build", desc: "Engineer fast, reliable software" },
          grow: { num: "03", title: "Grow", desc: "Automate leads & operations" }
        },
        clarityStrip: [
          { q: "What we do", a: "Websites, SaaS & Automation" },
          { q: "Your benefit", a: "Save hours & convert more leads" },
          { q: "Why trust us", a: "Zero hype · Interactive demos" },
          { q: "Start fast", a: "Free 20-min consultation" }
        ]
      },
      sections: {
        pillarsTag: "Why Orbitex Technologies",
        servicesTag: "Core Capabilities",
        servicesTitle: "Solutions Built to Save Time & Increase Revenue",
        servicesSub: "Practical websites, custom operations software, and automation designed around real customer journeys.",
        productsTag: "Ready SaaS Suite",
        productsTitle: "Industry Software You Can Test Before You Buy",
        productsSub: "Explore interactive product workflows built for restaurants, salons, garages, and coaching institutes.",
        workflowTag: "How We Work",
        workflowTitle: "From First Discovery Call to Long-Term Support",
        workflowSteps: [
          { num: "01", title: "Understand Your Business", desc: "We study your daily operations, customer touchpoints, and manual bottlenecks before recommending code." },
          { num: "02", title: "Plan the Right Solution", desc: "Clear architecture, transparent timeline, honest pricing, and scope with zero hidden surprises." },
          { num: "03", title: "Design & Develop", desc: "Mobile-first UI, relational MySQL data models, and live staging previews you can test early." },
          { num: "04", title: "Launch & Support", desc: "Smooth onboarding, staff training, SEO hygiene, backups, and ongoing maintenance." }
        ],
        toolsTag: "Interactive Growth Tools",
        toolsTitle: "Calculate ROI, Estimate Project Scope, or Audit Your Business",
        toolsSub: "Use transparent, formula-backed tools to evaluate technology decisions before committing a budget.",
        portfolioTag: "Architecture & Case Studies",
        portfolioTitle: "Real Systems & Implementation Blueprints",
        portfolioSub: "Every showcase documents actual technical architecture and workflow improvements without inflated vanity numbers.",
        trustTag: "Our Transparency Commitment",
        trustTitle: "Built on Real Engineering, Never Fake Claims",
        trustSub: "We never show fabricated client logos, fake counters, or guaranteed-revenue promises. Review our live demos, clear pricing, and verified client experiences.",
        viewAll: "View All",
        learnMore: "Learn More",
        bookDemo: "Request Live Demo",
        inspectDemo: "Preview Demo"
      },
      tools: {
        tabs: {
          roi: "ROI & Time-Savings Calculator",
          estimator: "Project Cost Estimator",
          audit: "Free Business Audit"
        },
        roi: {
          title: "Estimate Operational Hours & Cost Saved",
          subtitle: "Adjust sliders based on your team size and manual work. Uses transparent arithmetic—no inflated multipliers.",
          staffCount: "Staff handling billing / inquiries / bookings",
          hoursSavedPerDay: "Manual minutes saved per staff / day",
          hourlyCost: "Average hourly staff cost (₹)",
          missedLeads: "Monthly missed inquiries recovered",
          avgOrderValue: "Average customer order value (₹)",
          monthlyHoursSaved: "Monthly Hours Reclaimed",
          monthlyOpsSavings: "Est. Monthly Ops Value",
          annualPotential: "Annual Efficiency Impact",
          formulaNote: "Transparent formula: (Staff × Minutes Saved ÷ 60 × 26 working days × Hourly Cost) + (Recovered Leads × Avg Value × 30% conservative conversion).",
          cta: "Save This Estimate & Discuss Plan"
        },
        estimator: {
          title: "Interactive Project Cost & Timeline Estimator",
          subtitle: "Configure your ideal website, software, or automation scope for an instant indicative investment range.",
          projectType: "1. What are you building?",
          modules: "2. Select required capabilities",
          language: "3. Language & scale",
          estimateRange: "Indicative Investment Range",
          timeline: "Estimated Delivery",
          cta: "Lock This Scope & Request Proposal"
        },
        audit: {
          title: "Free Digital & Operations Business Audit",
          subtitle: "Answer 8 quick yes/no questions about your current workflow to receive an instant readiness score and prioritized roadmap.",
          businessName: "Business Name",
          industry: "Industry",
          contactName: "Your Name",
          phone: "Phone / WhatsApp",
          email: "Email (optional)",
          websiteUrl: "Current Website (optional)",
          generateReport: "Generate My Free Audit Report",
          scoreLabel: "Digital Readiness Score",
          recommendationsTitle: "Priority Action Recommendations"
        }
      },
      forms: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone / WhatsApp Number",
        company: "Business / Company Name",
        service: "Interested Service or Product",
        budget: "Approximate Budget",
        message: "Tell us about your business requirements",
        submit: "Send Request",
        submitting: "Submitting...",
        successTitle: "Request Received",
        close: "Close"
      },
      footer: {
        newsletterTitle: "Stay Connected with Orbitex Insights",
        newsletterSub: "Practical guides on business automation, SaaS workflows, and local digital growth. Zero spam.",
        subscribe: "Subscribe",
        emailPlaceholder: "Enter your email address",
        rights: "All rights reserved.",
        privacy: "Privacy Policy",
        terms: "Terms & Conditions",
        adminPortal: "Admin Portal"
      }
    }
  },
  hi: {
    translation: {
      brand: {
        name: "ORBITEX",
        sub: "Technologies",
        tagline: "तकनीक जो आपके व्यवसाय को शक्ति दे।"
      },
      nav: {
        home: "होम",
        about: "हमारे बारे में",
        services: "सेवाएँ",
        solutions: "समाधान",
        products: "प्रोडक्ट्स",
        portfolio: "पोर्टफोलियो",
        pricing: "कीमतें",
        internship: "इंटर्नशिप",
        blog: "ब्लॉग",
        contact: "संपर्क",
        bookCall: "कॉल बुक करें",
        admin: "एडमिन"
      },
      hero: {
        badge: "बिज़नेस ग्रोथ और टेक्नोलॉजी प्लेटफॉर्म",
        ctaPrimary: "समाधान देखें",
        ctaSecondary: "मुफ़्त परामर्श बुक करें",
        ctaAudit: "मुफ़्त बिज़नेस ऑडिट",
        steps: {
          discover: { num: "01", title: "समझें", desc: "कार्यप्रणाली और अवसरों की जांच" },
          build: { num: "02", title: "निर्माण", desc: "तेज़ और विश्वसनीय सॉफ्टवेयर" },
          grow: { num: "03", title: "विकास", desc: "लीड और संचालन का ऑटोमेशन" }
        },
        clarityStrip: [
          { q: "हम क्या करते हैं", a: "वेबसाइट, SaaS और ऑटोमेशन" },
          { q: "आपका लाभ", a: "समय की बचत और अधिक ग्राहक" },
          { q: "भरोसा क्यों", a: "कोई झूठा दावा नहीं · लाइव डेमो" },
          { q: "शुरुआत कैसे", a: "मुफ़्त 20-मिनट परामर्श" }
        ]
      },
      sections: {
        pillarsTag: "ऑर्बिटेक्स टेक्नोलॉजीज क्यों",
        servicesTag: "हमारी प्रमुख सेवाएँ",
        servicesTitle: "समय बचाने और व्यवसाय बढ़ाने वाले समाधान",
        servicesSub: "आधुनिक वेबसाइट, कस्टम सॉफ्टवेयर और ऑटोमेशन जो आपकी वास्तविक कार्यप्रणाली के अनुसार काम करें।",
        productsTag: "रेडी SaaS सॉफ्टवेयर",
        productsTitle: "खरीदने से पहले लाइव डेमो और कार्यप्रणाली देखें",
        productsSub: "रेस्टोरेंट, सैलून, ऑटो गैराज और कोचिंग संस्थानों के लिए तैयार सॉफ्टवेयर प्लेटफॉर्म।",
        workflowTag: "हमारी कार्यप्रणाली",
        workflowTitle: "पहली बातचीत से लेकर दीर्घकालिक सहायता तक",
        workflowSteps: [
          { num: "01", title: "व्यवसाय को समझना", desc: "हम कोड लिखने से पहले आपके दैनिक संचालन और चुनौतियों का अध्ययन करते हैं।" },
          { num: "02", title: "सही समाधान की योजना", desc: "स्पष्ट आर्किटेक्चर, समय-सीमा और पारदर्शी कीमत—बिना किसी छुपे खर्च के।" },
          { num: "03", title: "डिज़ाइन और डेवलपमेंट", desc: "मोबाइल-प्रथम UI, सुरक्षित MySQL डेटाबेस और टेस्ट करने के लिए लाइव प्रिव्यू।" },
          { num: "04", title: "लॉन्च और सपोर्ट", desc: "स्टाफ प्रशिक्षण, SEO सेटअप, डेटा बैकअप और निरंतर तकनीकी सहायता।" }
        ],
        toolsTag: "इंटरैक्टिव ग्रोथ टूल्स",
        toolsTitle: "ROI गणना करें, प्रोजेक्ट लागत जानें या बिज़नेस ऑडिट करें",
        toolsSub: "बजट तय करने से पहले हमारे पारदर्शी टूल्स से तकनीकी निर्णय का मूल्यांकन करें।",
        portfolioTag: "केस स्टडी और आर्किटेक्चर",
        portfolioTitle: "वास्तविक सिस्टम और कार्यान्वयन ब्लूप्रिंट",
        portfolioSub: "हर प्रोजेक्ट वास्तविक तकनीकी संरचना और कार्य सुधार दिखाता है—बिना किसी नकली आंकड़ों के।",
        trustTag: "पारदर्शिता का संकल्प",
        trustTitle: "वास्तविक इंजीनियरिंग पर आधारित, झूठे दावों से दूर",
        trustSub: "हम कभी नकली क्लाइंट लोगो, झूठे काउंटर या गारंटीड मुनाफे के दावे नहीं दिखाते। हमारे डेमो, कीमतें और वास्तविक कार्य देखें।",
        viewAll: "सभी देखें",
        learnMore: "विस्तार से जानें",
        bookDemo: "लाइव डेमो बुक करें",
        inspectDemo: "डेमो प्रिव्यू देखें"
      },
      tools: {
        tabs: {
          roi: "ROI और समय बचत कैलकुलेटर",
          estimator: "प्रोजेक्ट लागत अनुमान",
          audit: "मुफ़्त बिज़नेस ऑडिट"
        },
        roi: {
          title: "दैनिक समय और संचालन बचत का अनुमान लगाएं",
          subtitle: "अपनी टीम के अनुसार स्लाइडर बदलें। इसमें पारदर्शी गणित का उपयोग होता है।",
          staffCount: "बिलिंग / पूछताछ / बुकिंग संभालने वाला स्टाफ",
          hoursSavedPerDay: "प्रति व्यक्ति प्रतिदिन बचने वाले मिनट",
          hourlyCost: "औसत प्रति घंटा स्टाफ लागत (₹)",
          missedLeads: "मासिक छूटी हुई पूछताछ जो रिकवर होंगी",
          avgOrderValue: "औसत ग्राहक ऑर्डर मूल्य (₹)",
          monthlyHoursSaved: "मासिक समय बचत (घंटे)",
          monthlyOpsSavings: "अनुमानित मासिक बचत",
          annualPotential: "वार्षिक दक्षता प्रभाव",
          formulaNote: "पारदर्शी सूत्र: (स्टाफ × मिनट ÷ 60 × 26 दिन × प्रति घंटा लागत) + (रिकवर लीड × औसत मूल्य × 30% कन्वर्ज़न)।",
          cta: "यह अनुमान सेव करें और योजना चर्चा करें"
        },
        estimator: {
          title: "इंटरैक्टिव प्रोजेक्ट लागत और समय अनुमान",
          subtitle: "अपनी वेबसाइट, सॉफ्टवेयर या ऑटोमेशन की आवश्यकता चुनें और तुरंत अनुमानित बजट देखें।",
          projectType: "1. आप क्या बनवाना चाहते हैं?",
          modules: "2. आवश्यक फीचर्स चुनें",
          language: "3. भाषा और स्केल",
          estimateRange: "अनुमानित निवेश सीमा",
          timeline: "अनुमानित डिलीवरी समय",
          cta: "इस स्कोप के साथ प्रस्ताव प्राप्त करें"
        },
        audit: {
          title: "मुफ़्त डिजिटल एवं संचालन बिज़नेस ऑडिट",
          subtitle: "अपने वर्तमान सिस्टम के बारे में 8 सरल सवालों के जवाब दें और तुरंत स्कोर व सुझाव रिपोर्ट पाएं।",
          businessName: "व्यवसाय का नाम",
          industry: "उद्योग / क्षेत्र",
          contactName: "आपका नाम",
          phone: "फ़ोन / WhatsApp नंबर",
          email: "ईमेल (वैकल्पिक)",
          websiteUrl: "वर्तमान वेबसाइट (वैकल्पिक)",
          generateReport: "मुफ़्त ऑडिट रिपोर्ट तैयार करें",
          scoreLabel: "डिजिटल तैयारी स्कोर",
          recommendationsTitle: "प्रमुख सुधार सुझाव"
        }
      },
      forms: {
        name: "पूरा नाम",
        email: "ईमेल पता",
        phone: "फ़ोन / WhatsApp नंबर",
        company: "व्यवसाय / कंपनी का नाम",
        service: "आवश्यक सेवा या प्रोडक्ट",
        budget: "अनुमानित बजट",
        message: "अपनी आवश्यकता के बारे में बताएं",
        submit: "अनुरोध भेजें",
        submitting: "भेजा जा रहा है...",
        successTitle: "अनुरोध प्राप्त हुआ",
        close: "बंद करें"
      },
      footer: {
        newsletterTitle: "ऑर्बिटेक्स इनसाइट्स से जुड़ें",
        newsletterSub: "बिज़नेस ऑटोमेशन, SaaS और डिजिटल ग्रोथ पर उपयोगी लेख सीधे ईमेल पर।",
        subscribe: "सब्सक्राइब करें",
        emailPlaceholder: "अपना ईमेल पता लिखें",
        rights: "सर्वाधिकार सुरक्षित।",
        privacy: "गोपनीयता नीति",
        terms: "नियम और शर्तें",
        adminPortal: "एडमिन पोर्टल"
      }
    }
  }
};

const savedLang = typeof window !== "undefined" ? localStorage.getItem("orbitex_lang") || "en" : "en";

i18n.use(initReactI18next).init({
  resources,
  lng: savedLang,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export function pickLang(obj, fieldBase, lang = "en") {
  if (!obj) return "";
  if (lang === "hi") {
    return obj[`${fieldBase}Hi`] ?? obj[`${fieldBase}En`] ?? obj[fieldBase] ?? "";
  }
  return obj[`${fieldBase}En`] ?? obj[`${fieldBase}Hi`] ?? obj[fieldBase] ?? "";
}

export function pickItemLang(item, lang = "en") {
  if (!item) return "";
  if (typeof item === "string") return item;
  return lang === "hi" ? (item.hi || item.en || "") : (item.en || item.hi || "");
}

export default i18n;
