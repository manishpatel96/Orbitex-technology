import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MonitorPlay,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Users,
  Calendar,
  Layers,
  LayoutGrid,
  SlidersHorizontal,
  Zap,
  Lock,
  MessageSquare,
  Clock
} from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { DynamicIcon } from "../../components/common/IconMap";
import { ProductInteractivePreview } from "../../components/sections/ProductInteractivePreview";
import { ProductsHeroDeck } from "../../components/sections/ProductsHeroDeck";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";
import { FaqAccordion } from "../../components/common/FaqAccordion";
import { Reveal, SpotlightCard } from "../../components/common/MotionPrimitives";
import { getProductImage } from "../../lib/mediaMap";
import { STEPS_TO_ENGAGE } from "../../data/megaMenuData";

const SUITE_PILLARS = [
  {
    icon: Lock,
    titleEn: "Role-Based Access (RBAC)",
    titleHi: "रोल-बेस्ड सुरक्षा (RBAC)",
    descEn: "Separate permissions for counter staff, operators, branch managers, and owners.",
    descHi: "काउंटर स्टाफ, ऑपरेटर, ब्रांच मैनेजर और ओनर के लिए अलग सुरक्षित अनुमतियाँ।"
  },
  {
    icon: MessageSquare,
    titleEn: "WhatsApp & SMS Alerts",
    titleHi: "WhatsApp व SMS अलर्ट",
    descEn: "Automated confirmations, invoices, fee dues, and 90-day customer recall triggers.",
    descHi: "ऑटोमेटेड बुकिंग कन्फर्मेशन, इनवॉइस और सर्विस रिमाइंडर अलर्ट।"
  },
  {
    icon: SlidersHorizontal,
    titleEn: "Custom Tailorable Logic",
    titleHi: "कस्टम टेलरेबल मॉड्यूल",
    descEn: "Extend any suite with custom GST invoice formats, loyalty rules, or ERP hooks.",
    descHi: "GST रसीद फॉर्मेट, लॉयल्टी नियम और कस्टम रिपोर्ट आसानी से जोड़ें।"
  },
  {
    icon: Clock,
    titleEn: "3–7 Day Go-Live Setup",
    titleHi: "3–7 दिनों में लाइव सेटअप",
    descEn: "Includes branding, catalog migration, receipt testing, and complete staff onboarding.",
    descHi: "ब्रांडिंग, डेटा माइग्रेशन और पूरी टीम ट्रेनिंग के साथ तेज़ लॉन्च।"
  }
];

