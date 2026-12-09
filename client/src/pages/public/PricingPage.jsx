import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Minus, Sparkles, SlidersHorizontal } from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { GrowthToolsSection } from "../../components/sections/GrowthToolsSection";
import { Reveal, SpotlightCard } from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";

const COMPARISON_ROWS = [
  { labelEn: "Mobile-First Responsive UI", labelHi: "मोबाइल-प्रथम रिस्पॉन्सिव डिज़ाइन", values: [true, true, true, true] },
  { labelEn: "Admin CMS & Self-Edit Controls", labelHi: "एडमिन CMS और आसान कंटेंट कंट्रोल", values: [false, true, true, true] },
  { labelEn: "Integrated CRM & Lead Pipeline", labelHi: "एकीकृत CRM और लीड पाइपलाइन", values: [false, true, true, true] },
  { labelEn: "English + Hindi Bilingual Switching", labelHi: "अंग्रेजी + हिंदी द्विभाषी सुविधा", values: [false, true, true, true] },
  { labelEn: "Industry POS / Booking / Job Cards", labelHi: "इंडस्ट्री POS / बुकिंग / जॉब कार्ड", values: [false, false, true, true] },
  { labelEn: "Custom APIs, Payments & SLA Support", labelHi: "कस्टम API, पेमेंट और SLA सपोर्ट", values: [false, false, false, true] }
];

