import { useState, useEffect } from "react";
import { X, CheckCircle2, Sparkles, MonitorPlay } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";

export function DemoRequestModal() {
  const { demoModal, closeDemoModal, bootstrap, lang } = useApp();
  const { open, product } = demoModal;
  const products = bootstrap.products || [];

  const [selectedSlug, setSelectedSlug] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    businessName: "",
    businessType: "",
    preferredDate: "",
    notes: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState({ type: "", message: "" });

  const customSolution = product?.isCatalogSolution ? product : null;
  const activeProduct = customSolution
    ? products.find((p) => p.slug === customSolution.relatedProductSlug) || null
    : products.find((p) => p.slug === selectedSlug) || product;

  useEffect(() => {
    if (open) {
      if (product?.isCatalogSolution) {
        setSelectedSlug(product.relatedProductSlug || "");
        setForm((prev) => ({
          ...prev,
          businessType: product.categoryName || prev.businessType
        }));
      } else {
        setSelectedSlug(product?.slug || products[0]?.slug || "");
      }
      setResult({ type: "", message: "" });
    }
  }, [open, product, products]);

  useEffect(() => {
    if (!open) return;
    function handleEsc(e) {
      if (e.key === "Escape") closeDemoModal();
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, closeDemoModal]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setResult({ type: "", message: "" });
    try {
      const { data } = await api.post("/api/public/demos", {
        ...form,
        productId: activeProduct?.id,
        productSlug: activeProduct?.slug,
        solutionTitle: customSolution ? customSolution.nameEn : undefined,
        solutionSlug: customSolution ? customSolution.slug : undefined
      });
      setResult({ type: "success", message: data.message });
      setForm({
        name: "",
        phone: "",
        email: "",
        businessName: "",
        businessType: "",
        preferredDate: "",
        notes: ""
      });
    } catch (err) {
      setResult({
        type: "error",
        message: err.response?.data?.message || "Could not submit demo request"
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDemoModal}
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 py-6 bg-black/70 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-2xl orbitex-card shadow-2xl my-auto"
          >
            <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between orbitex-accent-panel">
              <div className="flex items-center gap-2.5">
                <MonitorPlay className="w-5 h-5" style={{ color: "var(--accent-primary)" }} />
                <h3 className="font-display font-bold text-lg">
                  {lang === "hi" ? "लाइव सॉफ्टवेयर डेमो बुक करें" : "Book a Personalized Software Demo"}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeDemoModal}
                className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-5">
              {/* Interactive Preview Panel */}
              <div className="md:col-span-2 p-5 bg-[var(--bg-page)]/60 border-b md:border-b-0 md:border-r border-[var(--border-subtle)] space-y-4">
                {customSolution ? (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
                      {lang === "hi" ? "चयनित सॉफ्टवेयर समाधान" : "Selected Solution"}
                    </div>
                    <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-accent)] space-y-1.5">
                      <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                        {pickLang(customSolution, "name", lang)}
                      </div>
                      {customSolution.categoryName && (
                        <div className="text-[11px] font-medium text-[var(--accent-primary)]">
                          {customSolution.categoryName}
                        </div>
                      )}
                      {customSolution.taglineEn && (
                        <p className="text-xs text-[var(--text-secondary)]">
                          {pickLang(customSolution, "tagline", lang)}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
                      {lang === "hi" ? "सॉफ्टवेयर चुनें" : "Select Product"}
                    </label>
                    <select
                      value={selectedSlug}
                      onChange={(e) => setSelectedSlug(e.target.value)}
                      className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.slug}>
                          {pickLang(p, "name", lang)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {activeProduct && (
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-400">
                      <Sparkles className="w-3 h-3" />
                      {activeProduct.statusLabel}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {pickLang(activeProduct, "tagline", lang)}
                    </p>
                    <ul className="space-y-1.5">
                      {(activeProduct.featuresJson || []).slice(0, 4).map((f, idx) => (
                        <li key={idx} className="text-xs flex items-start gap-1.5 text-[var(--text-secondary)]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{pickItemLang(f, lang)}</span>
                        </li>
                      ))}
                    </ul>
                    {activeProduct.pricingSummary && (
                      <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-300">
                        {activeProduct.pricingSummary}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Form */}
              <div className="md:col-span-3 p-6">
                {result.type === "success" ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="font-display text-xl font-bold">
                      {lang === "hi" ? "डेमो अनुरोध प्राप्त हुआ!" : "Demo Request Confirmed!"}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)]">{result.message}</p>
                    <button
                      type="button"
                      onClick={closeDemoModal}
                      className="px-6 py-2.5 rounded-xl text-sm font-semibold btn-primary"
                    >
                      {lang === "hi" ? "ठीक है" : "Done"}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1 text-[var(--text-secondary)]">
                          {lang === "hi" ? "आपका नाम *" : "Your Name *"}
                        </label>
                        <input
                          required
                          minLength={2}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1 text-[var(--text-secondary)]">
                          {lang === "hi" ? "फ़ोन / WhatsApp *" : "Phone / WhatsApp *"}
                        </label>
                        <input
                          required
                          minLength={6}
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1 text-[var(--text-secondary)]">
                          {lang === "hi" ? "व्यवसाय का नाम *" : "Business Name *"}
                        </label>
                        <input
                          required
                          minLength={2}
                          value={form.businessName}
                          onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1 text-[var(--text-secondary)]">
                          {lang === "hi" ? "पसंदीदा तारीख" : "Preferred Date"}
                        </label>
                        <input
                          type="date"
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1 text-[var(--text-secondary)]">
                        {lang === "hi" ? "ईमेल (वैकल्पिक)" : "Email (optional)"}
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1 text-[var(--text-secondary)]">
                        {lang === "hi" ? "विशेष आवश्यकता (वैकल्पिक)" : "Specific workflow needs"}
                      </label>
                      <textarea
                        rows={2}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder={
                          lang === "hi"
                            ? "जैसे: 2 शाखाएँ, GST बिलिंग, स्टाफ ऐप..."
                            : "e.g., 2 outlets, GST billing, WhatsApp alerts..."
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    {result.type === "error" && (
                      <p className="text-xs text-rose-400">{result.message}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 rounded-xl text-sm font-semibold btn-primary disabled:opacity-60"
                    >
                      {submitting
                        ? lang === "hi"
                          ? "अनुरोध भेजा जा रहा है..."
                          : "Scheduling Demo..."
                        : lang === "hi"
                          ? "मुफ़्त लाइव डेमो बुक करें"
                          : "Confirm Live Demo Request"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