export function ProductsPage() {
  const { slug } = useParams();
  const { lang, openDemoModal } = useApp();
  const isHi = lang === "hi";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSuiteIdx, setActiveSuiteIdx] = useState(0);
  const [viewMode, setViewMode] = useState("stage"); // "stage" | "all"

  useEffect(() => {
    api
      .get("/api/public/products")
      .then((res) => setProducts(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (products.length > 0 && activeSuiteIdx >= products.length) {
      setActiveSuiteIdx(0);
    }
  }, [products.length, activeSuiteIdx]);

  function scrollToStage(targetIdx) {
    if (typeof targetIdx === "number") {
      setActiveSuiteIdx(targetIdx);
      setViewMode("stage");
    }
    const el = document.getElementById("suite-command-stage");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Individual SaaS Suite Detail View (/products/:slug)
  if (slug) {
    const product = products.find((p) => p.slug === slug);
    if (!loading && !product) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold">Product not found</h1>
          <Link to="/products" className="orbitex-text-accent hover:underline">
            Back to all products
          </Link>
        </div>
      );
    }

    if (!product) {
      return (
        <div className="max-w-6xl mx-auto px-4 py-16 space-y-6">
          <div className="h-64 rounded-3xl orbitex-card animate-pulse" />
        </div>
      );
    }

    const siblingProducts = products.filter((p) => p.slug !== slug);
    const prodFaqs = [
      {
        qEn: `How long does it take to deploy ${product.nameEn} for our outlet or branch?`,
        qHi: `${product.nameEn} को हमारे व्यवसाय में सेटअप करने में कितना समय लगता है?`,
        aEn: "Standard setup, staff training, and catalog import are completed within 3–7 business days.",
        aHi: "डेटा इंपोर्ट, सेटअप और स्टाफ ट्रेनिंग आमतौर पर 3 से 7 कार्य दिवसों में पूरी हो जाती है।"
      },
      {
        qEn: "Can staff and manager logins have restricted permissions?",
        qHi: "क्या स्टाफ और मैनेजर के लिए अलग-अलग लॉगिन व अनुमतियाँ होती हैं?",
        aEn: "Yes. Counter staff, kitchen/bay operators, managers, and owners get tailored access controls.",
        aHi: "हाँ। काउंटर स्टाफ, ऑपरेटर और ओनर के लिए अलग सुरक्षित अनुमतियाँ निर्धारित की जाती हैं।"
      },
      {
        qEn: "Can we customize reports, receipts, or modules later?",
        qHi: "क्या बाद में बिल फॉर्मेट, रिपोर्ट्स या नए मॉड्यूल कस्टमाइज़ किए जा सकते हैं?",
        aEn: "Yes. Orbitex can tailor GST formats, WhatsApp notifications, and custom integrations.",
        aHi: "बिल्कुल। GST रसीद फॉर्मेट, WhatsApp अलर्ट और अतिरिक्त रिपोर्ट आवश्यकता अनुसार जोड़ी जा सकती हैं।"
      }
    ];

    const prodName = pickLang(product, "name", lang);

    return (
      <div className="overflow-x-hidden">
        {/* 1. EDITORIAL HERO */}
        <PageHeroBanner
          eyebrow={`${product.category} · ${product.statusLabel}`}
          title={prodName}
          subtitle={pickLang(product, "description", lang)}
          image={getProductImage(product)}
          imageAlt={prodName}
          badgeRight={product.pricingSummary || product.statusLabel}
        >
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => openDemoModal(product)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-primary"
            >
              <MonitorPlay className="w-4 h-4" />
              <span>{isHi ? "पर्सनलाइज़्ड डेमो बुक करें" : "Book Live Demo"}</span>
            </button>
            <Link
              to="/pricing"
              className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-secondary"
            >
              {isHi ? "प्लान्स देखें" : "View Pricing"}
            </Link>
          </div>
          <div className="pt-2 text-xs text-[var(--text-muted)]">
            <Link to="/" className="hover:text-[var(--accent-primary)]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-[var(--accent-primary)]">Products</Link>
            <span className="mx-2">/</span>
            <span className="orbitex-text-accent font-medium">{prodName}</span>
          </div>
        </PageHeroBanner>

        {/* 2. INTERACTIVE LIVE SIMULATOR & IDEAL FIT */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                  {isHi ? "सॉफ्टवेयर ओवरव्यू" : "Interactive Suite"}
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                  {pickLang(product, "tagline", lang)}
                </h2>
              </div>

              <div className="p-6 rounded-2xl orbitex-card space-y-4">
                <h3 className="font-display font-bold text-lg">
                  {isHi ? "किस व्यवसाय के लिए उपयुक्त" : "Ideal For"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(product.idealForJson || []).map((item, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-2 rounded-xl orbitex-pill-accent text-xs font-semibold"
                    >
                      {pickItemLang(item, lang)}
                    </span>
                  ))}
                </div>
              </div>

              {product.pricingSummary && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {product.pricingSummary}
                </div>
              )}
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <ProductInteractivePreview product={product} autoPulseDefault={true} />
            </Reveal>
          </div>
        </section>

        {/* 3. CORE CAPABILITIES & MODULES (Light Contrast Band) */}
        <section className="py-16 lg:py-20 orbitex-light-band">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8">
            <div className="p-7 rounded-3xl light-card space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <Sparkles className="w-4 h-4" />
                <span>{isHi ? "मुख्य विशेषताएँ" : "Core Operational Capabilities"}</span>
              </div>
              <ul className="space-y-3">
                {(product.featuresJson || []).map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pickItemLang(f, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-3xl light-card space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                <Users className="w-4 h-4" />
                <span>{isHi ? "शामिल सॉफ्टवेयर मॉड्यूल" : "Included Operational Modules"}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(product.modulesJson || []).map((mod, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800">
                    {pickItemLang(mod, lang)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. 4-STEP ROLLOUT JOURNEY */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "रोलआउट प्रक्रिया" : "STEPS TO ENGAGE"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {isHi ? "डेमो से लाइव उपयोग तक स्पष्ट प्रक्रिया" : "From Live Demo to Daily Operations"}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STEPS_TO_ENGAGE.map((st) => (
                <SpotlightCard key={st.num} className="p-5 space-y-2.5">
                  <span
                    className="w-8 h-8 rounded-full text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm"
                    style={{ background: "var(--btn-grad)" }}
                  >
                    {st.num}
                  </span>
                  <h3 className="font-display font-bold text-sm">{isHi ? st.titleHi : st.titleEn}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">{isHi ? st.descHi : st.descEn}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SIBLING SAAS SUITES + FAQS + CTA */}
        <section className="py-14 pb-20 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            {siblingProducts.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg sm:text-xl">
                    {isHi ? "अन्य ऑर्बिटेक्स SaaS प्लेटफ़ॉर्म" : "Explore Other Orbitex Suites"}
                  </h3>
                  <Link to="/products" className="text-xs font-semibold orbitex-text-accent hover:underline">
                    {isHi ? "सभी देखें ->" : "All Suites ->"}
                  </Link>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {siblingProducts.map((sib) => (
                    <Link
                      key={sib.id}
                      to={`/products/${sib.slug}`}
                      className="p-4 rounded-2xl orbitex-card hover:border-[var(--border-accent)] flex items-center gap-3.5 transition-all"
                    >
                      <div className="w-10 h-10 rounded-xl orbitex-pill-accent flex items-center justify-center shrink-0">
                        <DynamicIcon name={sib.icon} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold orbitex-text-warm truncate">{sib.category}</div>
                        <div className="font-display font-bold text-sm truncate">{pickLang(sib, "name", lang)}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 ml-auto text-[var(--text-muted)] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="max-w-4xl mx-auto space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
                {isHi ? `${prodName} संबंधित प्रश्न` : `${prodName} Frequently Asked Questions`}
              </h2>
              <FaqAccordion items={prodFaqs} lang={lang} />
            </div>

            <div className="max-w-4xl mx-auto rounded-3xl p-8 orbitex-cta-band flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold orbitex-text-accent">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isHi ? "प्रैक्टिकल लाइव वॉकथ्रू" : "Guided Product Demo"}</span>
                </div>
                <h3 className="font-display font-bold text-xl">
                  {isHi ? `${prodName} का लाइव डेमो बुक करें` : `See ${prodName} Tailored to Your Business`}
                </h3>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openDemoModal(product)}
                  className="px-5 py-3 rounded-xl text-xs font-semibold btn-primary inline-flex items-center gap-1.5"
                >
                  <MonitorPlay className="w-4 h-4" />
                  <span>{isHi ? "डेमो बुक करें" : "Request Demo"}</span>
                </button>
                <Link to="/contact?tab=meeting" className="px-5 py-3 rounded-xl text-xs font-semibold btn-secondary inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 orbitex-text-accent" />
                  <span>{isHi ? "कॉल शेड्यूल करें" : "Book Call"}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Products Directory (/products)
  const activeProduct = products[activeSuiteIdx] || products[0];

  return (
    <div className="overflow-x-hidden">
      {/* 1. CINEMATIC ORBITAL HERO & LIVE SUITE SWITCHER */}
      <ProductsHeroDeck
        products={products}
        activeIndex={activeSuiteIdx}
        onSelectProduct={setActiveSuiteIdx}
        onJumpToStage={() => scrollToStage()}
      />

      {/* 2. ENTERPRISE GUARANTEES RIBBON */}
      <section className="py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Zap className="w-3.5 h-3.5 text-orange-500" />
              {isHi ? "तुरंत इंटरैक्टिव सैंडबॉक्स" : "Live Interactive Sandboxes"}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {isHi ? "मल्टी-ब्रांच व रोल एक्सेस" : "Multi-Branch + Role Security"}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Layers className="w-3.5 h-3.5 orbitex-text-accent" />
              {isHi ? "100% कस्टमाइज़ेबल मॉड्यूल" : "Customizable Modules & Reports"}
            </span>
          </div>
          <span className="font-mono text-[11px] orbitex-text-accent">
            {products.length} {isHi ? "लाइव प्लेटफ़ॉर्म उपलब्ध" : "Production Suites Ready"}
          </span>
        </div>
      </section>

      {/* 3. INTERACTIVE SAAS COMMAND STAGE */}
      <section id="suite-command-stage" className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          {/* Header + Mode Switcher */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "इंटरैक्टिव कमांड वर्कबेंच" : "Interactive Suite Workbench"}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold">
                {isHi ? "प्रत्येक प्लेटफ़ॉर्म का लाइव सैंडबॉक्स टेस्ट करें" : "Switch Suites & Simulate Daily Workflows"}
              </h2>
            </div>

            {/* Animated View Mode Segmented Switch */}
            <div className="inline-flex p-1 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-sm self-start">
              {[
                {
                  id: "stage",
                  icon: SlidersHorizontal,
                  label: isHi ? "कमांड स्टेज" : "Command Stage"
                },
                {
                  id: "all",
                  icon: LayoutGrid,
                  label: isHi ? "सभी 4 सूट्स" : "Expand All Suites"
                }
              ].map((tab) => {
                const active = viewMode === tab.id;
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      active ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="products-view-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        className="absolute inset-0 rounded-xl shadow"
                        style={{ background: "var(--btn-grad)" }}
                      />
                    )}
                    <TabIcon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 h-[420px] rounded-3xl orbitex-card animate-pulse" />
              <div className="lg:col-span-7 h-[420px] rounded-3xl orbitex-card animate-pulse" />
            </div>
          ) : viewMode === "stage" && activeProduct ? (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left Rail: Interactive Selector + Active Capabilities */}
              <div className="lg:col-span-5 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {products.map((prod, idx) => {
                    const active = idx === activeSuiteIdx;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => setActiveSuiteIdx(idx)}
                        className={`relative w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 overflow-hidden ${
                          active
                            ? "orbitex-glass border-[var(--border-accent)] shadow-lg"
                            : "orbitex-card hover:border-[var(--border-accent)]/60 opacity-85 hover:opacity-100"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="suite-stage-active"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full"
                            style={{ background: "var(--btn-grad)" }}
                          />
                        )}
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform ${
                            active ? "orbitex-pill-accent scale-105" : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                          }`}
                        >
                          <DynamicIcon name={prod.icon} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-wider orbitex-text-warm truncate">
                              {prod.category}
                            </span>
                            {prod.pricingSummary && (
                              <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 shrink-0">
                                {prod.pricingSummary.replace("Plans from ", "")}
                              </span>
                            )}
                          </div>
                          <div className="font-display font-bold text-base truncate">
                            {pickLang(prod, "name", lang)}
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            active ? "orbitex-text-accent translate-x-0.5" : "text-[var(--text-muted)]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Selected Suite Deep-Dive Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`detail-${activeProduct.slug}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="p-6 rounded-3xl orbitex-glass border border-[var(--border-accent)] space-y-4"
                  >
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider orbitex-text-accent">
                        {isHi ? "प्रमुख क्षमताएँ" : "Operational Highlights"}
                      </span>
                      <h3 className="font-display font-bold text-xl mt-0.5">
                        {pickLang(activeProduct, "tagline", lang)}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {pickLang(activeProduct, "description", lang)}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {(activeProduct.featuresJson || []).map((f, i) => (
                        <li key={i} className="text-xs sm:text-sm flex items-start gap-2.5 text-[var(--text-primary)]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{pickItemLang(f, lang)}</span>
                        </li>
                      ))}
                    </ul>

                    {(activeProduct.idealForJson || []).length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {activeProduct.idealForJson.map((tag, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-lg orbitex-pill-accent text-[11px] font-semibold">
                            {pickItemLang(tag, lang)}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => openDemoModal(activeProduct)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold btn-primary"
                      >
                        <MonitorPlay className="w-3.5 h-3.5" />
                        <span>{isHi ? "लाइव डेमो बुक करें" : "Request Live Demo"}</span>
                      </button>
                      <Link
                        to={`/products/${activeProduct.slug}`}
                        className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl text-xs font-semibold btn-secondary"
                      >
                        <span>{isHi ? "पूर्ण विवरण" : "Explore Full Page"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Stage: Live Morphing Product Simulator */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`preview-${activeProduct.slug}`}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ProductInteractivePreview
                      product={activeProduct}
                      autoPulseDefault={true}
                      showFooterLink={true}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              {products.map((prod, idx) => (
                <Reveal key={prod.id} delay={idx * 0.04}>
                  <div className="rounded-3xl orbitex-glass p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl orbitex-pill-accent flex items-center justify-center">
                          <DynamicIcon name={prod.icon} className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs font-semibold orbitex-text-warm">{prod.category}</span>
                          <h2 className="font-display font-bold text-2xl">{pickLang(prod, "name", lang)}</h2>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {pickLang(prod, "tagline", lang)}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {pickLang(prod, "description", lang)}
                      </p>
                      <ul className="space-y-1.5">
                        {(prod.featuresJson || []).map((f, i) => (
                          <li key={i} className="text-xs flex items-start gap-2 text-[var(--text-secondary)]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{pickItemLang(f, lang)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => openDemoModal(prod)}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold btn-primary"
                        >
                          <MonitorPlay className="w-3.5 h-3.5" />
                          <span>{isHi ? "लाइव डेमो बुक करें" : "Request Live Demo"}</span>
                        </button>
                        <Link
                          to={`/products/${prod.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold orbitex-text-accent hover:underline"
                        >
                          <span>{isHi ? "पूर्ण विवरण" : "Explore Full Product"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <ProductInteractivePreview product={prod} showFooterLink={true} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. ALL-SUITES BENTO MATRIX */}
      {!loading && products.length > 0 && (
        <section className="py-14 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/35">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                  {isHi ? "एक नज़र में सभी प्लेटफ़ॉर्म" : "Complete SaaS Lineup"}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  {isHi ? "अपने उद्योग के लिए सही सूट चुनें" : "Compare Industry Suites at a Glance"}
                </h2>
              </div>
              <Link to="/pricing" className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1">
                <span>{isHi ? "प्लान तुलना देखें" : "View License Pricing"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((prod, idx) => (
                <SpotlightCard key={prod.id} className="flex flex-col justify-between overflow-hidden">
                  <div>
                    <div className="relative h-36 overflow-hidden bg-slate-950">
                      <img
                        src={getProductImage(prod)}
                        alt={pickLang(prod, "name", lang)}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#061539]/85 text-sky-200 border border-white/15 backdrop-blur-md">
                        {prod.category}
                      </span>
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-mono bg-orange-500/25 text-orange-200 border border-orange-400/35 backdrop-blur-md">
                        {(prod.modulesJson || []).length} {isHi ? "मॉड्यूल" : "Modules"}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl orbitex-pill-accent flex items-center justify-center shrink-0">
                          <DynamicIcon name={prod.icon} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-base truncate">
                            {pickLang(prod, "name", lang)}
                          </h3>
                          {prod.pricingSummary && (
                            <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 truncate">
                              {prod.pricingSummary}
                            </p>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                        {pickLang(prod, "tagline", lang)}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {(prod.idealForJson || []).slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[10px] font-medium text-[var(--text-secondary)]"
                          >
                            {pickItemLang(tag, lang)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => scrollToStage(idx)}
                      className="text-xs font-semibold orbitex-text-accent hover:underline"
                    >
                      {isHi ? "स्टेज में चलाएँ ↑" : "Load Sandbox ↑"}
                    </button>
                    <Link
                      to={`/products/${prod.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      <span>{isHi ? "विवरण" : "Details"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. WHY ORBITEX ARCHITECTURAL STACK (Light Contrast Band) */}
      <section className="py-16 lg:py-20 orbitex-light-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>{isHi ? "ऑर्बिटेक्स एंटरप्राइज मानक" : "Built on Orbitex Enterprise Stack"}</span>
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#061539]">
              {isHi
                ? "क्यों ऑर्बिटेक्स SaaS सामान्य टूल्स से बेहतर हैं"
                : "Why Businesses Choose Orbitex SaaS Over Rigid Tools"}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUITE_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div key={i} className="p-6 rounded-3xl light-card space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#061539]">
                    {isHi ? pillar.titleHi : pillar.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isHi ? pillar.descHi : pillar.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CUSTOM HYBRID CTA BAND */}
      <section className="py-14 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl p-8 sm:p-10 orbitex-cta-band flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold orbitex-text-accent">
                <Sparkles className="w-4 h-4" />
                <span>{isHi ? "कस्टम सॉफ्टवेयर + रेडी SaaS" : "Ready SaaS + Custom Engineering"}</span>
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl">
                {isHi
                  ? "क्या आपको अपने बिज़नेस के हिसाब से कस्टम मॉड्यूल चाहिए?"
                  : "Need One of These Suites Tailored to Your Workflow?"}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {isHi
                  ? "हम किसी भी ऑर्बिटेक्स प्रोडक्ट में आपका कस्टम GST बिल फॉर्मेट, मल्टी-स्टोर कंट्रोल या WhatsApp ऑटोमेशन जोड़ सकते हैं।"
                  : "Start with any live Orbitex product and add custom GST templates, multi-branch reporting, or WhatsApp CRM triggers."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact?tab=meeting"
                className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold btn-primary inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>{isHi ? "कंसल्टेशन बुक करें" : "Book Strategy Call"}</span>
              </Link>
              <Link
                to="/pricing"
                className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold btn-secondary inline-flex items-center gap-2"
              >
                <span>{isHi ? "मूल्य व पैकेज देखें" : "Explore Pricing"}</span>
                <ArrowRight className="w-4 h-4 orbitex-text-accent" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
