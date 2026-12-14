import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  MonitorPlay,
  Calendar,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import api, { resolveUploadUrl } from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang } from "../../i18n";
import { DynamicIcon } from "../../components/common/IconMap";
import {
  StaggerGrid,
  StaggerItem,
  SpotlightCard
} from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";
import { FaqAccordion } from "../../components/common/FaqAccordion";
import { ProductInteractivePreview } from "../../components/sections/ProductInteractivePreview";
import { SolutionDetailView } from "../../components/sections/SolutionDetailView";
import { SolutionsDirectoryHub } from "../../components/sections/SolutionsDirectoryHub";
import {
  INDUSTRIES_MEGA_GRID,
  STEPS_TO_ENGAGE,
  TONE_CLASSES
} from "../../data/megaMenuData";
import { getIndustryBlueprint } from "../../data/industryCatalog";

export function SolutionsPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const effectiveSlug =
    slug ||
    (searchParams.get("industry") && searchParams.get("industry") !== "all"
      ? searchParams.get("industry")
      : null);

  const { lang, openDemoModal, bootstrap } = useApp();
  const isHi = lang === "hi";
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);

  const ind = effectiveSlug ? getIndustryBlueprint(effectiveSlug) : null;
  const [remoteDetail, setRemoteDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState(false);

  useEffect(() => {
    setActiveRoleIdx(0);
    if (!effectiveSlug || ind) {
      setRemoteDetail(null);
      setDetailLoading(false);
      setDetailError(false);
      return;
    }

    let active = true;
    setDetailLoading(true);
    setDetailError(false);
    api
      .get(`/api/public/solutions/${encodeURIComponent(effectiveSlug)}`)
      .then((res) => {
        if (!active) return;
        setRemoteDetail(res.data?.data || null);
      })
      .catch(() => {
        if (!active) return;
        setRemoteDetail(null);
        setDetailError(true);
      })
      .finally(() => {
        if (active) setDetailLoading(false);
      });

    return () => {
      active = false;
    };
  }, [effectiveSlug, ind]);

  if (effectiveSlug && ind) {

    const relatedProduct = ind.relatedProductSlug
      ? (bootstrap.products || []).find((p) => p.slug === ind.relatedProductSlug)
      : null;

    const title = isHi ? ind.labelHi : ind.labelEn;
    const activeRole = ind.roles[activeRoleIdx] || ind.roles[0];

    return (
      <div className="overflow-x-hidden">
        {/* 1. INDUSTRY HERO BANNER */}
        <PageHeroBanner
          eyebrow={isHi ? `उद्योग समाधान · ${ind.labelHi}` : `Industry Playbook · ${ind.labelEn}`}
          title={
            isHi
              ? `${ind.labelHi} के लिए आधुनिक सॉफ्टवेयर व ऑटोमेशन`
              : `Digital Operations Suite for ${ind.labelEn}`
          }
          subtitle={isHi ? ind.overviewHi : ind.overviewEn}
          image={ind.image}
          imageAlt={title}
          badgeRight={isHi ? ind.stackHi : ind.stackEn}
        >
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={ind.ctaTo}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-primary"
            >
              <span>{isHi ? "प्रस्ताव / परामर्श माँगें" : "Request Industry Proposal"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => openDemoModal(relatedProduct || bootstrap.products?.[0] || null)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-secondary"
            >
              <MonitorPlay className="w-4 h-4 orbitex-text-accent" />
              <span>{isHi ? "लाइव डेमो बुक करें" : "Book Live Demo"}</span>
            </button>
          </div>
          <div className="pt-2 text-xs text-[var(--text-muted)]">
            <Link to="/" className="hover:text-[var(--accent-primary)]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/solutions" className="hover:text-[var(--accent-primary)]">Industries</Link>
            <span className="mx-2">/</span>
            <span className="orbitex-text-accent font-medium">{title}</span>
          </div>
        </PageHeroBanner>

        {/* 2. INDUSTRY PAIN POINTS VS DIGITIZED WORKFLOWS */}
        <section className="py-16 lg:py-20 orbitex-light-band">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="max-w-3xl space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 text-blue-700 text-xs font-bold uppercase tracking-wider">
                {isHi ? "उद्योग की चुनौतियाँ व समाधान" : "Operational Challenges Solved"}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
                {isHi
                  ? `${ind.labelHi} में दैनिक रुकावटें कैसे दूर होती हैं`
                  : `Eliminating Daily Bottlenecks Across ${ind.labelEn}`}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {ind.comparison.map((row, idx) => (
                <div key={idx} className="rounded-2xl light-card p-5 space-y-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-rose-700 bg-rose-50 px-3.5 py-2.5 rounded-xl border border-rose-200/70">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span><strong>{isHi ? "चुनौती:" : "Friction:"}</strong> {row.beforeEn}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-800 bg-emerald-50 px-3.5 py-2.5 rounded-xl border border-emerald-200/70">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                    <span><strong>{isHi ? "समाधान:" : "Orbitex Stack:"}</strong> {row.afterEn}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE SAAS SIMULATOR OR 3-ROLE WORKFLOW EXPLORER */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            {relatedProduct ? (
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full orbitex-pill-warm text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    {isHi ? "रेडी SaaS प्लेटफ़ॉर्म" : "Interactive Live Software Preview"}
                  </span>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold">
                    {pickLang(relatedProduct, "name", lang)}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {pickLang(relatedProduct, "description", lang)}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openDemoModal(relatedProduct)}
                      className="px-5 py-3 rounded-xl text-xs font-semibold btn-primary inline-flex items-center gap-2"
                    >
                      <MonitorPlay className="w-4 h-4" />
                      <span>{isHi ? "पर्सनलाइज़्ड डेमो लें" : "Book Full Walkthrough"}</span>
                    </button>
                    <Link
                      to={`/products/${relatedProduct.slug}`}
                      className="px-5 py-3 rounded-xl text-xs font-semibold btn-secondary inline-flex items-center gap-1"
                    >
                      <span>{isHi ? "प्रोडक्ट विवरण" : "Full Specs"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <ProductInteractivePreview product={relatedProduct} />
                </div>
              </div>
            ) : (
              <div className="rounded-3xl orbitex-glass p-6 sm:p-9 border border-[var(--border-accent)] space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                      {isHi ? "भूमिका-आधारित अनुभव" : "Role-Based Workflow Preview"}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                      {isHi ? `हर उपयोगकर्ता के लिए अलग सरल डैशबोर्ड` : `How Every Role Uses the ${ind.labelEn} Platform`}
                    </h2>
                  </div>

                  <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                    {ind.roles.map((r, i) => (
                      <button
                        key={r.key}
                        type="button"
                        onClick={() => setActiveRoleIdx(i)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          activeRoleIdx === i ? "btn-primary" : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {isHi ? r.labelHi : r.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                {activeRole && (
                  <div className="grid md:grid-cols-12 gap-6 items-center pt-2">
                    <div className="md:col-span-7 space-y-3">
                      <h3 className="font-display font-bold text-xl orbitex-text-accent">
                        {isHi ? activeRole.labelHi : activeRole.labelEn}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {activeRole.summaryEn}
                      </p>
                    </div>
                    <div className="md:col-span-5 space-y-2.5">
                      {activeRole.itemsEn.map((it, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl orbitex-card flex items-center gap-2.5 text-xs sm:text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>{it}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 4. SIX SPECIALIZED INDUSTRY MODULES */}
        <section className="py-16 border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "सॉफ्टवेयर मॉड्यूल्स" : "Dedicated Modules"}
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold">
                {isHi ? `${ind.labelHi} प्लेटफ़ॉर्म के मुख्य हिस्से` : `Modular Building Blocks for ${ind.labelEn}`}
              </h2>
            </div>

            <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ind.modules.map((mod, idx) => (
                <StaggerItem key={idx} index={idx}>
                  <SpotlightCard className="h-full p-6 space-y-3">
                    <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${TONE_CLASSES[ind.tone] || TONE_CLASSES.blue}`}>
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
          </div>
        </section>

        {/* 5. STEPS TO ENGAGE */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "कैसे शुरू करें" : "STEPS TO ENGAGE"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {isHi ? "प्रोजेक्ट ऑनबोर्डिंग के 4 सरल चरण" : "4-Step Path From Requirement to Live Operations"}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STEPS_TO_ENGAGE.map((st) => (
                <Link key={st.num} to={st.to} className="p-5 rounded-2xl orbitex-card hover:border-[var(--border-accent)] space-y-2.5">
                  <span
                    className="w-8 h-8 rounded-full text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm"
                    style={{ background: "var(--btn-grad)" }}
                  >
                    {st.num}
                  </span>
                  <h3 className="font-display font-bold text-sm">{isHi ? st.titleHi : st.titleEn}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">{isHi ? st.descHi : st.descEn}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. INDUSTRY FAQS */}
        <section className="py-12 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
              {isHi ? "अक्सर पूछे जाने वाले प्रश्न" : `Frequently Asked Questions — ${ind.labelEn}`}
            </h2>
            <FaqAccordion items={ind.faqs} lang={lang} />
          </div>
        </section>

        {/* 7. OTHER INDUSTRIES + CONVERSION BANNER */}
        <section className="py-14 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg">
                  {isHi ? "अन्य उद्योग समाधान" : "Explore Other Industries"}
                </h3>
                <Link to="/solutions" className="text-xs font-semibold orbitex-text-accent hover:underline">
                  {isHi ? "सभी 12 उद्योग →" : "All 12 Industries →"}
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {ind.siblings.map((sib) => (
                  <Link
                    key={sib.id}
                    to={`/solutions/${sib.id}`}
                    className="p-3.5 rounded-2xl orbitex-card hover:border-[var(--border-accent)] flex items-center gap-2.5 text-xs font-semibold"
                  >
                    <span className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${TONE_CLASSES[sib.tone] || TONE_CLASSES.blue}`}>
                      <DynamicIcon name={sib.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span className="truncate">{isHi ? sib.labelHi : sib.labelEn}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-3xl p-8 sm:p-12 orbitex-cta-band flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold orbitex-text-accent">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isHi ? "मुफ़्त बिज़नेस डिजिटल ऑडिट" : "Free Industry Digital Audit"}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {isHi
                    ? `अपने ${ind.labelHi} व्यवसाय को डिजिटल रूप से आगे बढ़ाएं`
                    : `Modernize Your ${ind.labelEn} Operations With Confidence`}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link to="/contact?tab=audit" className="px-6 py-3.5 rounded-2xl text-sm font-semibold btn-primary inline-flex items-center gap-2">
                  <span>{isHi ? "मुफ़्त ऑडिट चलाएं" : "Run Free Audit"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact?tab=meeting" className="px-6 py-3.5 rounded-2xl text-sm font-semibold btn-secondary inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 orbitex-text-accent" />
                  <span>{isHi ? "कॉल बुक करें" : "Book Consultation"}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (effectiveSlug) {
    if (detailLoading) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-6">
          <div className="h-72 rounded-3xl orbitex-card animate-pulse bg-[var(--bg-subtle)]/50" />
          <div className="grid sm:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-40 rounded-3xl orbitex-card animate-pulse bg-[var(--bg-subtle)]/50" />
            ))}
          </div>
        </div>
      );
    }

    if (detailError || !remoteDetail) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold">
            {isHi ? "सॉफ्टवेयर समाधान नहीं मिला" : "Software solution not found"}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {isHi
              ? "हमारे 50+ कैटेगरी व 500+ सॉफ्टवेयर डायरेक्टरी में अन्य समाधान देखें।"
              : "Explore all 500+ software systems across 50 business categories in our Solutions Directory."}
          </p>
          <Link to="/solutions" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-primary">
            <span>{isHi ? "← सभी 500+ सॉल्यूशंस देखें" : "← Back to Solutions Directory"}</span>
          </Link>
        </div>
      );
    }

    if (remoteDetail.type === "category") {
      const cat = remoteDetail.category;
      const catItems = remoteDetail.items || [];
      return (
        <div>
          <PageHeroBanner
            eyebrow={isHi ? `कैटेगरी #${cat.orderNo}` : `Category #${String(cat.orderNo).padStart(2, "0")}`}
            title={pickLang(cat, "name", lang)}
            subtitle={pickLang(cat, "description", lang)}
            image="/images/service-automation.jpg"
            imageAlt={pickLang(cat, "name", lang)}
            badgeRight={`${catItems.length} Software Systems`}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <Link to="/solutions" className="text-xs sm:text-sm font-semibold orbitex-text-accent hover:underline">
                ← {isHi ? "सभी 50 कैटेगरी (500 सॉल्यूशंस)" : "Back to All 50 Categories & 500 Solutions"}
              </Link>
              <Link to="/contact?tab=estimator" className="px-4 py-2 rounded-xl text-xs font-semibold btn-primary">
                {isHi ? "कस्टम कोटेशन माँगें" : "Request Category Quote"}
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {catItems.map((sol) => (
                <div
                  key={sol.id}
                  className="orbitex-card rounded-3xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex flex-col justify-between transition-all group"
                >
                  <Link to={`/solutions/${sol.slug}`} className="block flex-1">
                    <div className="relative h-40 bg-slate-950 overflow-hidden">
                      <img
                        src={resolveUploadUrl(sol.heroImage) || "/images/product-restaurantos.jpg"}
                        alt={pickLang(sol, "name", lang)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <h2 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                        {pickLang(sol, "name", lang)}
                      </h2>
                      <p className="text-xs font-medium orbitex-text-accent">{pickLang(sol, "tagline", lang)}</p>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{pickLang(sol, "summary", lang)}</p>
                    </div>
                  </Link>
                  <div className="px-5 pb-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <Link to={`/solutions/${sol.slug}`} className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1">
                      <span>{isHi ? "विस्तृत पेज खोलें" : "Open Details"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        openDemoModal({
                          isCatalogSolution: true,
                          slug: sol.slug,
                          nameEn: sol.nameEn,
                          nameHi: sol.nameHi,
                          taglineEn: sol.taglineEn,
                          taglineHi: sol.taglineHi,
                          categoryName: pickLang(cat, "name", lang),
                          relatedProductSlug: sol.relatedProductSlug || null
                        })
                      }
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl btn-secondary"
                    >
                      {isHi ? "डेमो माँगें" : "Request Demo"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return <SolutionDetailView detail={remoteDetail} />;
  }

  return <SolutionsDirectoryHub />;
}
