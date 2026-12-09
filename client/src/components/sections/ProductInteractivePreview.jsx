import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MonitorPlay,
  CheckCircle2,
  Layers,
  Sparkles,
  RefreshCw,
  Radio,
  Pause,
  Play,
  ArrowUpRight,
  Activity,
  ShieldCheck
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { DynamicIcon } from "../common/IconMap";
import { getProductImage } from "../../lib/mediaMap";

const SUITE_TELEMETRY = {
  restaurantos: {
    moduleFocusEn: ["Live Counter Queue", "Active QR Tables", "Kitchen KOT Board", "Stock Thresholds"],
    moduleFocusHi: ["लाइव काउंटर क्यू", "सक्रिय QR टेबल", "किचन KOT बोर्ड", "स्टॉक अलर्ट्स"],
    eventsEn: [
      "KOT #109 fired to kitchen · Table T-04",
      "QR Order #110 paid via UPI · ₹640",
      "Daily GST register synced for tally"
    ],
    eventsHi: [
      "KOT #109 किचन में भेजा गया · टेबल T-04",
      "QR ऑर्डर #110 UPI से भुगतान · ₹640",
      "दैनिक GST रजिस्टर ऑटो-सिंक हुआ"
    ],
    efficiency: [88, 94, 82, 91]
  },
  salonos: {
    moduleFocusEn: ["Chair & Stylist Slots", "VIP Repeat Profiles", "Commission Payouts", "Prepaid Wallets"],
    moduleFocusHi: ["चेयर व स्टाइलिस्ट स्लॉट", "VIP ग्राहक प्रोफ़ाइल", "कमीशन पेआउट", "मेंबरशिप वॉलेट"],
    eventsEn: [
      "WhatsApp reminder sent · 11:30 AM (Riya)",
      "Prepaid membership debited · ₹2,100",
      "Stylist commission split updated live"
    ],
    eventsHi: [
      "WhatsApp बुकिंग रिमाइंडर भेजा गया · 11:30 AM",
      "मेंबरशिप वॉलेट से ₹2,100 डेबिट",
      "स्टाइलिस्ट कमीशन लाइव अपडेट हुआ"
    ],
    efficiency: [92, 87, 95, 89]
  },
  "garage-pro": {
    moduleFocusEn: ["Service Bay Queue", "Spares Consumption", "Digital Estimate Bill", "90-Day Recall Alerts"],
    moduleFocusHi: ["सर्विस बे क्यू", "पार्ट्स इन्वेंटरी", "डिजिटल एस्टीमेट बिल", "90-दिन सर्विस अलर्ट"],
    eventsEn: [
      "JC-409 estimate approved by customer · ₹4,850",
      "Spare brake pad deducted from Rack B",
      "Annual service SMS reminder queued"
    ],
    eventsHi: [
      "JC-409 एस्टीमेट ग्राहक द्वारा स्वीकृत · ₹4,850",
      "ब्रेक पैड इन्वेंटरी से ऑटो-कम हुआ",
      "वार्षिक सर्विस रिमाइंडर क्यू में जोड़ा गया"
    ],
    efficiency: [86, 91, 93, 84]
  },
  coachingos: {
    moduleFocusEn: ["Cohort Timetable", "Installment Tracker", "Biometric / App Attendance", "Weekly Scorecards"],
    moduleFocusHi: ["बैच टाइमटेबल", "फीस किस्त ट्रैकर", "दैनिक उपस्थिति", "साप्ताहिक स्कोरकार्ड"],
    eventsEn: [
      "Batch A attendance synced · 46/48 present",
      "Fee due WhatsApp nudge delivered cleanly",
      "Friday test scorecard PDF published"
    ],
    eventsHi: [
      "बैच A उपस्थिति सिंक · 46/48 उपस्थित",
      "फीस रिमाइंडर WhatsApp द्वारा भेजा गया",
      "साप्ताहिक टेस्ट स्कोरकार्ड PDF जारी"
    ],
    efficiency: [94, 89, 96, 90]
  }
};

const DEFAULT_TELEMETRY = {
  moduleFocusEn: ["Primary Workspace", "Workflow Automation", "Role Approvals", "Analytics Sync"],
  moduleFocusHi: ["मुख्य वर्कस्पेस", "वर्कफ़्लो ऑटोमेशन", "रोल अप्रूवल", "रिपोर्ट सिंक"],
  eventsEn: [
    "Workflow checkpoint verified in real time",
    "Role-based permissions audit logged",
    "Instant WhatsApp notification triggered"
  ],
  eventsHi: [
    "वर्कफ़्लो चेकपॉइंट रियल-टाइम सत्यापित",
    "रोल अनुमतियाँ सुरक्षित लॉग हुईं",
    "WhatsApp नोटिफिकेशन ट्रिगर हुआ"
  ],
  efficiency: [90, 88, 93, 87]
};

