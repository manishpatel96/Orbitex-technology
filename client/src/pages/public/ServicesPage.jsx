import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertTriangle,
  Layers,
  ShieldCheck,
  MonitorPlay,
  Calendar
} from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { DynamicIcon } from "../../components/common/IconMap";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  SpotlightCard
} from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";
import { FaqAccordion } from "../../components/common/FaqAccordion";
import { getServiceImage } from "../../lib/mediaMap";
import { SERVICE_MEGA_COLUMNS, STEPS_TO_ENGAGE, TONE_CLASSES } from "../../data/megaMenuData";
import { getCapabilityBlueprint } from "../../data/capabilityCatalog";

export function ServicesPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const effectiveSlug = slug || searchParams.get("capability");
  const { lang, bootstrap, openDemoModal } = useApp();
  const isHi = lang === "hi";

  const [data, setData] = useState({ categories: [], services: [] });
  const [selectedCat, setSelectedCat] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/public/services")
      .then((res) => setData(res.data.data || { categories: [], services: [] }))
      .finally(() => setLoading(false));
  }, []);

  if (effectiveSlug) {
    const blueprint = getCapabilityBlueprint(effectiveSlug, data.services);

    if (!loading && !blueprint) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold">Service capability not found</h1>
          <Link to="/services" className="orbitex-text-accent hover:underline">
            ← Back to all services
          </Link>
        </div>
      );
    }

    if (!blueprint) {
      return (
        <div className="max-w-6xl mx-auto px-4 py-16 space-y-6">
          <div className="h-64 rounded-3xl orbitex-card animate-pulse" />
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-44 rounded-2xl orbitex-card animate-pulse" />
            ))}
          </div>
        </div>
      );
    }

    const dbSrv = blueprint.dbRecord;
    const relatedProduct = blueprint.relatedProductSlug
      ? (bootstrap.products || []).find((p) => p.slug === blueprint.relatedProductSlug)
      : null;
    const title = isHi ? blueprint.labelHi : blueprint.labelEn;
    const summary = isHi ? blueprint.heroSummaryHi : blueprint.heroSummaryEn;

    return (
      <div className="overflow-x-hidden">
        {/* 1. EDITORIAL HERO BANNER */}
        <PageHeroBanner
          eyebrow={`${isHi ? blueprint.categoryHi : blueprint.categoryEn} · ${blueprint.timeline}`}
          title={title}
          subtitle={summary}
          image={blueprint.image}
          imageAlt={title}
          badgeRight={`${blueprint.startingPrice} · ${blueprint.timeline}`}
        >
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`/contact?service=${encodeURIComponent(blueprint.labelEn)}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-primary"
            >
              <span>{isHi ? "कस्टम प्रस्ताव माँगें" : "Request Custom Proposal"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact?tab=estimator"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-secondary"
            >
              <span>{isHi ? "बजट अनुमान लगाएं" : "Estimate Budget"}</span>
            </Link>
            {relatedProduct && (
              <button
                type="button"
                onClick={() => openDemoModal(relatedProduct)}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold orbitex-pill-accent hover:opacity-90"
              >
                <MonitorPlay className="w-4 h-4" />
                <span>{isHi ? "लाइव डेमो देखें" : "Watch Live Demo"}</span>
              </button>
            )}
          </div>
          <div className="pt-2 text-xs text-[var(--text-muted)]">
            <Link to="/" className="hover:text-[var(--accent-primary)]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-[var(--accent-primary)]">Services</Link>
            <span className="mx-2">/</span>
            <span className="orbitex-text-accent font-medium">{title}</span>
          </div>
        </PageHeroBanner>

        {/* 2. PROBLEM VS. SOLUTION CONTRAST BAND */}
        <section className="py-16 lg:py-20 orbitex-light-band">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  {isHi ? "व्यावसायिक प्रभाव" : "Why This Matters"}
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
                  {isHi
                    ? "पुरानी चुनौतियों बनाम ऑर्बिटेक्स इंजीनियरिंग प्रणाली"
                    : "Manual Bottlenecks vs. Engineered Precision"}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="px-4 py-2 rounded-xl bg-white border border-slate-200 font-semibold text-slate-800 inline-flex items-center gap-1.5 shadow-xs">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  {blueprint.timeline}
                </span>
                <span className="px-4 py-2 rounded-xl bg-white border border-slate-200 font-semibold text-emerald-700 shadow-xs">
                  {blueprint.startingPrice}
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {blueprint.comparison.map((row, idx) => (
                <div key={idx} className="rounded-2xl light-card p-5 space-y-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-rose-700 bg-rose-50 px-3.5 py-2.5 rounded-xl border border-rose-200/70">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span><strong>{isHi ? "पहले:" : "Before:"}</strong> {isHi && row.beforeHi ? row.beforeHi : row.beforeEn}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-800 bg-emerald-50 px-3.5 py-2.5 rounded-xl border border-emerald-200/70">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                    <span><strong>{isHi ? "ऑर्बिटेक्स समाधान:" : "With Orbitex:"}</strong> {isHi && row.afterHi ? row.afterHi : row.afterEn}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SIX CORE DELIVERABLE MODULES */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <Reveal className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "मुख्य मॉड्यूल और विशेषताएँ" : "Core Modules Included"}
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold">
                {isHi ? `${title} में क्या-क्या निर्मित किया जाता है` : `What We Build Inside ${blueprint.labelEn}`}
              </h2>
            </Reveal>

            <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blueprint.modules.map((mod, idx) => (
                <StaggerItem key={idx} index={idx}>
                  <SpotlightCard className="h-full p-6 space-y-3">
                    <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${TONE_CLASSES[blueprint.tone] || TONE_CLASSES.blue}`}>
                      <DynamicIcon name={mod.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg">
                      {isHi ? mod.titleHi : mod.titleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isHi ? mod.descHi : mod.descEn}
                    </p>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGrid>

            {/* Optional DB-seeded deliverables list when present */}
            {dbSrv?.deliverablesJson?.length > 0 && (
              <div className="p-6 sm:p-8 rounded-3xl orbitex-glass border border-[var(--border-subtle)] space-y-4">
                <h3 className="font-display font-bold text-lg inline-flex items-center gap-2">
                  <Layers className="w-5 h-5 orbitex-text-accent" />
                  <span>{isHi ? "परियोजना डिलीवरेबल्स चेकलिस्ट" : "Published Deliverable Checklist"}</span>
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {dbSrv.deliverablesJson.map((d, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] flex items-start gap-2 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pickItemLang(d, lang)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. ARCHITECTURE & TECH STACK BLUEPRINT */}
        <section className="py-16 border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "तकनीकी आर्किटेक्चर" : "Architecture Blueprint"}
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                {isHi ? "सुरक्षित, तेज़ और रखरखाव-अनुकूल टेक्नोलॉजी स्टैक" : "Layered Engineering Stack & Security Controls"}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {blueprint.stack.map((layer, idx) => (
                <div key={idx} className="p-5 rounded-2xl orbitex-card space-y-2.5 border border-[var(--border-subtle)]">
                  <span className="text-[11px] font-mono uppercase tracking-wider orbitex-text-accent">
                    {isHi ? layer.layerHi : layer.layerEn}
                  </span>
                  <div className="font-display font-bold text-base">{layer.tech}</div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isHi ? layer.detailHi : layer.detailEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 4-PHASE DELIVERY ROADMAP */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "कार्यान्वयन रोडमैप" : "Delivery Roadmap"}
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold">
                {isHi ? "प्रारंभिक चर्चा से लाइव लॉन्च तक स्पष्ट चरण" : "Structured 4-Phase Engineering Execution"}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {blueprint.roadmap.map((step) => (
                <SpotlightCard key={step.phase} className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className="w-9 h-9 rounded-xl text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm"
                      style={{ background: "var(--btn-grad)" }}
                    >
                      {step.phase}
                    </span>
                    <span className="text-[11px] font-mono orbitex-text-accent font-semibold">
                      {isHi ? step.timeHi || step.timeEn : step.timeEn}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base">
                    {isHi ? step.titleHi : step.titleEn}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isHi ? step.descHi : step.descEn}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FREQUENTLY ASKED QUESTIONS */}
        <section className="py-14 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "सामान्य प्रश्न" : "Technical & Commercial FAQs"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {isHi ? "प्रोजेक्ट शुरू करने से पहले स्पष्ट जानकारी" : "Everything You Should Know Before Kickoff"}
              </h2>
            </div>
            <FaqAccordion items={blueprint.faqs} lang={lang} />
          </div>
        </section>

        {/* 7. RELATED CAPABILITIES + CONVERSION CTA */}
        <section className="py-14 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            {blueprint.siblings?.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg">
                    {isHi ? "संबंधित तकनीकी क्षमताएँ" : "Related Capabilities"}
                  </h3>
                  <Link to="/services" className="text-xs font-semibold orbitex-text-accent hover:underline">
                    {isHi ? "सभी देखें →" : "All Services →"}
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {blueprint.siblings.map((sib) => (
                    <Link
                      key={sib.id}
                      to={sib.to}
                      className="p-4 rounded-2xl orbitex-card hover:border-[var(--border-accent)] flex items-center gap-3 transition-all"
                    >
                      <span className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${TONE_CLASSES[sib.tone] || TONE_CLASSES.blue}`}>
                        <DynamicIcon name={sib.icon} className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold truncate">
                        {isHi ? sib.labelHi : sib.labelEn}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-3xl p-8 sm:p-12 orbitex-cta-band flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold orbitex-text-accent">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isHi ? "पारदर्शी स्कोप व लागत" : "Transparent Scope & Milestone Plan"}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {isHi ? `क्या आप ${blueprint.labelHi} बनवाना चाहते हैं?` : `Ready to Scope ${blueprint.labelEn}?`}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {isHi
                    ? "मुफ़्त 20-मिनट परामर्श बुक करें या अपनी आवश्यकता भेजकर स्पष्ट रोडमैप और अनुमानित लागत प्राप्त करें।"
                    : "Book a free 20-minute architecture call or send your requirements for a detailed timeline & cost breakdown."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to={`/contact?service=${encodeURIComponent(blueprint.labelEn)}`}
                  className="px-6 py-3.5 rounded-2xl text-sm font-semibold btn-primary inline-flex items-center gap-2"
                >
                  <span>{isHi ? "प्रस्ताव माँगें" : "Request Proposal"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact?tab=meeting"
                  className="px-6 py-3.5 rounded-2xl text-sm font-semibold btn-secondary inline-flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 orbitex-text-accent" />
                  <span>{isHi ? "कॉल बुक करें" : "Book Call"}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Services Directory Overview Page (/services)
  const filtered =
    selectedCat === "all"
      ? data.services
      : data.services.filter((s) => s.category?.slug === selectedCat);

  return (
    <div>
      <PageHeroBanner
        eyebrow={isHi ? "हमारी सेवाएँ" : "Orbitex Services"}
        title={
          isHi
            ? "व्यवसाय के हर डिजिटल चरण के लिए संपूर्ण तकनीकी सेवाएँ"
            : "End-to-End Engineering for Modern Business Growth"
        }
        subtitle={
          isHi
            ? "वेबसाइट डेवलपमेंट से लेकर कस्टम SaaS, मोबाइल ऐप, API और बिज़नेस ऑटोमेशन तक।"
            : "From conversion-focused websites and mobile apps to custom SaaS systems, APIs, and CRM automation."
        }
        image="/images/dark-code-desk.jpg"
        imageAlt="Orbitex engineering services"
        badgeRight="22+ Specialized Capabilities"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-sm">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                selectedCat === "all" ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {selectedCat === "all" && (
                <motion.span
                  layoutId="services-cat-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl shadow"
                  style={{ background: "var(--btn-grad)" }}
                />
              )}
              <span className="relative z-10">{isHi ? "सभी सेवाएँ" : "All Core Pillars"}</span>
            </button>
            {data.categories.map((cat) => {
              const active = selectedCat === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.slug)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    active ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="services-cat-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-xl shadow"
                      style={{ background: "var(--btn-grad)" }}
                    />
                  )}
                  <span className="relative z-10">{pickLang(cat, "name", lang)}</span>
                </button>
              );
            })}
          </div>
          <span className="text-xs font-mono orbitex-text-accent">
            {filtered.length} {isHi ? "सेवा श्रेणियाँ" : "Service Pillars"}
          </span>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 rounded-2xl orbitex-card animate-pulse" />
            ))}
          </div>
        ) : (
          <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((srv, idx) => (
              <StaggerItem key={srv.id} index={idx}>
                <SpotlightCard className="h-full overflow-hidden flex flex-col justify-between group">
                  <div>
                    <div className="relative h-48 overflow-hidden bg-slate-950">
                      <img
                        src={getServiceImage(srv)}
                        alt={pickLang(srv, "title", lang)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-elevated)] via-slate-950/40 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg">
                          <DynamicIcon name={srv.icon} className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/80 text-slate-200 border border-white/10">
                          {pickLang(srv.category, "name", lang)}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h2 className="font-display font-bold text-xl">{pickLang(srv, "title", lang)}</h2>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {pickLang(srv, "summary", lang)}
                      </p>
                      <ul className="space-y-1.5 pt-2">
                        {(srv.deliverablesJson || []).slice(0, 3).map((d, i) => (
                          <li key={i} className="text-xs flex items-start gap-2 text-[var(--text-secondary)]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{pickItemLang(d, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {srv.startingPrice || "Custom Scope"}
                    </span>
                    <Link
                      to={`/services/${srv.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold orbitex-text-accent hover:underline"
                    >
                      <span>{isHi ? "विवरण देखें" : "Explore Details"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}

        {/* Full Stack Capabilities Matrix (All 22 click straight into full detail pages) */}
        <section className="rounded-3xl orbitex-glass p-6 sm:p-8 border border-[var(--border-subtle)] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "सभी तकनीकी क्षमताएँ" : "Full Engineering Directory"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {isHi ? "किसी भी सेवा को विस्तार से देखने के लिए क्लिक करें" : "Explore Any Capability in Full Multi-Section Detail"}
              </h2>
            </div>
            <Link to="/contact?tab=estimator" className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1">
              <span>{isHi ? "लागत अनुमान लगाएं" : "Project Cost Estimator"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_MEGA_COLUMNS.map((col) => (
              <div key={col.headingEn} className="space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                  {isHi ? col.headingHi : col.headingEn}
                </div>
                <div className="space-y-2">
                  {col.items.map((item) => (
                    <Link
                      key={item.id}
                      to={item.to}
                      className="group flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--bg-page)]/50 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${TONE_CLASSES[item.tone] || TONE_CLASSES.blue}`}>
                          <DynamicIcon name={item.icon} className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-semibold truncate group-hover:text-[var(--accent-primary)] transition-colors">
                          {isHi ? item.labelHi : item.labelEn}
                        </span>
                      </div>
                      <ArrowRight className="w-3 h-3 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Steps to Engage */}
        <section className="space-y-5">
          <div className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
            {isHi ? "शुरुआत करने की प्रक्रिया" : "STEPS TO ENGAGE"}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS_TO_ENGAGE.map((st) => (
              <Link
                key={st.num}
                to={st.to}
                className="p-5 rounded-2xl orbitex-card hover:border-[var(--border-accent)] space-y-2.5 transition-all"
              >
                <span
                  className="w-8 h-8 rounded-full text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm"
                  style={{ background: "var(--btn-grad)" }}
                >
                  {st.num}
                </span>
                <h3 className="font-display font-bold text-sm">
                  {isHi ? st.titleHi : st.titleEn}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {isHi ? st.descHi : st.descEn}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
