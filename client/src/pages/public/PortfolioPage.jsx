import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { Reveal, StaggerGrid, StaggerItem, SpotlightCard } from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";
import { getProjectImage } from "../../lib/mediaMap";

export function PortfolioPage() {
  const { slug } = useParams();
  const { lang } = useApp();
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/public/portfolio")
      .then((res) => setProjects(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  if (slug) {
    const proj = projects.find((p) => p.slug === slug);
    if (!loading && !proj) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold">Case study not found</h1>
          <Link to="/portfolio" className="orbitex-text-accent hover:underline">
            Back to Portfolio
          </Link>
        </div>
      );
    }

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <Link to="/portfolio" className="text-xs font-semibold orbitex-text-accent hover:underline">
          ← {lang === "hi" ? "सभी केस स्टडी" : "All Portfolio & Case Studies"}
        </Link>

        {proj && (
          <>
            <Reveal className="rounded-3xl orbitex-glass overflow-hidden border border-[var(--border-accent)]">
              <div className="relative h-64 sm:h-80 bg-slate-950">
                <img src={getProjectImage(proj)} alt={pickLang(proj, "title", lang)} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-elevated)] via-slate-950/40 to-transparent" />
              </div>
              <div className="p-8 sm:p-10 -mt-14 relative z-10 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-3 py-1 rounded-full orbitex-pill-accent font-semibold">
                    {proj.category}
                  </span>
                  <span className="text-[var(--text-secondary)]">{proj.clientType}</span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
                  {pickLang(proj, "title", lang)}
                </h1>
                <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                  {pickLang(proj, "summary", lang)}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {(proj.techStackJson || []).map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-mono orbitex-card">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-6">
              <SpotlightCard className="p-6 space-y-3">
                <h2 className="font-display font-bold text-xl orbitex-text-warm">
                  {lang === "hi" ? "मुख्य समस्या" : "Business Challenge"}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pickLang(proj, "challenge", lang)}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6 space-y-3">
                <h2 className="font-display font-bold text-xl orbitex-text-accent">
                  {lang === "hi" ? "तकनीकी समाधान" : "Engineered Solution"}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pickLang(proj, "solution", lang)}
                </p>
              </SpotlightCard>
            </div>

            <SpotlightCard className="p-7 space-y-4">
              <h2 className="font-display font-bold text-xl">
                {lang === "hi" ? "व्यावहारिक परिणाम" : "Operational Outcomes"}
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {(proj.outcomesJson || []).map((o, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pickItemLang(o, lang)}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-3xl orbitex-cta-band">
              <div>
                <h3 className="font-display font-bold text-lg">
                  {lang === "hi" ? "क्या आप ऐसा ही सिस्टम चाहते हैं?" : "Want a Similar Workflow for Your Business?"}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {lang === "hi" ? "लाइव डेमो देखें या अपनी आवश्यकता पर चर्चा करें।" : "Explore the live product preview or schedule a discovery call."}
                </p>
              </div>
              <div className="flex gap-3">
                {proj.liveDemoUrl && (
                  <Link to={proj.liveDemoUrl} className="px-5 py-2.5 rounded-xl text-xs font-semibold btn-secondary">
                    {lang === "hi" ? "इंटरैक्टिव प्रिव्यू" : "View Product Preview"}
                  </Link>
                )}
                <Link to="/contact?tab=meeting" className="px-5 py-2.5 rounded-xl text-xs font-semibold btn-primary">
                  {lang === "hi" ? "परामर्श बुक करें" : "Book Consultation"}
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  const categories = ["ALL", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = category === "ALL" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
      <PageHeroBanner
        eyebrow={lang === "hi" ? "पोर्टफोलियो और केस स्टडी" : "Portfolio & Case Studies"}
        title={
          lang === "hi"
            ? "वास्तविक सिस्टम आर्किटेक्चर और केस स्टडी"
            : "Real Architecture Blueprints & Case Studies"
        }
        subtitle={
          lang === "hi"
            ? "बिना नकली आंकड़ों के वास्तविक सॉफ्टवेयर कार्यप्रणाली और समाधान विवरण देखें।"
            : "Honest breakdowns of business challenges, relational engineering decisions, and workflow outcomes."
        }
        image="/images/service-web.jpg"
        imageAlt="Orbitex implementation portfolio"
        badgeRight="Verified Architecture Breakdowns"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-sm">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    active ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-cat-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-xl shadow"
                      style={{ background: "var(--btn-grad)" }}
                    />
                  )}
                  <span className="relative z-10">{cat === "ALL" ? (lang === "hi" ? "सभी केस स्टडी" : "All Case Studies") : cat}</span>
                </button>
              );
            })}
          </div>
          <span className="text-xs font-mono orbitex-text-accent">
            {filtered.length} {lang === "hi" ? "आर्किटेक्चर ब्लूप्रिंट" : "Verified Blueprints"}
          </span>
        </div>

      <StaggerGrid className="grid md:grid-cols-2 gap-6">
        {filtered.map((proj, idx) => (
          <StaggerItem key={proj.id} index={idx}>
            <SpotlightCard className="h-full overflow-hidden">
              <Link
                to={`/case-studies/${proj.slug}`}
                className="h-full flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-slate-950">
                    <img
                      src={getProjectImage(proj)}
                      alt={pickLang(proj, "title", lang)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-elevated)] via-slate-950/35 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#061539]/85 text-orange-300 border border-white/20 text-xs font-semibold backdrop-blur-md">
                      {proj.category}
                    </span>
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 text-[10px] font-mono backdrop-blur-md">
                      <Sparkles className="w-3 h-3" />
                      <span>Case Blueprint</span>
                    </span>
                  </div>

                  <div className="p-6 pb-4 space-y-2.5">
                    <div className="text-xs text-[var(--text-muted)]">{proj.clientType}</div>
                    <h2 className="font-display font-bold text-2xl group-hover:text-[var(--accent-primary)] transition-colors">
                      {pickLang(proj, "title", lang)}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {pickLang(proj, "summary", lang)}
                    </p>
                    <ul className="space-y-1.5 pt-2">
                      {(proj.outcomesJson || []).map((o, i) => (
                        <li key={i} className="text-xs flex items-start gap-2 text-[var(--text-secondary)]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{pickItemLang(o, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(proj.techStackJson || []).map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--bg-subtle)]">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold orbitex-text-accent inline-flex items-center gap-1 shrink-0">
                    Read Case Study <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGrid>
      </div>
    </div>
  );
}
