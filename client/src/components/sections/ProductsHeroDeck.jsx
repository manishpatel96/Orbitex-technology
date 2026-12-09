import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MonitorPlay,
  Pause,
  Play,
  Sparkles,
  Layers,
  ShieldCheck,
  Zap
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { DynamicIcon } from "../common/IconMap";
import { Hero3DCanvas } from "../common/Hero3DCanvas";
import { getProductImage } from "../../lib/mediaMap";

const HERO_VIDEOS = [
  { src: "/videos/gemini_generated_video_629583ec.mp4", label: "Platform Reel 01" },
  { src: "/videos/gemini_generated_video_fa65cd6a.mp4", label: "Platform Reel 02" }
];

export function ProductsHeroDeck({
  products = [],
  activeIndex = 0,
  onSelectProduct,
  onJumpToStage
}) {
  const { lang, openDemoModal } = useApp();
  const isHi = lang === "hi";
  const [heroVideoIdx, setHeroVideoIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const videoRefs = useRef([]);
  const prevIdxRef = useRef(0);

  const applySlowRate = (el) => {
    if (!el) return;
    el.defaultPlaybackRate = 0.65;
    el.playbackRate = 0.65;
  };

  useEffect(() => {
    const idxChanged = prevIdxRef.current !== heroVideoIdx;
    prevIdxRef.current = heroVideoIdx;
    HERO_VIDEOS.forEach((_, idx) => {
      const vid = videoRefs.current[idx];
      if (!vid) return;
      applySlowRate(vid);
      if (idx === heroVideoIdx) {
        if (idxChanged) vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [heroVideoIdx]);

  useEffect(() => {
    if (!autoCycle || products.length <= 1) return;
    const id = setInterval(() => {
      onSelectProduct((activeIndex + 1) % products.length);
    }, 4600);
    return () => clearInterval(id);
  }, [autoCycle, activeIndex, products.length, onSelectProduct]);

  const activeProduct = products[activeIndex] || products[0];
  const metrics = activeProduct?.demoPreviewJson?.sampleMetrics || [];
  const modules = activeProduct?.modulesJson || [];

  return (
    <section className="relative pt-12 pb-16 lg:pt-18 lg:pb-22 bg-[#05081D] text-white overflow-hidden border-b border-white/10">
      {/* Slow 0.65x Crossfading Ambient Orbitex Reels */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {HERO_VIDEOS.map((vidItem, idx) => (
          <video
            key={vidItem.src}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={vidItem.src}
            autoPlay={idx === 0}
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => applySlowRate(e.currentTarget)}
            onPlay={(e) => applySlowRate(e.currentTarget)}
            onEnded={() => setHeroVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length)}
            className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.1] transition-opacity duration-700 ${
              heroVideoIdx === idx ? "opacity-75" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#04091b]/95 via-[#061132]/75 to-[#04091b]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04091b] via-transparent to-[#05081D]/50" />
      </div>

      {/* Subtle Constellation Particles */}
      <div className="pointer-events-none opacity-30">
        <Hero3DCanvas />
      </div>

      {/* Warm Corporate Orange & Royal Blue Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-20 w-96 h-96 rounded-full blur-[120px] bg-blue-600/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-8 w-80 h-80 rounded-full blur-[110px] bg-orange-500/20"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Command Intro & Interactive Suite Selector Pills */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-sky-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>
                {isHi
                  ? "ऑर्बिटेक्स रेडी-टू-लॉन्च SaaS प्लेटफ़ॉर्म"
                  : "Orbitex Ready-to-Deploy SaaS Suite"}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.06] text-white">
              <span>{isHi ? "स्मार्ट सॉफ्टवेयर जो " : "Industry Software "}</span>
              <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-orange-400 bg-clip-text text-transparent">
                {isHi ? "दैनिक संचालन चलाए" : "Engineered for Daily Operations"}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
              {isHi
                ? "हर उद्योग के लिए लाइव इंटरैक्टिव वर्कफ़्लो टेस्ट करें — मॉड्यूल बदलें, स्टेटस सिमुलेट करें और अपने व्यवसाय के लिए कस्टमाइज़्ड डेमो बुक करें।"
                : "Test live industry workflows directly in your browser. Switch suites, simulate daily tickets, and book a tailored walkthrough for your outlets."}
            </p>

            {/* Quick Interactive Suite Pill Selector */}
            {products.length > 0 && (
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                  {isHi ? "तुरंत प्लेटफ़ॉर्म चुनें:" : "Select Live Platform:"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {products.map((prod, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => {
                          setAutoCycle(false);
                          onSelectProduct(idx);
                        }}
                        className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          active
                            ? "border-orange-400/70 text-white shadow-lg"
                            : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-suite-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 28 }}
                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/80 to-orange-500/75"
                          />
                        )}
                        <DynamicIcon name={prod.icon} className="w-3.5 h-3.5 relative z-10" />
                        <span className="relative z-10">{pickLang(prod, "name", lang)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onJumpToStage}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold btn-primary"
              >
                <Zap className="w-4 h-4" />
                <span>{isHi ? "लाइव सैंडबॉक्स खोलें" : "Launch Live Sandbox"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {activeProduct && (
                <button
                  type="button"
                  onClick={() => openDemoModal(activeProduct)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all"
                >
                  <MonitorPlay className="w-4 h-4 text-orange-400" />
                  <span>
                    {isHi ? "डेमो बुक करें" : `Demo ${pickLang(activeProduct, "name", lang)}`}
                  </span>
                </button>
              )}
            </div>

            {/* Trust Micro-Bar */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {isHi ? "3–7 दिनों में लाइव सेटअप" : "3–7 Day Go-Live Setup"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                {isHi ? "रोल-बेस्ड स्टाफ लॉगिन" : "Role-Based Access (RBAC)"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-orange-400" />
                {isHi ? "GST व WhatsApp रेडी" : "GST & WhatsApp Ready"}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Animated 3D Orbital Suite Deck */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            onMouseEnter={() => setAutoCycle(false)}
            className="lg:col-span-6 relative"
          >
            {/* Outer Orbital Aura Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-500/30 via-transparent to-orange-500/30 blur-xl opacity-75"
            />

            {activeProduct ? (
              <div className="relative rounded-3xl overflow-hidden bg-[#061539]/90 backdrop-blur-xl border border-sky-400/35 shadow-2xl">
                {/* Deck Header Bar */}
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-[#040f2b]/90">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-[11px] font-mono text-sky-200 truncate">
                      orbitex.cloud / {activeProduct.slug}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                      {activeProduct.statusLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAutoCycle((p) => !p)}
                      title={autoCycle ? "Pause suite carousel" : "Auto-rotate suites"}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
                    >
                      {autoCycle ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                {/* Morphing Showcase Viewport */}
                <div className="relative h-60 sm:h-68 overflow-hidden bg-slate-950">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeProduct.slug}
                      src={getProductImage(activeProduct)}
                      alt={pickLang(activeProduct, "name", lang)}
                      initial={{ opacity: 0.2, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.15, scale: 0.98 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050d24] via-[#050d24]/45 to-transparent" />

                  {/* Rotating Subtle Orbit Ring Overlay Top-Right */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border border-dashed border-sky-400/50 animate-spin-slow" />
                      <div className="w-9 h-9 rounded-full bg-[#061539]/90 border border-white/20 flex items-center justify-center text-orange-400 shadow-lg">
                        <DynamicIcon name={activeProduct.icon} className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Overlay Identity + Pricing Pill */}
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`meta-${activeProduct.slug}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-orange-500/25 border border-orange-400/40 text-orange-200 mb-1.5">
                          {activeProduct.category}
                        </span>
                        <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                          {pickLang(activeProduct, "name", lang)}
                        </h2>
                        <p className="text-xs text-slate-300 line-clamp-1 max-w-md">
                          {pickLang(activeProduct, "tagline", lang)}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <Link
                      to={`/products/${activeProduct.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur-md border border-white/20 transition-colors"
                    >
                      <span>{isHi ? "विवरण" : "Full View"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Live Telemetry & Module Chips */}
                <div className="p-4 sm:p-5 space-y-3.5 bg-[#061539]">
                  {metrics.length > 0 && (
                    <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5">
                      {metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-white/5 border border-white/10"
                        >
                          <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
                          <div className="mt-0.5 font-display font-bold text-xs text-sky-300 truncate">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Module Chips */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {modules.map((mod, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/15 border border-sky-400/25 text-[11px] text-slate-200"
                      >
                        <Layers className="w-3 h-3 text-orange-400" />
                        <span>{pickItemLang(mod, lang)}</span>
                      </span>
                    ))}
                  </div>

                  {/* Segmented 4-Suite Stepper */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {products.map((p, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setAutoCycle(false);
                            onSelectProduct(idx);
                          }}
                          className={`relative p-2.5 rounded-xl border text-left transition-all ${
                            active
                              ? "border-orange-400/60 bg-white/10"
                              : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                            <span>0{idx + 1}</span>
                            <DynamicIcon name={p.icon} className={`w-3 h-3 ${active ? "text-orange-400" : "text-sky-400"}`} />
                          </div>
                          <div className="mt-1 font-display font-bold text-xs text-white truncate">
                            {pickLang(p, "name", lang)}
                          </div>
                          {active && (
                            <motion.div
                              layoutId="hero-deck-bar"
                              className="mt-1.5 h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-orange-400"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-96 rounded-3xl bg-white/5 border border-white/10 animate-pulse" />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
