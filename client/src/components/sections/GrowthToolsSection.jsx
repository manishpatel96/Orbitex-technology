import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  SlidersHorizontal,
  ClipboardCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickItemLang } from "../../i18n";

export function GrowthToolsSection({ defaultTab = "roi" }) {
  const { t } = useTranslation();
  const { lang } = useApp();
  const [activeTab, setActiveTab] = useState(defaultTab);

  // --- ROI Calculator ---
  const [roi, setRoi] = useState({
    staffCount: 3,
    minutesSaved: 35,
    hourlyCost: 150,
    missedLeads: 8,
    avgOrderValue: 1200
  });
  const [roiLeadForm, setRoiLeadForm] = useState({ open: false, name: "", phone: "", loading: false, error: "", saved: false });

  const monthlyHours = Math.round(((roi.staffCount * roi.minutesSaved) / 60) * 26);
  const opsValue = Math.round(monthlyHours * roi.hourlyCost);
  const recoveredRevenue = Math.round(roi.missedLeads * roi.avgOrderValue * 0.3);
  const totalMonthlyImpact = opsValue + recoveredRevenue;
  const totalAnnualImpact = totalMonthlyImpact * 12;

  async function saveRoiLead(e) {
    e.preventDefault();
    setRoiLeadForm((p) => ({ ...p, loading: true, error: "" }));
    try {
      await api.post("/api/public/leads", {
        name: roiLeadForm.name,
        phone: roiLeadForm.phone,
        service: "ROI Calculator Estimate",
        source: "ROI_CALCULATOR",
        message: `Estimated ${monthlyHours} hrs/month saved (~₹${totalMonthlyImpact.toLocaleString("en-IN")}/mo operational impact). Staff: ${roi.staffCount}, Avg order: ₹${roi.avgOrderValue}`
      });
      setRoiLeadForm({ open: false, name: "", phone: "", loading: false, error: "", saved: true });
    } catch (err) {
      setRoiLeadForm((p) => ({
        ...p,
        loading: false,
        error: err.response?.data?.message || "Could not save estimate. Check name and valid phone."
      }));
    }
  }

  // --- Cost Estimator ---
  const projectTypes = [
    { id: "website", en: "Business Website", hi: "बिज़नेस वेबसाइट", baseMin: 14000, baseMax: 22000, weeks: "2–3" },
    { id: "platform", en: "Growth Site + CMS + CRM", hi: "वेबसाइट + एडमिन CMS + CRM", baseMin: 28000, baseMax: 42000, weeks: "3–5" },
    { id: "saas", en: "Industry SaaS Customization", hi: "इंडस्ट्री SaaS सेटअप", baseMin: 18000, baseMax: 35000, weeks: "2–4" },
    { id: "custom", en: "Custom Web Application", hi: "कस्टम सॉफ्टवेयर / पोर्टल", baseMin: 45000, baseMax: 85000, weeks: "5–9" }
  ];

  const moduleOptions = [
    { id: "bilingual", en: "English + Hindi Bilingual UI", hi: "अंग्रेजी + हिंदी द्विभाषी UI", addMin: 4000, addMax: 7000 },
    { id: "crm", en: "Lead CRM & Meeting Scheduler", hi: "लीड CRM और मीटिंग बुकिंग", addMin: 6000, addMax: 10000 },
    { id: "whatsapp", en: "WhatsApp / Email Workflow Alerts", hi: "WhatsApp / ईमेल अलर्ट ऑटोमेशन", addMin: 3500, addMax: 6000 },
    { id: "payments", en: "Online Payment / Billing Integration", hi: "पेमेंट गेटवे / बिलिंग", addMin: 5000, addMax: 9000 },
    { id: "blog", en: "SEO Blog & Audit Lead Magnet", hi: "SEO ब्लॉग और ऑडिट टूल", addMin: 4000, addMax: 6500 }
  ];

  const [estType, setEstType] = useState("platform");
  const [estModules, setEstModules] = useState(["bilingual", "crm"]);
  const [estForm, setEstForm] = useState({ name: "", phone: "", company: "", loading: false, error: "", submitted: false });

  const selectedTypeObj = projectTypes.find((p) => p.id === estType) || projectTypes[0];
  const modulesSum = estModules.reduce(
    (acc, id) => {
      const found = moduleOptions.find((m) => m.id === id);
      if (found) {
        acc.min += found.addMin;
        acc.max += found.addMax;
      }
      return acc;
    },
    { min: 0, max: 0 }
  );
  const estMin = selectedTypeObj.baseMin + modulesSum.min;
  const estMax = selectedTypeObj.baseMax + modulesSum.max;

  function toggleModule(id) {
    setEstModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function submitEstimatorQuote(e) {
    e.preventDefault();
    setEstForm((p) => ({ ...p, loading: true, error: "" }));
    try {
      await api.post("/api/public/leads", {
        name: estForm.name,
        phone: estForm.phone,
        company: estForm.company,
        service: `Project Estimate: ${selectedTypeObj.en}`,
        budgetRange: `₹${estMin.toLocaleString("en-IN")} – ₹${estMax.toLocaleString("en-IN")}`,
        source: "COST_ESTIMATOR",
        priority: "HIGH",
        message: `Selected type: ${selectedTypeObj.en}. Modules: ${estModules.join(", ") || "Base scope"}`
      });
      setEstForm({ name: "", phone: "", company: "", loading: false, error: "", submitted: true });
    } catch (err) {
      setEstForm((p) => ({
        ...p,
        loading: false,
        error: err.response?.data?.message || "Could not submit estimate. Please enter valid name and phone."
      }));
    }
  }

  // --- Business Audit ---
  const auditQuestions = [
    { key: "hasWebsite", en: "Do you have a dedicated business website?", hi: "क्या आपके व्यवसाय की अपनी वेबसाइट है?" },
    { key: "mobileOptimized", en: "Does it load fast and convert cleanly on mobile?", hi: "क्या यह मोबाइल पर तेज़ और स्पष्ट खुलती है?" },
    { key: "hasDigitalBilling", en: "Are bills/invoices generated digitally (not paper)?", hi: "क्या बिल या रसीद डिजिटल रूप से बनती हैं?" },
    { key: "hasCrmOrCustomerDb", en: "Do you track all inquiries & repeat clients in a CRM?", hi: "क्या सभी ग्राहक पूछताछ CRM में ट्रैक होती हैं?" },
    { key: "usesAutomatedFollowups", en: "Are appointment/payment follow-ups automated?", hi: "क्या अपॉइंटमेंट और पेमेंट रिमाइंडर ऑटोमेटेड हैं?" },
    { key: "tracksAnalytics", en: "Can you view daily sales & inquiry sources in one place?", hi: "क्या आप दैनिक बिक्री और लीड स्रोत एक जगह देखते हैं?" },
    { key: "googleBusinessProfile", en: "Is your Google Business Profile verified & updated?", hi: "क्या आपकी Google बिज़नेस प्रोफ़ाइल अपडेटेड है?" },
    { key: "onlineBookingOrOrdering", en: "Can customers book calls, tables, or orders online?", hi: "क्या ग्राहक ऑनलाइन बुकिंग या ऑर्डर कर सकते हैं?" }
  ];

  const [auditMeta, setAuditMeta] = useState({
    businessName: "",
    industry: "Restaurant / Cafe",
    contactName: "",
    phone: "",
    email: "",
    websiteUrl: ""
  });
  const [auditAnswers, setAuditAnswers] = useState({
    hasWebsite: true,
    mobileOptimized: false,
    hasDigitalBilling: false,
    hasCrmOrCustomerDb: false,
    usesAutomatedFollowups: false,
    tracksAnalytics: false,
    googleBusinessProfile: true,
    onlineBookingOrOrdering: false
  });
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditResult, setAuditResult] = useState(null);
  const [auditError, setAuditError] = useState("");

  async function submitAudit(e) {
    e.preventDefault();
    setAuditLoading(true);
    setAuditError("");
    try {
      const { data } = await api.post("/api/public/audits", {
        ...auditMeta,
        answers: auditAnswers
      });
      setAuditResult(data.data);
    } catch (err) {
      setAuditError(err.response?.data?.message || "Could not complete audit");
    } finally {
      setAuditLoading(false);
    }
  }

  return (
    <section id="growth-tools" className="py-20 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border"
            style={{
              background: "var(--bg-subtle)",
              borderColor: "var(--border-accent)",
              color: "var(--accent-primary)"
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t("sections.toolsTag")}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {t("sections.toolsTitle")}
          </h2>
          <p className="mt-3 text-[var(--text-secondary)]">
            {t("sections.toolsSub")}
          </p>
        </div>

        {/* Animated Tab Bar */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl orbitex-glass">
            {[
              { id: "roi", icon: Calculator, label: t("tools.tabs.roi") },
              { id: "estimator", icon: SlidersHorizontal, label: t("tools.tabs.estimator") },
              { id: "audit", icon: ClipboardCheck, label: t("tools.tabs.audit") }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    active ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="growth-tool-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl shadow-lg"
                      style={{ background: "var(--btn-grad)" }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Workbench Container */}
        <div className="rounded-3xl orbitex-glass p-6 sm:p-9 border border-[var(--border-accent)] shadow-2xl">
          <AnimatePresence mode="wait">
            {/* 1. ROI CALCULATOR */}
            {activeTab === "roi" && (
              <motion.div
                key="tab-roi"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold">{t("tools.roi.title")}</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {t("tools.roi.subtitle")}
                    </p>
                  </div>

                  {[
                    { key: "staffCount", label: t("tools.roi.staffCount"), min: 1, max: 25, step: 1, suffix: "" },
                    { key: "minutesSaved", label: t("tools.roi.hoursSavedPerDay"), min: 10, max: 180, step: 5, suffix: " min" },
                    { key: "hourlyCost", label: t("tools.roi.hourlyCost"), min: 60, max: 600, step: 10, prefix: "₹" },
                    { key: "missedLeads", label: t("tools.roi.missedLeads"), min: 0, max: 60, step: 1, suffix: "" },
                    { key: "avgOrderValue", label: t("tools.roi.avgOrderValue"), min: 200, max: 15000, step: 100, prefix: "₹" }
                  ].map((slider) => (
                    <div key={slider.key} className="p-3.5 rounded-2xl bg-[var(--bg-page)]/50 border border-[var(--border-subtle)] space-y-2">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-[var(--text-secondary)] font-medium">{slider.label}</span>
                        <span className="font-mono font-bold text-[var(--accent-primary)]">
                          {slider.prefix || ""}
                          {roi[slider.key].toLocaleString("en-IN")}
                          {slider.suffix || ""}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={slider.min}
                        max={slider.max}
                        step={slider.step}
                        value={roi[slider.key]}
                        onChange={(e) =>
                          setRoi((prev) => ({ ...prev, [slider.key]: Number(e.target.value) }))
                        }
                        className="w-full"
                        style={{ accentColor: "var(--accent-primary)" }}
                      />
                    </div>
                  ))}

                  <p className="text-xs text-[var(--text-muted)] pt-1">
                    {t("tools.roi.formulaNote")}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-3xl p-6 sm:p-7 orbitex-accent-panel space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl orbitex-card">
                      <div className="text-xs text-[var(--text-muted)]">
                        {t("tools.roi.monthlyHoursSaved")}
                      </div>
                      <div className="mt-1 font-display text-2xl font-extrabold orbitex-text-accent">
                        {monthlyHours} hrs
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl orbitex-card">
                      <div className="text-xs text-[var(--text-muted)]">
                        {t("tools.roi.monthlyOpsSavings")}
                      </div>
                      <div className="mt-1 font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        ₹{totalMonthlyImpact.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl orbitex-card border border-[var(--border-accent)]">
                    <div className="text-xs uppercase tracking-wider orbitex-text-warm font-semibold">
                      {t("tools.roi.annualPotential")}
                    </div>
                    <div className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold gradient-text">
                      ₹{totalAnnualImpact.toLocaleString("en-IN")}
                    </div>
                    <p className="mt-2 text-xs text-[var(--text-muted)]">
                      Ops value: ₹{opsValue.toLocaleString("en-IN")}/mo · Lead recovery: ₹
                      {recoveredRevenue.toLocaleString("en-IN")}/mo
                    </p>
                  </div>

                  {roiLeadForm.saved ? (
                    <div className="p-4 rounded-2xl bg-emerald-500/12 border border-emerald-500/30 text-sm text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {lang === "hi"
                          ? "आपका ROI अनुमान सेव हो गया है। हम जल्द संपर्क करेंगे!"
                          : "Estimate saved! Our solutions team will connect with a tailored workflow plan."}
                      </span>
                    </div>
                  ) : roiLeadForm.open ? (
                    <form onSubmit={saveRoiLead} className="space-y-2.5">
                      <input
                        required
                        minLength={2}
                        placeholder={t("forms.name")}
                        value={roiLeadForm.name}
                        onChange={(e) => setRoiLeadForm((p) => ({ ...p, name: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      <input
                        required
                        minLength={6}
                        placeholder={t("forms.phone")}
                        value={roiLeadForm.phone}
                        onChange={(e) => setRoiLeadForm((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      {roiLeadForm.error && (
                        <p className="text-xs text-rose-400">{roiLeadForm.error}</p>
                      )}
                      <button
                        type="submit"
                        disabled={roiLeadForm.loading}
                        className="w-full py-2.5 rounded-xl text-sm font-semibold btn-primary disabled:opacity-60"
                      >
                        {roiLeadForm.loading ? t("forms.submitting") : t("forms.submit")}
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRoiLeadForm((p) => ({ ...p, open: true }))}
                      className="w-full py-3.5 rounded-2xl text-sm font-semibold btn-primary inline-flex items-center justify-center gap-2"
                    >
                      <span>{t("tools.roi.cta")}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* 2. PROJECT COST ESTIMATOR */}
            {activeTab === "estimator" && (
              <motion.div
                key="tab-estimator"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold">{t("tools.estimator.title")}</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {t("tools.estimator.subtitle")}
                    </p>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider orbitex-text-accent">
                      {t("tools.estimator.projectType")}
                    </label>
                    <div className="mt-2.5 grid sm:grid-cols-2 gap-3">
                      {projectTypes.map((pt) => (
                        <button
                          key={pt.id}
                          type="button"
                          onClick={() => setEstType(pt.id)}
                          className={`p-4 rounded-2xl text-left border transition-all ${
                            estType === pt.id
                              ? "border-[var(--accent-primary)] orbitex-accent-panel shadow-md"
                              : "orbitex-card hover:border-[var(--border-accent)]"
                          }`}
                        >
                          <div className="font-display font-bold text-sm">{pickItemLang(pt, lang)}</div>
                          <div className="text-xs text-[var(--text-muted)] mt-1">
                            Base ₹{pt.baseMin.toLocaleString("en-IN")}+ · {pt.weeks} wks
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider orbitex-text-accent">
                      {t("tools.estimator.modules")}
                    </label>
                    <div className="mt-2.5 grid sm:grid-cols-2 gap-2.5">
                      {moduleOptions.map((mod) => {
                        const checked = estModules.includes(mod.id);
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => toggleModule(mod.id)}
                            className={`p-3.5 rounded-2xl text-left border flex items-center justify-between gap-2 transition-all ${
                              checked
                                ? "border-[var(--accent-secondary)] bg-[var(--bg-subtle)]"
                                : "orbitex-card hover:border-[var(--border-accent)]"
                            }`}
                          >
                            <span className="text-xs sm:text-sm font-medium">
                              {pickItemLang(mod, lang)}
                            </span>
                            <span
                              className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                                checked ? "text-white" : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                              }`}
                              style={checked ? { background: "var(--accent-secondary)" } : undefined}
                            >
                              {checked ? "✓" : "+"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-3xl p-6 sm:p-7 orbitex-accent-panel space-y-4">
                  <div>
                    <div className="text-xs uppercase tracking-wider orbitex-text-accent font-semibold">
                      {t("tools.estimator.estimateRange")}
                    </div>
                    <div className="mt-1 font-display text-3xl sm:text-4xl font-extrabold gradient-text">
                      ₹{estMin.toLocaleString("en-IN")} – ₹{estMax.toLocaleString("en-IN")}
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-secondary)]">
                      {t("tools.estimator.timeline")}: <strong>{selectedTypeObj.weeks} weeks</strong>
                    </div>
                  </div>

                  {estForm.submitted ? (
                    <div className="p-4 rounded-2xl bg-emerald-500/12 border border-emerald-500/30 text-sm text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>
                        {lang === "hi"
                          ? "आपका बजट स्कोप प्राप्त हो गया है। विस्तृत प्रस्ताव जल्द भेजा जाएगा।"
                          : "Scope received! We will prepare a transparent breakdown & schedule a call."}
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={submitEstimatorQuote} className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                      <input
                        required
                        minLength={2}
                        placeholder={t("forms.name")}
                        value={estForm.name}
                        onChange={(e) => setEstForm((p) => ({ ...p, name: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      <input
                        required
                        minLength={6}
                        placeholder={t("forms.phone")}
                        value={estForm.phone}
                        onChange={(e) => setEstForm((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      <input
                        placeholder={t("forms.company")}
                        value={estForm.company}
                        onChange={(e) => setEstForm((p) => ({ ...p, company: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      {estForm.error && (
                        <p className="text-xs text-rose-400">{estForm.error}</p>
                      )}
                      <button
                        type="submit"
                        disabled={estForm.loading}
                        className="w-full py-3.5 rounded-2xl text-sm font-semibold btn-primary inline-flex items-center justify-center gap-2 disabled:opacity-60"
                      >
                        <span>{estForm.loading ? t("forms.submitting") : t("tools.estimator.cta")}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            )}

            {/* 3. FREE BUSINESS AUDIT */}
            {activeTab === "audit" && (
              <motion.div
                key="tab-audit"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {auditResult ? (
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
                      <div className="flex items-center gap-5">
                        <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 80 80" className="w-20 h-20 -rotate-90">
                            <circle cx="40" cy="40" r="34" stroke="rgba(148,163,184,0.2)" strokeWidth="7" fill="none" />
                            <circle
                              cx="40"
                              cy="40"
                              r="34"
                              stroke="var(--accent-primary)"
                              strokeWidth="7"
                              fill="none"
                              strokeDasharray={213.6}
                              strokeDashoffset={213.6 - (213.6 * auditResult.score) / 100}
                              strokeLinecap="round"
                            />
                          </svg>
                          <span className="absolute font-display font-extrabold text-lg orbitex-text-accent">
                            {auditResult.score}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider orbitex-text-accent">
                            {auditResult.businessName} · {auditResult.industry}
                          </span>
                          <h3 className="font-display text-2xl font-bold mt-1">
                            {t("tools.audit.scoreLabel")}:{" "}
                            <span className="gradient-text">{auditResult.score} / 100</span>
                          </h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAuditResult(null)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold btn-secondary self-start"
                      >
                        {lang === "hi" ? "नया ऑडिट करें" : "Run Another Audit"}
                      </button>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-base mb-3">
                        {t("tools.audit.recommendationsTitle")}
                      </h4>
                      {(auditResult.recommendationsJson || []).length === 0 ? (
                        <div className="p-4 rounded-2xl bg-emerald-500/12 border border-emerald-500/30 text-sm text-emerald-700 dark:text-emerald-300">
                          {lang === "hi"
                            ? "शानदार! आपका व्यवसाय डिजिटल रूप से काफी मजबूत स्थिति में है।"
                            : "Strong baseline! Your core digital workflows are well covered."}
                        </div>
                      ) : (
                        <div className="grid md:grid-cols-2 gap-3">
                          {auditResult.recommendationsJson.map((rec, i) => (
                            <div key={i} className="p-4 rounded-2xl orbitex-card flex items-start gap-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 mt-0.5 ${
                                  rec.priority === "HIGH"
                                    ? "bg-rose-500/20 text-rose-400"
                                    : "bg-amber-500/20 text-amber-400"
                                }`}
                              >
                                {rec.priority}
                              </span>
                              <p className="text-sm text-[var(--text-secondary)]">
                                {lang === "hi" ? rec.titleHi : rec.titleEn}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submitAudit} className="grid lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <h3 className="font-display text-2xl font-bold">{t("tools.audit.title")}</h3>
                        <p className="text-sm text-[var(--text-secondary)] mt-1">
                          {t("tools.audit.subtitle")}
                        </p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {auditQuestions.map((q) => (
                          <button
                            key={q.key}
                            type="button"
                            onClick={() =>
                              setAuditAnswers((prev) => ({ ...prev, [q.key]: !prev[q.key] }))
                            }
                            className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm flex items-start justify-between gap-2 transition-colors ${
                              auditAnswers[q.key]
                                ? "border-emerald-500/50 bg-emerald-500/10"
                                : "orbitex-card"
                            }`}
                          >
                            <span>{pickItemLang(q, lang)}</span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 ${
                                auditAnswers[q.key]
                                  ? "bg-emerald-500 text-slate-950"
                                  : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                              }`}
                            >
                              {auditAnswers[q.key] ? (lang === "hi" ? "हाँ" : "YES") : lang === "hi" ? "नहीं" : "NO"}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-3 rounded-3xl p-6 orbitex-card">
                      <input
                        required
                        minLength={2}
                        placeholder={`${t("tools.audit.businessName")} *`}
                        value={auditMeta.businessName}
                        onChange={(e) => setAuditMeta((p) => ({ ...p, businessName: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      <select
                        value={auditMeta.industry}
                        onChange={(e) => setAuditMeta((p) => ({ ...p, industry: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      >
                        <option>Restaurant / Cafe</option>
                        <option>Salon / Spa</option>
                        <option>Auto Garage / Workshop</option>
                        <option>Coaching / Institute</option>
                        <option>Retail / Local Store</option>
                        <option>B2B / Services</option>
                      </select>
                      <input
                        required
                        minLength={2}
                        placeholder={`${t("tools.audit.contactName")} *`}
                        value={auditMeta.contactName}
                        onChange={(e) => setAuditMeta((p) => ({ ...p, contactName: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      <input
                        required
                        minLength={6}
                        placeholder={`${t("tools.audit.phone")} *`}
                        value={auditMeta.phone}
                        onChange={(e) => setAuditMeta((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      <input
                        placeholder={t("tools.audit.websiteUrl")}
                        value={auditMeta.websiteUrl}
                        onChange={(e) => setAuditMeta((p) => ({ ...p, websiteUrl: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                      />
                      {auditError && <p className="text-xs text-rose-400">{auditError}</p>}
                      <button
                        type="submit"
                        disabled={auditLoading}
                        className="w-full py-3.5 rounded-2xl text-sm font-semibold btn-primary disabled:opacity-60"
                      >
                        {auditLoading ? t("forms.submitting") : t("tools.audit.generateReport")}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
