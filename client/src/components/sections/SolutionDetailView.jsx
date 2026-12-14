import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  MonitorPlay,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Calculator,
  Activity,
  ChevronRight,
  LayoutDashboard
} from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";
import { pickLang } from "../../i18n";
import { resolveUploadUrl } from "../../lib/api";
import { DynamicIcon } from "../common/IconMap";
import { Reveal, SpotlightCard } from "../common/MotionPrimitives";
import { ProductInteractivePreview } from "./ProductInteractivePreview";
import { TONE_CLASSES } from "../../data/megaMenuData";

function extractText(entry, lang) {
  if (!entry) return "";
  if (typeof entry === "string") return entry;
  return lang === "hi" ? entry.hi || entry.en || entry.titleHi || entry.titleEn || "" : entry.en || entry.hi || entry.titleEn || entry.titleHi || "";
}

function getDefaultPlans(itemName) {
  return [
    {
      code: "starter",
      nameEn: "Starter Launch",
      nameHi: "स्टार्टर लॉन्च",
      setupFee: "₹14,999 Setup",
      monthlyFee: "₹1,499 / month",
      maintenance: "Standard Support & Cloud Hosting Included",
      highlight: false,
      pointsEn: [
        `Complete ${itemName} single-branch deployment`,
        "Cloud database setup & SSL security",
        "Staff onboarding & bilingual EN/HI UI",
        "WhatsApp / Email alerts integration"
      ],
      pointsHi: [
        `${itemName} का सिंगल-ब्रांच परिनियोजन`,
        "क्लाउड डेटाबेस सेटअप व SSL सुरक्षा",
        "स्टाफ ऑनबोर्डिंग व EN/HI इंटरफ़ेस",
        "WhatsApp / ईमेल अलर्ट जुड़ाव"
      ]
    },
    {
      code: "growth",
      nameEn: "Growth Business Pro",
      nameHi: "ग्रोथ बिज़नेस प्रो",
      setupFee: "₹29,999 Setup",
      monthlyFee: "₹2,999 / month",
      maintenance: "Priority SLA + Feature Updates + Daily Backups",
      highlight: true,
      pointsEn: [
        "Multi-staff roles, RBAC permissions & audit logs",
        "Custom branding, GST invoicing & PDF exports",
        "CRM lead sync + automated customer reminders",
        "Dedicated onboarding engineer + monthly health checks"
      ],
      pointsHi: [
        "मल्टी-स्टाफ RBAC अनुमतियाँ व ऑडिट लॉग",
        "कस्टम ब्रांडिंग, GST बिलिंग व PDF एक्सपोर्ट",
        "CRM लीड सिंक व ऑटो कस्टमर रिमाइंडर",
        "समर्पित ऑनबोर्डिंग व मासिक मेंटेनेंस SLA"
      ]
    },
    {
      code: "enterprise",
      nameEn: "Enterprise Custom Suite",
      nameHi: "एंटरप्राइज़ कस्टम सूट",
      setupFee: "Custom Scope",
      monthlyFee: "Custom Annual / SLA",
      maintenance: "24x7 Priority SLA · Multi-Branch · Custom APIs",
      highlight: false,
      pointsEn: [
        "Multi-branch central admin & consolidated reporting",
        "Payment gateway, Tally/ERP & biometric API hooks",
        "Dedicated database tuning & security compliance review",
        "Custom mobile/tablet workflows tailored to operations"
      ],
      pointsHi: [
        "मल्टी-ब्रांच सेंट्रल एडमिन व कंसोलिडेटेड रिपोर्ट्स",
        "पेमेंट गेटवे, Tally/ERP और बायोमेट्रिक API",
        "डेडिकेटेड डेटाबेस व सिक्योरिटी रिव्यू",
        "ऑपरेशंस के अनुसार कस्टम मोबाइल वर्कफ़्लो"
      ]
    }
  ];
}

