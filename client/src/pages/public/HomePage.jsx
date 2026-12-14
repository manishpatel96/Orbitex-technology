import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Calendar,
  MonitorPlay,
  Layers,
  Star,
  Zap,
  Compass,
  Code2,
  Pause,
  Play,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { DynamicIcon } from "../../components/common/IconMap";
import { Hero3DCanvas } from "../../components/common/Hero3DCanvas";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  SpotlightCard
} from "../../components/common/MotionPrimitives";
import { GrowthToolsSection } from "../../components/sections/GrowthToolsSection";
import { ProductInteractivePreview } from "../../components/sections/ProductInteractivePreview";
import { getServiceImage, getProductImage, getProjectImage } from "../../lib/mediaMap";
import { SERVICE_MEGA_COLUMNS, STEPS_TO_ENGAGE, TONE_CLASSES } from "../../data/megaMenuData";

const CAPABILITY_TICKER = [
  "Custom Web Applications",
  "RestaurantOS · POS & QR Menu",
  "SalonOS · Smart Booking",
  "Garage Pro · Job Cards",
  "CoachingOS · Batch & Fees",
  "CRM & Lead Automation",
  "English + Hindi Bilingual",
  "MySQL + Prisma Security"
];

const HERO_VIDEOS = [
  { src: "/videos/gemini_generated_video_629583ec.mp4", label: "Showcase Reel 01" },
  { src: "/videos/gemini_generated_video_fa65cd6a.mp4", label: "Showcase Reel 02" }
];

