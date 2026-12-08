import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FaqAccordion({ items = [], lang = "en" }) {
  const [openIdx, setOpenIdx] = useState(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const q = lang === "hi" ? item.qHi || item.qEn : item.qEn;
        const a = lang === "hi" ? item.aHi || item.aEn : item.aEn;
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? "orbitex-glass border-[var(--border-accent)]"
                : "orbitex-card border-[var(--border-subtle)]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
            >
              <span className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)]">
                {q}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                style={{ color: "var(--accent-primary)" }}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)]/60 pt-3">
                    {a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