export function SolutionDetailView({ detail }) {
  const { lang, openDemoModal } = useApp();
  const isHi = lang === "hi";
  const [activeTab, setActiveTab] = useState("overview");
  const [activeSimTab, setActiveSimTab] = useState(0);
  const [selectedShotIdx, setSelectedShotIdx] = useState(0);

  const item = detail?.item;
  const category = item?.category;
  const siblings = detail?.siblings || [];
  const relatedProduct = detail?.relatedProduct || null;
  const prevItem = detail?.prevItem || null;
  const nextItem = detail?.nextItem || null;

  if (!item) return null;

  const title = pickLang(item, "name", lang);
  const tagline = pickLang(item, "tagline", lang);
  const summary = pickLang(item, "summary", lang);
  const overview = pickLang(item, "overview", lang) || summary;
  const catName = category ? pickLang(category, "name", lang) : isHi ? "सॉफ्टवेयर समाधान" : "Software Solution";

  const features = Array.isArray(item.featuresJson) ? item.featuresJson : [];
  const modules = Array.isArray(item.modulesJson) ? item.modulesJson : [];
  const benefits = Array.isArray(item.benefitsJson) ? item.benefitsJson : [];
  const plans = Array.isArray(item.plansJson) && item.plansJson.length > 0
    ? item.plansJson
    : getDefaultPlans(item.nameEn);
  const metrics = Array.isArray(item.previewMetricsJson) && item.previewMetricsJson.length > 0
    ? item.previewMetricsJson
    : [
        { labelEn: "Workflow Speed", labelHi: "कार्य गति", value: "3.4x Faster" },
        { labelEn: "Audit & Security", labelHi: "सुरक्षा मानक", value: "RBAC + SSL" },
        { labelEn: "Deployment Time", labelHi: "लॉन्च समय", value: "7–14 Days" },
        { labelEn: "Bilingual Support", labelHi: "द्विभाषी UI", value: "EN + HI" }
      ];
  const simItems = Array.isArray(item.previewItemsJson) && item.previewItemsJson.length > 0
    ? item.previewItemsJson
    : [
        {
          tabEn: "Live Operations Queue",
          tabHi: "लाइव ऑपरेशंस",
          records: [
            { title: `${item.nameEn} — Active Entry #104`, status: "Active", meta: "Real-time cloud sync" },
            { title: "Automated GST Invoice & Receipt", status: "Verified", meta: "instant PDF + WhatsApp" },
            { title: "Daily Management Summary Ready", status: "Synced", meta: "0 manual errors" }
          ]
        },
        {
          tabEn: "Staff & Permissions",
          tabHi: "स्टाफ व रोल नियंत्रण",
          records: [
            { title: "Owner / Admin Control", status: "Full Access", meta: "Live analytics + exports" },
            { title: "Operator / Front Desk", status: "Role Scoped", meta: "Zero accidental edits" },
            { title: "Automated Shift Audit Log", status: "Logged", meta: "Timestamped trail" }
          ]
        }
      ];

  const rawGallery = Array.isArray(item.galleryJson) ? item.galleryJson : [];
  const gallery = [item.heroImage, ...rawGallery]
    .filter((u, idx, arr) => u && arr.indexOf(u) === idx)
    .map((u) => resolveUploadUrl(u));
  const activeHeroImage = gallery[selectedShotIdx] || gallery[0] || "/images/product-restaurantos.jpg";

  const needsComplianceNote = /bank|loan|microfinance|crypto|wallet|finance|auction|crowdfunding/i.test(
    `${item.slug} ${item.nameEn} ${category?.slug || ""}`
  );

  function triggerSolutionDemo() {
    openDemoModal({
      isCatalogSolution: true,
      slug: item.slug,
      nameEn: item.nameEn,
      nameHi: item.nameHi,
      taglineEn: item.taglineEn,
      taglineHi: item.taglineHi,
      categoryName: catName,
      relatedProductSlug: item.relatedProductSlug || null
    });
  }

  return (
    <div>
      {/* 1. BREADCRUMB + HERO */}
      <section className="relative overflow-hidden py-10 sm:py-16 border-b border-[var(--border-subtle)] bg-gradient-to-b from-[var(--bg-subtle)]/70 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <nav className="flex flex-wrap items-center gap-1.5" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-[var(--accent-primary)] transition-colors">
                {isHi ? "होम" : "Home"}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/solutions" className="hover:text-[var(--accent-primary)] transition-colors">
                {isHi ? "500+ सॉफ्टवेयर सॉल्यूशंस" : "Software Solutions"}
              </Link>
              {category && (
                <>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <Link
                    to={`/solutions?category=${category.slug}`}
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    #{String(category.orderNo).padStart(2, "0")} {catName}
                  </Link>
                </>
              )}
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-semibold text-[var(--text-primary)]">{title}</span>
            </nav>

            <div className="flex items-center gap-2">
              {prevItem && (
                <Link
                  to={`/solutions/${prevItem.slug}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)]"
                  title={pickLang(prevItem, "name", lang)}
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>{isHi ? "पिछला" : "Prev"}</span>
                </Link>
              )}
              {nextItem && (
                <Link
                  to={`/solutions/${nextItem.slug}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)]"
                  title={pickLang(nextItem, "name", lang)}
                >
                  <span>{isHi ? "अगला" : "Next"}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & Conversion Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <Link
                    to={`/solutions?category=${category.slug}`}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${TONE_CLASSES[category.tone] || TONE_CLASSES.blue}`}
                  >
                    <DynamicIcon name={category.icon} className="w-3.5 h-3.5" />
                    <span>{catName}</span>
                  </Link>
                )}
                {item.priorityRank && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500/15 text-orange-500 border border-orange-500/30 text-xs font-bold">
                    <Star className="w-3.5 h-3.5" />
                    {isHi ? `प्रमुख प्राथमिकता #${item.priorityRank}` : `#${item.priorityRank} Priority Software`}
                  </span>
                )}
                {item.isFeatured && !item.priorityRank && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    {isHi ? "फीचर्ड सॉल्यूशन" : "Featured Platform"}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
                {title}
              </h1>

              <p className="text-base sm:text-lg font-medium orbitex-text-accent">
                {tagline}
              </p>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {summary}
              </p>

              {/* Key Actions: Request Demo, Get a Quote, Contact Sales */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={triggerSolutionDemo}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold btn-primary shadow-md"
                >
                  <MonitorPlay className="w-4 h-4" />
                  <span>{isHi ? "लाइव डेमो बुक करें" : "Request Demo"}</span>
                </button>

                <Link
                  to={`/contact?tab=estimator&service=${encodeURIComponent(item.nameEn)}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold btn-secondary"
                >
                  <Calculator className="w-4 h-4 orbitex-text-accent" />
                  <span>{isHi ? "कोटेशन प्राप्त करें" : "Get a Quote"}</span>
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(item.nameEn)}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-accent)] transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-500" />
                  <span>{isHi ? "सेल्स से बात करें" : "Contact Sales"}</span>
                </Link>
              </div>

              {/* 4 KPI Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                {metrics.slice(0, 4).map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {isHi ? m.labelHi || m.labelEn : m.labelEn}
                    </div>
                    <div className="mt-0.5 font-display font-bold text-sm orbitex-text-accent">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual Card & Screenshot Switcher */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="lg:col-span-6 space-y-3"
            >
              <div className="rounded-3xl overflow-hidden orbitex-card border border-[var(--border-accent)] shadow-2xl">
                <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)] truncate max-w-[200px] sm:max-w-xs">
                      orbitex.app/solutions/{item.slug}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    Cloud + RBAC Ready
                  </span>
                </div>
                <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                  <img
                    src={activeHeroImage}
                    alt={title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/images/product-restaurantos.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-sky-300">
                        Orbitex Verified Architecture
                      </div>
                      <div className="font-display font-bold text-sm sm:text-base">{title}</div>
                    </div>
                    {relatedProduct && (
                      <Link
                        to={`/products/${relatedProduct.slug}`}
                        className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-xs font-semibold border border-white/20 inline-flex items-center gap-1"
                      >
                        <span>Flagship Live Suite</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {gallery.map((shot, i) => (
                    <button
                      key={shot + i}
                      type="button"
                      onClick={() => setSelectedShotIdx(i)}
                      className={`relative w-24 h-14 rounded-xl overflow-hidden border shrink-0 transition-all ${
                        selectedShotIdx === i
                          ? "border-[var(--accent-primary)] ring-2 ring-blue-500/30"
                          : "border-[var(--border-subtle)] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img src={shot} alt={`${title} screen ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Regulatory Advisory Banner when Applicable */}
      {needsComplianceNote && (
        <section className="pt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[var(--text-secondary)] space-y-1">
                <div className="font-bold text-[var(--text-primary)]">
                  {isHi ? "नियामक और सुरक्षा अनुपालन सलाह" : "Regulatory & Security Compliance Notice"}
                </div>
                <p>
                  {isHi
                    ? "बैंकिंग, पेमेंट गेटवे, लोन रिकवरी व क्रिप्टो से जुड़े प्रोजेक्ट्स में लागू स्थानीय कानून, KYC और डेटा सुरक्षा मानकों का अनुपालन आवश्यक होता है। ऑर्बिटेक्स सुरक्षित RBAC, एन्क्रिप्शन और ऑडिट-लॉग आर्किटेक्चर प्रदान करता है।"
                    : "Financial, banking, lending, wallet, and digital-asset platforms require strict compliance with applicable regional regulations, KYC/AML rules, and security audits before production rollout. Orbitex architects these systems with hardened RBAC and immutable audit logs."}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. SOFTWARE OVERVIEW + FEATURES & MODULES */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "सॉफ्टवेयर विवरण व कार्यक्षमता" : "Software Overview & Specifications"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {isHi ? `${title} में क्या-क्या शामिल है` : `Everything Inside ${item.nameEn}`}
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              {[
                { key: "overview", label: isHi ? "अवलोकन व फीचर्स" : "Overview & Features" },
                { key: "modules", label: isHi ? `मॉड्यूल्स (${modules.length})` : `Modules (${modules.length})` },
                { key: "benefits", label: isHi ? "लाभ व ROI" : "Benefits & Impact" }
              ].map((tb) => (
                <button
                  key={tb.key}
                  type="button"
                  onClick={() => setActiveTab(tb.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeTab === tb.key ? "btn-primary" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 orbitex-card p-6 sm:p-7 rounded-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider orbitex-text-accent">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>{isHi ? "सॉफ्टवेयर अवलोकन" : "Software Overview"}</span>
                </div>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                  {overview}
                </p>
                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>{isHi ? "कस्टम ब्रांडिंग + सोर्स कोड विकल्प" : "White-label branding & custom workflow ready"}</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
                {features.map((feat, idx) => (
                  <Reveal key={idx} delay={idx * 0.03}>
                    <div className="p-4 rounded-2xl orbitex-card border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-start gap-3 transition-all h-full">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)] leading-snug">
                        {extractText(feat, lang)}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {activeTab === "modules" && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {modules.map((mod, idx) => (
                <SpotlightCard key={idx} className="p-6 space-y-2.5 h-full">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[var(--bg-subtle)] border border-[var(--border-accent)] orbitex-text-accent">
                      Module 0{idx + 1}
                    </span>
                    <Layers className="w-4 h-4 text-[var(--text-muted)]" />
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                    {isHi ? mod.titleHi || mod.titleEn : mod.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isHi ? mod.descHi || mod.descEn : mod.descEn}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          )}

          {activeTab === "benefits" && (
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((b, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl orbitex-card border border-[var(--border-subtle)] flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase text-[var(--text-muted)]">
                      Business Outcome 0{idx + 1}
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                      {extractText(b, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. INTERACTIVE DASHBOARD PREVIEW */}
      <section className="py-12 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "डैशबोर्ड प्रीव्यू व सिम्युलेटर" : "Interactive Dashboard Preview"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {isHi ? `${title} लाइव वर्कस्पेस प्रीव्यू` : `Inspect Live Workflows Inside ${item.nameEn}`}
              </h2>
            </div>
            <button
              type="button"
              onClick={triggerSolutionDemo}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold btn-primary self-start"
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>{isHi ? "कस्टम लाइव डेमो देखें" : "Schedule Guided Live Walkthrough"}</span>
            </button>
          </div>

          {relatedProduct ? (
            <ProductInteractivePreview product={relatedProduct} />
          ) : (
            <div className="rounded-3xl orbitex-glass border border-[var(--border-accent)] p-5 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold orbitex-text-accent">
                  <Activity className="w-4 h-4" />
                  <span>{isHi ? "रोल-आधारित डैशबोर्ड सिम्युलेटर" : "Role-Based Operations Sandbox"}</span>
                </div>
                <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  {simItems.map((tab, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveSimTab(i)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        activeSimTab === i ? "btn-primary" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {isHi ? tab.tabHi || tab.tabEn : tab.tabEn}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {(simItems[activeSimTab]?.records || []).map((rec, rIdx) => (
                  <div
                    key={rIdx}
                    className="p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        {rec.status}
                      </span>
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">LIVE</span>
                    </div>
                    <div className="font-display font-bold text-sm text-[var(--text-primary)]">{rec.title}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{rec.meta}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. AVAILABLE PLANS (Setup + Monthly Subscription + Maintenance) */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
              {isHi ? "उपलब्ध प्लान्स और प्राइसिंग मॉडल" : "Available Plans & Deployment Model"}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              {isHi
                ? "सेटअप + किफ़ायती मासिक सब्सक्रिप्शन + मेंटेनेंस प्लान्स"
                : "Flexible Setup + Monthly Subscription + Maintenance Plans"}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              {isHi
                ? "अपनी टीम के आकार और आवश्यक मॉड्यूल के अनुसार प्लान चुनें — कोई छुपा शुल्क नहीं।"
                : "Transparent commercial structure tailored to local SMEs and multi-branch enterprises."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((pl, idx) => (
              <div
                key={pl.code || idx}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-all ${
                  pl.highlight
                    ? "orbitex-card border-[var(--accent-primary)] ring-2 ring-blue-500/20 shadow-xl"
                    : "orbitex-card border-[var(--border-subtle)]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                      {isHi ? pl.nameHi || pl.nameEn : pl.nameEn}
                    </h3>
                    {pl.highlight && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-500 text-white">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1">
                    <div className="font-display font-extrabold text-xl orbitex-text-accent">
                      {pl.monthlyFee}
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-primary)]">
                      + {pl.setupFee}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">{pl.maintenance}</div>
                  </div>

                  <ul className="space-y-2">
                    {(isHi ? pl.pointsHi || pl.pointsEn : pl.pointsEn || []).map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={triggerSolutionDemo}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
                      pl.highlight ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    {isHi ? "डेमो व कोटेशन मांगें" : "Request Demo & Quote"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIBLING SOFTWARE IN SAME CATEGORY */}
      {siblings.length > 0 && (
        <section className="py-12 pb-16 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                  {catName}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                  {isHi ? `${catName} कैटेगरी के अन्य सॉफ्टवेयर` : `More Software Systems in ${catName}`}
                </h2>
              </div>
              <Link to="/solutions" className="text-xs sm:text-sm font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1">
                <span>{isHi ? "सभी 50 कैटेगरी (500 सॉल्यूशंस)" : "Browse All 50 Categories & 500 Solutions"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {siblings.map((sib) => (
                <Link
                  key={sib.id}
                  to={`/solutions/${sib.slug}`}
                  className="p-4 rounded-2xl orbitex-card border border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:-translate-y-0.5 transition-all space-y-1.5"
                >
                  <div className="font-display font-bold text-sm text-[var(--text-primary)] line-clamp-1">
                    {pickLang(sib, "name", lang)}
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] line-clamp-2">
                    {pickLang(sib, "tagline", lang)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