export function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { bootstrap, lang, openDemoModal, openCommandPalette } = useApp();
  const {
    sections = [],
    services = [],
    products = [],
    projects = [],
    testimonials = [],
    solutionCategories = [],
    prioritySolutions = [],
    solutionStats = {}
  } = bootstrap;

  const [selectedProdIdx, setSelectedProdIdx] = useState(0);
  const [heroStageIdx, setHeroStageIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [heroVideoIdx, setHeroVideoIdx] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [homeCatalogSearch, setHomeCatalogSearch] = useState("");
  const heroVideoRefs = useRef([]);
  const prevHeroVideoIdxRef = useRef(0);

  const applySlowRate = (el) => {
    if (!el) return;
    el.defaultPlaybackRate = 0.65;
    el.playbackRate = 0.65;
  };

  useEffect(() => {
    const idxChanged = prevHeroVideoIdxRef.current !== heroVideoIdx;
    prevHeroVideoIdxRef.current = heroVideoIdx;

    HERO_VIDEOS.forEach((_, idx) => {
      const vid = heroVideoRefs.current[idx];
      if (!vid) return;
      applySlowRate(vid);
      if (idx === heroVideoIdx && videoPlaying) {
        if (idxChanged) vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [heroVideoIdx, videoPlaying]);

  useEffect(() => {
    if (!autoCycle) return;
    const id = setInterval(() => {
      setHeroStageIdx((prev) => (prev + 1) % 3);
    }, 5200);
    return () => clearInterval(id);
  }, [autoCycle]);

  const heroSec = sections.find((s) => s.pageSlug === "home" && s.sectionKey === "hero");
  const trustSec = sections.find((s) => s.pageSlug === "home" && s.sectionKey === "trust");
  const ctaSec = sections.find((s) => s.pageSlug === "home" && s.sectionKey === "cta");

  const activeProduct = products[selectedProdIdx] || products[0];

  const heroStages = [
    {
      key: "discover",
      num: "01",
      icon: Compass,
      title: t("hero.steps.discover.title"),
      desc: t("hero.steps.discover.desc"),
      badge: lang === "hi" ? "डिस्कवरी" : "Analytics & Audit",
      image: "/images/service-growth.jpg",
      metricLabel: lang === "hi" ? "डिजिटल स्पष्टता" : "Operational Clarity",
      metricValue: lang === "hi" ? "रियल-टाइम डेटा" : "Live KPI Visibility"
    },
    {
      key: "build",
      num: "02",
      icon: Code2,
      title: t("hero.steps.build.title"),
      desc: t("hero.steps.build.desc"),
      badge: "React · Node · MySQL",
      image: "/images/dark-code-desk.jpg",
      metricLabel: lang === "hi" ? "आर्किटेक्चर" : "Platform Stack",
      metricValue: lang === "hi" ? "मोबाइल-फर्स्ट UI" : "Mobile-First + RBAC"
    },
    {
      key: "grow",
      num: "03",
      icon: Zap,
      title: t("hero.steps.grow.title"),
      desc: t("hero.steps.grow.desc"),
      badge: "CRM + Automation",
      image: "/images/about-team-workspace.jpg",
      metricLabel: lang === "hi" ? "टीम व ग्रोथ" : "Conversion Funnel",
      metricValue: lang === "hi" ? "ऑटोमेटेड फॉलो-अप" : "CRM + WhatsApp Sync"
    }
  ];

  const rawHeroTitle = heroSec ? pickLang(heroSec, "title", lang) : "Technology That Powers Your Business.";
  const titleWords = rawHeroTitle.split(" ");
  const headlineStart = titleWords.slice(0, Math.max(1, titleWords.length - 3)).join(" ");
  const headlineAccent = titleWords.slice(Math.max(1, titleWords.length - 3)).join(" ");

  const featuredService = services[0];
  const secondaryServices = services.slice(1, 4);

  return (
    <div className="overflow-x-hidden">
      {/* 1. CINEMATIC FULL-BLEED VIDEO HERO & INTERACTIVE WORKBENCH */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-24 bg-[#05081D] text-white overflow-hidden border-b border-white/10">
        {/* Seamless Crossfading Dual-Video Hero Layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {HERO_VIDEOS.map((vidItem, idx) => (
            <video
              key={vidItem.src}
              ref={(el) => {
                heroVideoRefs.current[idx] = el;
              }}
              src={vidItem.src}
              autoPlay={idx === 0}
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={(e) => applySlowRate(e.currentTarget)}
              onPlay={(e) => applySlowRate(e.currentTarget)}
              onEnded={() => setHeroVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length)}
              className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.12] transition-opacity duration-700 ${
                heroVideoIdx === idx ? "opacity-85" : "opacity-0"
              }`}
            />
          ))}
          {/* Subtle Directional Navy Vignette so Orbitex Video Shines + Copy Stays Razor-Sharp */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#04091b]/90 via-[#050c24]/55 to-[#04091b]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04091b]/85 via-transparent to-[#05081D]/45" />
        </div>

        {/* Light Constellation Overlay */}
        <div className="pointer-events-none opacity-25">
          <Hero3DCanvas />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md text-xs font-semibold border border-white/20 text-sky-200 shadow-xs transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>
                  {lang === "hi"
                    ? `${solutionStats.categories || 50}+ बिज़नेस कैटेगरी · ${solutionStats.solutions || 500}+ सॉफ्टवेयर सॉल्यूशंस`
                    : `${solutionStats.categories || 50}+ Categories · ${solutionStats.solutions || 500}+ Software Solutions`}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-orange-300" />
              </Link>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.05] text-white drop-shadow-sm">
                <span>{headlineStart} </span>
                <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-orange-400 bg-clip-text text-transparent">
                  {headlineAccent}
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-100 max-w-xl leading-relaxed font-medium">
                {heroSec
                  ? pickLang(heroSec, "subtitle", lang)
                  : "Smart software. Powerful automation. Better business growth."}
              </p>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                {heroSec ? pickLang(heroSec, "body", lang) : ""}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold btn-primary"
                >
                  <span>{lang === "hi" ? "हमारे 500+ सॉफ्टवेयर समाधान देखें" : "Explore Our Software Solutions"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact?tab=meeting"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold bg-white/12 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all"
                >
                  <Calendar className="w-4 h-4 text-orange-400" />
                  <span>{t("hero.ctaSecondary")}</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="font-semibold text-slate-200">
                  {lang === "hi" ? "लाइव डेमो देखें:" : "Check Live Demos:"}
                </span>
                <a
                  href="https://restaurant-os-pi-nine.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-orange-300 hover:underline transition-colors"
                >
                  RestaurantOS <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://coaching-os-xi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-orange-300 hover:underline transition-colors"
                >
                  CoachingOS <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Clean Hairline Clarity Strip */}
              <div className="pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {lang === "hi" ? "वेबसाइट, SaaS और CRM" : "Websites, SaaS & CRM"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {lang === "hi" ? "खरीदने से पहले लाइव डेमो" : "Interactive Live Demos"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {lang === "hi" ? "अंग्रेजी + हिंदी सपोर्ट" : "English + Hindi Ready"}
                </span>
                <a
                  href="#growth-tools"
                  className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-orange-300 hover:underline transition-colors"
                >
                  {t("hero.ctaAudit")} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 font-mono text-[10px] text-white">
                    Ctrl+K
                  </kbd>
                  <span>{lang === "hi" ? "तुरंत खोजें" : "Quick Search"}</span>
                </button>
              </div>
            </motion.div>

            {/* Right Interactive Enterprise Workbench + Background Video Reel Controls */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              onMouseEnter={() => setAutoCycle(false)}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-3xl overflow-hidden orbitex-card border border-[var(--border-accent)] shadow-2xl">
                {/* Sleek Browser Window Bar */}
                <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between bg-[var(--bg-surface)]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-[11px] font-mono text-[var(--text-muted)]">
                      orbitex.platform / {heroStages[heroStageIdx].key}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border"
                      style={{
                        background: "var(--bg-subtle)",
                        borderColor: "var(--border-accent)",
                        color: "var(--accent-primary)"
                      }}
                    >
                      {heroStages[heroStageIdx].badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAutoCycle((p) => !p)}
                      title={autoCycle ? "Pause preview rotation" : "Resume preview rotation"}
                      className="p-1 rounded-md hover:bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                    >
                      {autoCycle ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                {/* Live Animated Photo Viewport */}
                <div className="relative h-60 sm:h-72 overflow-hidden bg-slate-950">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={heroStages[heroStageIdx].image}
                      src={heroStages[heroStageIdx].image}
                      alt={heroStages[heroStageIdx].title}
                      initial={{ opacity: 0.25, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2 }}
                      transition={{ duration: 0.45 }}
                      className="w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400">
                        Phase {heroStages[heroStageIdx].num}
                      </span>
                      <div className="font-display font-bold text-lg sm:text-xl leading-tight">
                        {heroStages[heroStageIdx].desc}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Segmented Stage Bar */}
                <div className="p-3 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] grid grid-cols-1 min-[420px]:grid-cols-3 gap-2">
                  {heroStages.map((stage, idx) => {
                    const active = heroStageIdx === idx;
                    const Icon = stage.icon;
                    return (
                      <button
                        key={stage.key}
                        type="button"
                        onClick={() => {
                          setAutoCycle(false);
                          setHeroStageIdx(idx);
                        }}
                        className={`relative px-3 py-2.5 rounded-xl border text-left transition-all ${
                          active
                            ? "border-[var(--border-accent)] bg-[var(--bg-subtle)]"
                            : "border-[var(--border-subtle)] hover:border-[var(--border-accent)]/60"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-mono font-bold" style={{ color: "var(--accent-primary)" }}>
                            {stage.num}
                          </span>
                          <Icon className="w-3.5 h-3.5" style={{ color: "var(--accent-secondary)" }} />
                        </div>
                        <div className="mt-1 font-display font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                          {stage.title}
                        </div>
                        {active && (
                          <motion.div
                            layoutId="hero-stage-underline"
                            className="mt-2 h-[2.5px] rounded-full"
                            style={{ background: "var(--btn-grad)" }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Workbench Footer CTA */}
                <div className="px-4 py-3 bg-[var(--bg-subtle)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: "var(--accent-primary)" }}>
                      {heroStages[heroStageIdx].metricLabel}
                    </div>
                    <div className="font-display font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                      {heroStages[heroStageIdx].metricValue}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDemoModal(products[0] || null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-primary shrink-0"
                  >
                    <MonitorPlay className="w-3.5 h-3.5" />
                    <span>{lang === "hi" ? "लाइव डेमो देखें" : "Launch Demo"}</span>
                  </button>
                </div>
              </div>

              {/* Discreet Background Video Reel Controls */}
              <div className="mt-3 flex items-center justify-end text-[11px] text-slate-300">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#04091b]/70 backdrop-blur-md border border-white/15">
                  <button
                    type="button"
                    onClick={() => setVideoPlaying((p) => !p)}
                    title={videoPlaying ? "Pause background video" : "Play background video"}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    {videoPlaying ? <Pause className="w-3 h-3 text-orange-400" /> : <Play className="w-3 h-3 text-sky-300" />}
                    <span className="font-mono">{videoPlaying ? "Live Reel" : "Paused"}</span>
                  </button>
                  <span className="text-white/25">|</span>
                  {HERO_VIDEOS.map((v, i) => (
                    <button
                      key={v.src}
                      type="button"
                      onClick={() => {
                        setHeroVideoIdx(i);
                        setVideoPlaying(true);
                      }}
                      className={`px-2 py-0.5 rounded-full font-mono transition-colors ${
                        heroVideoIdx === i
                          ? "bg-blue-600 text-white"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE CAPABILITY TICKER */}
      <div
        className="border-y border-white/10 text-slate-200 py-3.5 overflow-hidden"
        style={{ backgroundColor: "var(--bg-utility)" }}
      >
        <div className="animate-marquee gap-8 items-center">
          {[...CAPABILITY_TICKER, ...CAPABILITY_TICKER].map((item, i) => (
            <div key={i} className="inline-flex items-center gap-3 px-4 text-xs sm:text-sm font-medium whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--accent-primary)" }} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. VISUAL INDUSTRY GALLERY */}
      {products.length > 0 && (
        <section className="py-16 lg:py-20 bg-[var(--bg-page)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent-primary)" }}>
                  {lang === "hi" ? "व्यवसाय-विशेष प्लेटफ़ॉर्म" : "Built For Real Businesses"}
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
                  {lang === "hi"
                    ? "हर उद्योग के लिए समर्पित सॉफ्टवेयर और डिजिटल अनुभव"
                    : "Purpose-Built Platforms Across Core Industries"}
                </h2>
              </div>
              <Link
                to="/solutions"
                className="text-xs sm:text-sm font-semibold hover:underline inline-flex items-center gap-1 shrink-0"
                style={{ color: "var(--accent-primary)" }}
              >
                <span>{lang === "hi" ? "सभी 12 उद्योग" : "Explore All 12 Industries"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.slice(0, 4).map((prod) => (
                <Link
                  key={prod.id}
                  to={`/products/${prod.slug}`}
                  className="group relative h-72 rounded-3xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all shadow-xl"
                >
                  <img
                    src={getProductImage(prod)}
                    alt={pickLang(prod, "name", lang)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-950/75 backdrop-blur-md text-sky-300 border border-white/15">
                      {prod.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 space-y-1">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-orange-300 transition-colors">
                      {pickLang(prod, "name", lang)}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      {pickLang(prod, "tagline", lang)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3B. 500+ SOFTWARE PORTFOLIO & PRIORITY SOLUTIONS HUB */}
      <section className="py-16 lg:py-20 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-accent)] text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
                <Layers className="w-3.5 h-3.5" />
                {lang === "hi" ? "50+ बिज़नेस कैटेगरी · 500+ सॉल्यूशंस" : "50+ Categories · 500+ Software Portfolio"}
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
                {lang === "hi"
                  ? "हर उद्योग के लिए 500 तैयार व कस्टमाइज़ेबल सॉफ्टवेयर प्रोजेक्ट्स"
                  : "Discover Solutions for 50+ Business Categories"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                {lang === "hi"
                  ? "रेस्टोरेंट, कोचिंग, सैलून, हॉस्पिटल, फार्मेसी, गैराज, होटल व रिटेल POS — सेटअप + किफ़ायती मासिक सब्सक्रिप्शन + मेंटेनेंस सपोर्ट मॉडल।"
                  : "One-time setup + affordable monthly SaaS subscription + reliable maintenance SLA across high-demand local and enterprise industries."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const term = homeCatalogSearch.trim();
                  navigate(term ? `/solutions?q=${encodeURIComponent(term)}` : "/solutions");
                }}
                className="relative flex-1 sm:w-72"
              >
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={homeCatalogSearch}
                  onChange={(e) => setHomeCatalogSearch(e.target.value)}
                  placeholder={lang === "hi" ? "500 सॉफ्टवेयर खोजें (जैसे Gym, POS)..." : "Search 500+ software (Gym, POS)..."}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs sm:text-sm outline-none focus:border-[var(--accent-primary)]"
                />
              </form>
              <Link
                to={homeCatalogSearch.trim() ? `/solutions?q=${encodeURIComponent(homeCatalogSearch.trim())}` : "/solutions"}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-primary shrink-0"
              >
                <span>{lang === "hi" ? "सभी 500 सॉल्यूशंस देखें" : "Explore All 500"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Priority Top 10 High-Demand Software Launchpads */}
          {prioritySolutions.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-orange-400" />
                  {lang === "hi" ? "शीर्ष 10 उच्च-मांग बिज़नेस सॉफ्टवेयर (Priority Top 10)" : "Top 10 High-Demand Business Launches"}
                </span>
                <span className="hidden sm:inline font-mono text-[11px] text-[var(--accent-primary)]">
                  Setup + Monthly SaaS + Maintenance
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {prioritySolutions.slice(0, 10).map((sol) => (
                  <Link
                    key={sol.id}
                    to={`/solutions/${sol.slug}`}
                    className="group orbitex-card p-4 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-500/15 text-orange-500 border border-orange-500/25">
                        #{String(sol.priorityRank).padStart(2, "0")} Priority
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-1">
                        {pickLang(sol, "name", lang)}
                      </h3>
                      <p className="text-[11px] text-[var(--text-muted)] line-clamp-2 mt-0.5">
                        {pickLang(sol, "tagline", lang)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Highlighted Categories Strip (Preview of All 50 Categories) */}
          {solutionCategories.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <span>{lang === "hi" ? "50 प्रमुख उद्योग श्रेणियाँ (प्रीव्यू)" : "Featured Categories Out of 50"}</span>
                <Link to="/solutions" className="hover:underline text-[var(--accent-primary)] inline-flex items-center gap-1">
                  <span>{lang === "hi" ? "सभी 50 कैटेगरी खोलें" : "View All 50 Categories"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                {solutionCategories.slice(0, 12).map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/solutions?category=${cat.slug}`}
                    className="group p-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all flex items-center gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center shrink-0 text-[var(--accent-primary)] group-hover:scale-105 transition-transform">
                      <DynamicIcon name={cat.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-[var(--text-muted)]">
                        #{String(cat.orderNo).padStart(2, "0")} · {cat._count?.solutions || 10} Apps
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-primary)] truncate group-hover:text-[var(--accent-primary)]">
                        {pickLang(cat, "name", lang)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. ASYMMETRICAL BENTO SERVICES SECTION (Crisp Contrast Editorial Band) */}
      <section className="py-20 lg:py-24 orbitex-light-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 text-blue-700 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t("sections.pillarsTag")}
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
                {trustSec ? pickLang(trustSec, "title", lang) : "Your Business Deserves Better Technology."}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                {trustSec ? pickLang(trustSec, "subtitle", lang) : ""}
              </p>
            </Reveal>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-primary shrink-0 self-start"
            >
              <span>{t("sections.viewAll")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {featuredService && (
              <Link
                to={`/services/${featuredService.slug}`}
                className="lg:col-span-6 rounded-3xl light-card overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-950">
                  <img
                    src={getServiceImage(featuredService)}
                    alt={pickLang(featuredService, "title", lang)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-2xl text-white flex items-center justify-center shadow-lg"
                      style={{ background: "var(--btn-grad)" }}
                    >
                      <DynamicIcon name={featuredService.icon} className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white">
                      {featuredService.startingPrice}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <h3 className="font-display font-bold text-2xl text-slate-900 group-hover:text-blue-700 transition-colors">
                    {pickLang(featuredService, "title", lang)}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pickLang(featuredService, "summary", lang)}
                  </p>
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-blue-700">
                    <span>{t("sections.learnMore")}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            )}

            <div className="lg:col-span-6 grid gap-5">
              {secondaryServices.map((srv) => (
                <Link
                  key={srv.id}
                  to={`/services/${srv.slug}`}
                  className="rounded-2xl light-card p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 group"
                >
                  <div className="w-full sm:w-40 h-32 rounded-xl overflow-hidden shrink-0 bg-slate-900 relative">
                    <img
                      src={getServiceImage(srv)}
                      alt={pickLang(srv, "title", lang)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors">
                        {pickLang(srv, "title", lang)}
                      </h3>
                      <span className="text-[11px] font-bold text-blue-700 shrink-0">
                        {srv.startingPrice}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {pickLang(srv, "summary", lang)}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                      {t("sections.learnMore")} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Interactive Specialized Capability Preview Strip */}
          <div className="mt-10 pt-8 border-t border-slate-200/80 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_MEGA_COLUMNS.map((col) => (
              <div key={col.headingEn} className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                  {lang === "hi" ? col.headingHi : col.headingEn}
                </div>
                <div className="space-y-1.5">
                  {col.items.slice(0, 3).map((item) => (
                    <Link
                      key={item.id}
                      to={item.to}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-800 hover:text-blue-700 transition-colors py-0.5"
                    >
                      <span className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${TONE_CLASSES[item.tone] || TONE_CLASSES.blue}`}>
                        <DynamicIcon name={item.icon} className="w-3 h-3" />
                      </span>
                      <span className="truncate">{lang === "hi" ? item.labelHi : item.labelEn}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. READY SAAS PRODUCTS & INTERACTIVE SIMULATOR */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <Reveal className="max-w-2xl">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider"
                style={{
                  background: "var(--bg-subtle)",
                  borderColor: "var(--border-accent)",
                  color: "var(--accent-primary)"
                }}
              >
                {t("sections.productsTag")}
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {t("sections.productsTitle")}
              </h2>
              <p className="mt-2.5 text-[var(--text-secondary)]">
                {t("sections.productsSub")}
              </p>
            </Reveal>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline shrink-0"
              style={{ color: "var(--accent-primary)" }}
            >
              <span>{t("sections.viewAll")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {products.length > 0 && (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                {products.map((prod, idx) => {
                  const active = idx === selectedProdIdx;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => setSelectedProdIdx(idx)}
                      className={`relative w-full text-left p-4 rounded-2xl border transition-all ${
                        active
                          ? "border-[var(--border-accent)] bg-[var(--bg-subtle)] shadow-lg"
                          : "orbitex-card hover:border-[var(--border-accent)]/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={getProductImage(prod)}
                            alt={pickLang(prod, "name", lang)}
                            className="w-16 h-14 rounded-xl object-cover shrink-0 border border-[var(--border-subtle)]"
                          />
                          <div className="min-w-0">
                            <h3 className="font-display font-bold text-base truncate">
                              {pickLang(prod, "name", lang)}
                            </h3>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-2">
                              {pickLang(prod, "tagline", lang)}
                            </p>
                          </div>
                        </div>
                        {prod.badgeText && (
                          <span
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold border shrink-0"
                            style={{
                              background: "var(--bg-elevated)",
                              borderColor: "var(--border-accent)",
                              color: "var(--accent-primary)"
                            }}
                          >
                            {prod.badgeText}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 space-y-4">
                <ProductInteractivePreview product={activeProduct} />
                {activeProduct && (
                  <div className="flex flex-wrap items-center justify-between gap-3 px-2">
                    <p className="text-xs text-[var(--text-muted)]">
                      {activeProduct.pricingSummary}
                    </p>
                    <Link
                      to={`/products/${activeProduct.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                      style={{ color: "var(--accent-primary)" }}
                    >
                      <span>{t("sections.learnMore")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. CONNECTED STEPS TO ENGAGE */}
      <section className="py-20 lg:py-24 border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent-primary)" }}>
              {lang === "hi" ? "शुरुआत कैसे करें" : "STEPS TO ENGAGE"}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
              {t("sections.workflowTitle")}
            </h2>
          </Reveal>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] opacity-35"
              style={{ background: "var(--btn-grad)" }}
            />

            <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS_TO_ENGAGE.map((step, i) => (
                <StaggerItem key={step.num} index={i}>
                  <Link to={step.to} className="block h-full">
                    <SpotlightCard className="h-full p-6">
                      <div
                        className="w-11 h-11 rounded-2xl text-white font-mono font-bold text-sm flex items-center justify-center shadow-lg mb-5"
                        style={{ background: "var(--btn-grad)" }}
                      >
                        {step.num}
                      </div>
                      <h3 className="font-display font-bold text-lg">
                        {lang === "hi" ? step.titleHi : step.titleEn}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {lang === "hi" ? step.descHi : step.descEn}
                      </p>
                    </SpotlightCard>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE GROWTH LAB */}
      <GrowthToolsSection />

      {/* 8. PORTFOLIO & ARCHITECTURE CASE STUDIES */}
      <section className="py-20 lg:py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <Reveal className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent-primary)" }}>
                {t("sections.portfolioTag")}
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
                {t("sections.portfolioTitle")}
              </h2>
              <p className="mt-2.5 text-[var(--text-secondary)]">
                {t("sections.portfolioSub")}
              </p>
            </Reveal>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
              style={{ color: "var(--accent-primary)" }}
            >
              <span>{t("sections.viewAll")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerGrid className="grid md:grid-cols-2 gap-6">
            {projects.slice(0, 4).map((proj, idx) => (
              <StaggerItem key={proj.id} index={idx}>
                <SpotlightCard className="h-full overflow-hidden">
                  <Link to={`/case-studies/${proj.slug}`} className="h-full flex flex-col justify-between group">
                    <div>
                      <div className="relative h-56 overflow-hidden bg-slate-950">
                        <img
                          src={getProjectImage(proj)}
                          alt={pickLang(proj, "title", lang)}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                        <div className="absolute top-4 left-4 flex items-center gap-2 text-xs">
                          <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-orange-300 border border-white/15 font-semibold">
                            {proj.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 pb-4">
                        <div className="text-xs text-[var(--text-muted)]">{proj.clientType}</div>
                        <h3 className="mt-1.5 font-display font-bold text-xl group-hover:text-[var(--accent-primary)] transition-colors">
                          {pickLang(proj, "title", lang)}
                        </h3>
                        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                          {pickLang(proj, "summary", lang)}
                        </p>
                        <ul className="mt-4 space-y-1.5">
                          {(proj.outcomesJson || []).slice(0, 2).map((out, i) => (
                            <li key={i} className="text-xs flex items-start gap-2 text-[var(--text-secondary)]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{pickItemLang(out, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {(proj.techStackJson || []).slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-semibold inline-flex items-center gap-1" style={{ color: "var(--accent-primary)" }}>
                        Case Study <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. TRANSPARENT TRUST & TEAM STUDIO */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="rounded-3xl orbitex-glass overflow-hidden border border-[var(--border-accent)]/40">
            <div className="grid lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[260px] bg-slate-950">
                <img
                  src="/images/about-team-workspace.jpg"
                  alt="Orbitex engineering team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-950/20 to-slate-950/50 hidden lg:block" />
              </div>

              <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-sky-300 text-xs font-semibold border border-blue-500/20">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{t("sections.trustTag")}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">
                    {t("sections.trustTitle")}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {t("sections.trustSub")}
                  </p>
                </div>

                {testimonials.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {testimonials.slice(0, 2).map((item) => (
                      <div key={item.id} className="p-5 rounded-2xl orbitex-card space-y-3">
                        <div className="flex items-center gap-1 text-amber-400">
                          {Array.from({ length: item.rating || 5 }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          "{pickLang(item, "quote", lang)}"
                        </p>
                        <div className="pt-2 border-t border-[var(--border-subtle)]">
                          <div className="font-semibold text-xs">{item.authorName}</div>
                          <div className="text-[11px] text-[var(--text-muted)]">{item.roleOrCompany}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl orbitex-card space-y-2">
                      <Layers className="w-5 h-5" style={{ color: "var(--accent-primary)" }} />
                      <h4 className="font-display font-bold text-sm">
                        {lang === "hi" ? "पारदर्शी कीमत व स्कोप" : "Transparent Pricing & Scope"}
                      </h4>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {lang === "hi"
                          ? "प्रोजेक्ट शुरू होने से पहले ही स्पष्ट लागत, टाइमलाइन और डिलीवरेबल्स तय होते हैं।"
                          : "Clear milestones, published starter pricing, and interactive scope estimates before any commitment."}
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl orbitex-card space-y-2">
                      <MonitorPlay className="w-5 h-5" style={{ color: "var(--accent-secondary)" }} />
                      <h4 className="font-display font-bold text-sm">
                        {lang === "hi" ? "लाइव डेमो पहले देखें" : "Live Demos Before You Commit"}
                      </h4>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {lang === "hi"
                          ? "खरीदने से पहले RestaurantOS, SalonOS या अपने कस्टम प्रोटोटाइप का व्यावहारिक डेमो देखें।"
                          : "Walk through real modules and database-backed workflows tailored to your business type."}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. ENTERPRISE ENGINEERING & SECURITY STANDARDS */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl orbitex-card p-6 sm:p-8 border border-[var(--border-subtle)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest" style={{ color: "var(--accent-primary)" }}>
                  {lang === "hi" ? "एंटरप्राइज़ इंजीनियरिंग मानक" : "Enterprise Engineering Standards"}
                </span>
                <h3 className="font-display font-bold text-xl mt-1">
                  {lang === "hi"
                    ? "सुरक्षित, स्केलेबल और ऑडिट-रेडी आर्किटेक्चर"
                    : "Built on Security, Relational Integrity & Maintainable Code"}
                </h3>
              </div>
              <Link
                to="/about"
                className="text-xs font-semibold hover:underline inline-flex items-center gap-1 shrink-0"
                style={{ color: "var(--accent-primary)" }}
              >
                <span>{lang === "hi" ? "आर्किटेक्चर जानें" : "Our Engineering Principles"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: "MySQL + Prisma", sub: "Relational Schema" },
                { label: "httpOnly JWT", sub: "Cookie Session Auth" },
                { label: "RBAC Permissions", sub: "4 Role Tiers" },
                { label: "Audit Trail", sub: "Admin Action Logs" },
                { label: "Zod Validation", sub: "Strict API Contracts" },
                { label: "Bilingual CMS", sub: "English + Hindi" }
              ].map((spec, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[var(--bg-page)] border border-[var(--border-subtle)]">
                  <div className="font-mono text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                    {spec.label}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{spec.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CONVERSION BANNER (Second Ambient Video Showcase) */}
      <section className="py-12 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal
            className="relative overflow-hidden rounded-[2rem] p-9 sm:p-16 text-center bg-[#05081D] text-white border border-white/15 shadow-2xl"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <video
                src="/videos/gemini_generated_video_fa65cd6a.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onLoadedMetadata={(e) => applySlowRate(e.currentTarget)}
                onPlay={(e) => applySlowRate(e.currentTarget)}
                className="w-full h-full object-cover object-center scale-[1.12] opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04091b]/88 via-[#050d24]/60 to-[#04091b]/80" />
            </div>

            <div className="relative z-10">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white drop-shadow-sm">
                {ctaSec ? pickLang(ctaSec, "title", lang) : "Ready to Grow Your Business?"}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
                {ctaSec
                  ? pickLang(ctaSec, "subtitle", lang)
                  : "Let's discuss your business challenges and find the right technology solution."}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                <Link
                  to="/contact?tab=meeting"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-semibold btn-primary"
                >
                  <span>{ctaSec ? pickLang(ctaSec, "ctaLabel", lang) : "Request a Free Consultation"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openDemoModal(products[0] || null)}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl text-sm font-semibold bg-white/12 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all"
                >
                  <MonitorPlay className="w-4 h-4 text-orange-400" />
                  <span>{t("sections.bookDemo")}</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