export function PricingPage() {
  const { lang, openDemoModal } = useApp();
  const isHi = lang === "hi";
  const [plans, setPlans] = useState([]);
  const [activeCategory, setActiveCategory] = useState("ALL");

  useEffect(() => {
    api.get("/api/public/pricing").then((res) => setPlans(res.data.data || []));
  }, []);

  const categories = ["ALL", ...Array.from(new Set(plans.map((p) => p.category).filter(Boolean)))];
  const visiblePlans =
    activeCategory === "ALL" ? plans : plans.filter((p) => p.category === activeCategory);

  return (
    <div className="overflow-x-hidden">
      <PageHeroBanner
        eyebrow={isHi ? "पारदर्शी पैकेज और मूल्य" : "Transparent Pricing & Packages"}
        title={
          isHi
            ? "स्पष्ट कीमतें, कोई छुपा शुल्क नहीं"
            : "Clear Investment Plans Built for Real ROI"
        }
        subtitle={
          isHi
            ? "अपनी व्यावसायिक आवश्यकता के अनुसार पैकेज चुनें या नीचे कॉस्ट एस्टीमेटर से अनुमान देखें।"
            : "Choose a ready package, compare capabilities side-by-side, or estimate a custom scope below."
        }
        image="/images/service-growth.jpg"
        imageAlt="Orbitex Transparent Packages"
        badgeRight={isHi ? "कोई छुपा शुल्क नहीं · स्पष्ट डिलीवरी" : "Zero Hidden Fees · Transparent Delivery"}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#growth-tools"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-primary"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{isHi ? "कस्टम बजट एस्टीमेटर खोलें ↓" : "Launch Cost Estimator ↓"}</span>
          </a>
          <button
            type="button"
            onClick={() => openDemoModal()}
            className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-secondary"
          >
            {isHi ? "मुफ़्त डेमो बुक करें" : "Request Live Demo"}
          </button>
        </div>
      </PageHeroBanner>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* Animated Category Filter Dock */}
        {categories.length > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-sm">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      active ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pricing-cat-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-xl shadow"
                        style={{ background: "var(--btn-grad)" }}
                      />
                    )}
                    <span className="relative z-10">
                      {cat === "ALL" ? (isHi ? "सभी प्लान्स" : "All Packages") : cat}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-mono orbitex-text-accent">
              {visiblePlans.length} {isHi ? "विकल्प उपलब्ध" : "Plans Displayed"}
            </span>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div
          className={`grid gap-6 ${
            visiblePlans.length === 1
              ? "max-w-md mx-auto"
              : visiblePlans.length === 2
              ? "md:grid-cols-2 max-w-4xl mx-auto"
              : visiblePlans.length === 3
              ? "md:grid-cols-3"
              : "md:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {visiblePlans.map((plan, idx) => (
            <Reveal key={plan.id} delay={idx * 0.05}>
              <SpotlightCard
                className={`h-full p-6 flex flex-col justify-between space-y-6 relative overflow-hidden ${
                  plan.isRecommended
                    ? "orbitex-accent-panel border-2 border-[var(--accent-primary)] shadow-2xl"
                    : ""
                }`}
              >
                {plan.isRecommended && (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ background: "var(--btn-grad)" }}
                    />
                    <span
                      className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full text-[11px] font-bold text-white shadow-sm"
                      style={{ background: "var(--btn-grad)" }}
                    >
                      <Sparkles className="w-3 h-3" />
                      {isHi ? "सबसे लोकप्रिय" : "Most Popular"}
                    </span>
                  </>
                )}

                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider orbitex-text-accent font-semibold">
                      {plan.category}
                    </span>
                    <h2 className="font-display font-bold text-xl mt-1">
                      {pickLang(plan, "name", lang)}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                      {pickLang(plan, "subtitle", lang)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)]">
                    <div className="font-display text-3xl font-extrabold gradient-text">
                      {pickLang(plan, "priceDisplay", lang)}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{plan.billingCycle}</div>
                  </div>

                  <ul className="space-y-2.5">
                    {(plan.featuresJson || []).map((feat, i) => (
                      <li key={i} className="text-xs flex items-start gap-2 text-[var(--text-secondary)]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{pickItemLang(feat, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.category === "SAAS" ? (
                  <button
                    type="button"
                    onClick={() => openDemoModal()}
                    className={`w-full py-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
                      plan.isRecommended ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    <span>{pickLang(plan, "ctaLabel", lang)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    to={`/contact?service=${encodeURIComponent(plan.nameEn)}`}
                    className={`w-full py-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
                      plan.isRecommended ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    <span>{pickLang(plan, "ctaLabel", lang)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Enterprise Plan Comparison Matrix */}
        <Reveal className="rounded-3xl orbitex-glass p-5 sm:p-8 border border-[var(--border-subtle)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest orbitex-text-accent">
                {isHi ? "फ़ीचर तुलना" : "Side-by-Side Feature Blueprint"}
              </span>
              <h2 className="font-display text-2xl font-bold mt-0.5">
                {isHi ? "प्लान तुलना मैट्रिक्स" : "Capability Comparison Matrix"}
              </h2>
            </div>
            <a href="#growth-tools" className="text-xs font-semibold orbitex-text-accent hover:underline">
              {isHi ? "कस्टम कोटेशन गणना करें ↓" : "Calculate Custom Budget ↓"}
            </a>
          </div>

          <p className="sm:hidden text-[11px] font-mono text-[var(--text-muted)] mb-2">
            {isHi ? "← सभी प्लान देखने के लिए बाएँ/दाएँ स्वाइप करें →" : "← Swipe horizontally to compare all plans →"}
          </p>

          <div className="overflow-x-auto -mx-1 px-1 pb-1">
            <table className="w-full text-left text-xs sm:text-sm min-w-[600px]">
              <thead className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <tr>
                  <th className="py-3 pr-4">Capability</th>
                  <th className="py-3 px-4 text-center">Business Launch</th>
                  <th className="py-3 px-4 text-center orbitex-text-accent bg-[var(--bg-subtle)] rounded-t-xl font-bold">
                    Growth Platform ★
                  </th>
                  <th className="py-3 px-4 text-center">Industry SaaS</th>
                  <th className="py-3 pl-4 text-center">Custom Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[var(--bg-subtle)]/50 transition-colors">
                    <td className="py-3.5 pr-4 font-medium">
                      {isHi ? row.labelHi : row.labelEn}
                    </td>
                    {row.values.map((v, colIdx) => (
                      <td
                        key={colIdx}
                        className={`py-3.5 px-4 text-center ${colIdx === 1 ? "bg-[var(--bg-subtle)]/40" : ""}`}
                      >
                        {v ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto" />
                        ) : (
                          <Minus className="w-4 h-4 text-[var(--text-muted)] mx-auto opacity-50" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>

      <GrowthToolsSection defaultTab="estimator" />
    </div>
  );
}