export function ProductInteractivePreview({ product, autoPulseDefault = false, showFooterLink = false }) {
  const { lang, openDemoModal } = useApp();
  const isHi = lang === "hi";
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [simulatedTick, setSimulatedTick] = useState(0);
  const [autoPulse, setAutoPulse] = useState(autoPulseDefault);

  useEffect(() => {
    setActiveModuleIdx(0);
    setSimulatedTick(0);
  }, [product?.id]);

  useEffect(() => {
    setAutoPulse(autoPulseDefault);
  }, [autoPulseDefault]);

  useEffect(() => {
    if (!autoPulse) return;
    const timer = setInterval(() => {
      setSimulatedTick((t) => (t + 1) % 3);
    }, 3400);
    return () => clearInterval(timer);
  }, [autoPulse]);

  if (!product) return null;

  const preview = product.demoPreviewJson || {};
  const modules = product.modulesJson || [];
  const metrics = preview.sampleMetrics || [];
  const sampleItems = preview.sampleItems || [];
  const heroImg = getProductImage(product);

  const telemetry = SUITE_TELEMETRY[product.slug] || DEFAULT_TELEMETRY;
  const focusList = isHi ? telemetry.moduleFocusHi : telemetry.moduleFocusEn;
  const eventsList = isHi ? telemetry.eventsHi : telemetry.eventsEn;
  const activeEvent = eventsList[(simulatedTick + activeModuleIdx) % eventsList.length];
  const utilization = telemetry.efficiency[activeModuleIdx % telemetry.efficiency.length] + (simulatedTick === 1 ? 3 : simulatedTick === 2 ? -2 : 0);

  const statusCycle = isHi
    ? ["प्रगति पर · सक्रिय", "सत्यापित व तैयार", "पूर्ण · अलर्ट भेजा गया"]
    : ["Active · In Progress", "Verified & Ready", "Completed · Synced"];

  const activeModuleLabel = modules[activeModuleIdx]
    ? pickItemLang(modules[activeModuleIdx], lang)
    : "Overview";
  const activeModuleSlug = String(
    modules[activeModuleIdx]?.en || activeModuleLabel || "overview"
  )
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return (
    <div className="rounded-3xl orbitex-glass overflow-hidden border border-[var(--border-accent)] shadow-2xl relative group">
      {/* Subtle Top Scanning Shimmer */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-40%", "140%"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-0 left-0 w-1/3 h-[2px] z-20 bg-gradient-to-r from-transparent via-orange-400 to-sky-400"
      />

      {/* OS Window Chrome */}
      <div className="px-4 sm:px-5 py-3 border-b border-white/10 bg-[#07183b] text-slate-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="ml-1 text-[11px] sm:text-xs font-mono text-slate-300 truncate">
            demo.orbitex/{product.slug}
            <span className="text-sky-400">/{activeModuleSlug}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAutoPulse((prev) => !prev)}
            title={autoPulse ? "Pause live feed simulation" : "Auto-play live feed simulation"}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono border transition-colors ${
              autoPulse
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                : "bg-white/10 text-slate-300 border-white/15 hover:text-white"
            }`}
          >
            {autoPulse ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
            <span>{autoPulse ? "AUTO LIVE" : "PAUSED"}</span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-sky-300 border border-sky-400/35">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            {preview.highlightTitle || product.statusLabel}
          </span>
        </div>
      </div>

      {/* Product Visual Viewport + Animated Telemetry Toast */}
      <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-950">
        <motion.img
          key={heroImg}
          src={heroImg}
          alt={pickLang(product, "name", lang)}
          initial={{ scale: 1.06 }}
          animate={{ scale: autoPulse ? 1.02 : 1 }}
          transition={{ duration: 6, ease: "easeOut" }}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050d24] via-[#050d24]/55 to-transparent" />

        {/* Live Telemetry Floating Ticker Top-Left */}
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${product.slug}-${activeModuleIdx}-${simulatedTick}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#061539]/90 border border-sky-400/35 backdrop-blur-md text-[11px] text-slate-100 shadow-lg max-w-full"
            >
              <Radio className="w-3.5 h-3.5 text-emerald-400 shrink-0 animate-pulse" />
              <span className="truncate">{activeEvent}</span>
            </motion.div>
          </AnimatePresence>

          <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-200 text-[10px] font-mono backdrop-blur-md shrink-0">
            <Activity className="w-3 h-3" />
            {utilization}% {isHi ? "सक्रिय" : "Efficiency"}
          </span>
        </div>

        {/* Bottom Identity + Interactive Controls */}
        <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#07183b]/90 backdrop-blur-md border border-sky-400/40 flex items-center justify-center text-sky-300 shadow-lg">
              <DynamicIcon name={product.icon} className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-white leading-tight">
                {pickLang(product, "name", lang)}
              </h4>
              <p className="text-xs text-slate-300">{product.category}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSimulatedTick((t) => (t + 1) % 3)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900/85 hover:bg-slate-800 text-slate-100 border border-white/15 backdrop-blur-md transition-transform active:scale-95"
              title="Simulate next workflow state"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-orange-400 transition-transform duration-300 ${
                  simulatedTick > 0 ? "rotate-180" : ""
                }`}
              />
              <span className="hidden sm:inline">{isHi ? "वर्कफ़्लो टेस्ट" : "Step State"}</span>
            </button>

            <button
              type="button"
              onClick={() => openDemoModal(product)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-primary"
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>{isHi ? "लाइव डेमो लें" : "Book Demo"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 space-y-4">
        {/* Interactive Module Switcher Dock */}
        {modules.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              {modules.map((mod, idx) => {
                const active = activeModuleIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveModuleIdx(idx)}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      active
                        ? "text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`mod-pill-${product.slug}`}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl shadow"
                        style={{ background: "var(--btn-grad)" }}
                      />
                    )}
                    <Layers className="w-3 h-3 relative z-10" />
                    <span className="relative z-10">{pickItemLang(mod, lang)}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated Module Utilization Bar */}
            <div className="flex items-center gap-3 px-1">
              <span className="text-[11px] font-medium text-[var(--text-muted)] shrink-0">
                {focusList[activeModuleIdx % focusList.length]}
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${Math.min(100, Math.max(40, utilization))}%` }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  className="h-full rounded-full"
                  style={{ background: "var(--btn-grad)" }}
                />
              </div>
              <span className="font-mono text-[11px] font-bold orbitex-text-accent shrink-0">
                {utilization}%
              </span>
            </div>
          </div>
        )}

        {/* Simulated Live Metrics Grid */}
        {metrics.length > 0 && (
          <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-3">
            {metrics.map((m, idx) => {
              const highlighted = (activeModuleIdx + idx) % metrics.length === 0;
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border transition-all ${
                    highlighted
                      ? "bg-[var(--bg-subtle)] border-[var(--border-accent)]"
                      : "bg-[var(--bg-page)]/65 border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="text-[11px] text-[var(--text-muted)] truncate">{m.label}</div>
                  <div className="mt-1 font-display font-bold text-xs sm:text-sm orbitex-text-accent truncate">
                    {m.value}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Animated Operational Queue */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${product.slug}-${activeModuleIdx}-${simulatedTick}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" style={{ color: "var(--accent-primary)" }} />
                {activeModuleLabel}
              </span>
              <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                {isHi ? `स्टेप #${simulatedTick + 1} लाइव` : `Step #${simulatedTick + 1} Live`}
              </span>
            </div>

            {sampleItems.map((item, idx) => {
              const stepIdx = simulatedTick === 0 ? idx % 3 : (idx + simulatedTick) % statusCycle.length;
              const rotatedStatus = simulatedTick === 0 ? item.status : statusCycle[stepIdx];
              const isCompleted = stepIdx === 2;
              const isInProgress = stepIdx === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.045 }}
                  className="p-3 rounded-2xl bg-[var(--bg-page)]/75 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:translate-x-1 flex items-center justify-between gap-3 text-xs transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ml-0.5 ${
                          isInProgress ? "bg-orange-500 animate-pulse" : "bg-sky-500 animate-pulse"
                        }`}
                      />
                    )}
                    <div className="truncate">
                      <div className="font-semibold text-[var(--text-primary)] truncate">{item.title}</div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">{rotatedStatus}</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg orbitex-pill-accent font-mono text-[11px] shrink-0">
                    {item.meta}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Enterprise Sync Strip */}
        <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{isHi ? "रोल-बेस्ड लॉगिन · WhatsApp व GST रेडी" : "RBAC Security · WhatsApp & GST Synced"}</span>
          </span>
          {showFooterLink && (
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center gap-1 font-semibold orbitex-text-accent hover:underline"
            >
              <span>{isHi ? "पूर्ण प्रोडक्ट पेज" : "Open Full Suite"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
