import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  Box,
  Briefcase,
  FolderKanban,
  LayoutDashboard,
  Compass,
  Calculator,
  Command,
  Layers,
  Sparkles
} from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang } from "../../i18n";
import { SERVICE_MEGA_COLUMNS, INDUSTRIES_MEGA_GRID } from "../../data/megaMenuData";

export function CommandPalette({ open, onClose }) {
  const { bootstrap, lang, user } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [remoteSolutions, setRemoteSolutions] = useState([]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      setRemoteSolutions([]);
    }
  }, [open]);

  useEffect(() => {
    const q = query.trim();
    if (!open || q.length < 2) {
      setRemoteSolutions([]);
      return undefined;
    }
    const timer = setTimeout(() => {
      api
        .get("/api/public/solutions", { params: { q, limit: 8 } })
        .then((res) => {
          const list = res.data?.data?.items || [];
          setRemoteSolutions(
            list.map((sol) => ({
              group: lang === "hi" ? "500+ सॉफ्टवेयर कैटलॉग" : "500+ Software Directory",
              label: pickLang(sol, "name", lang),
              sub: `${sol.category ? pickLang(sol.category, "name", lang) : "Software"} · ${pickLang(sol, "tagline", lang)}`,
              to: `/solutions/${sol.slug}`,
              icon: Sparkles,
              keywords: `${sol.nameEn} ${sol.nameHi} ${sol.slug} ${sol.taglineEn}`
            }))
          );
        })
        .catch(() => {});
    }, 180);
    return () => clearTimeout(timer);
  }, [query, open, lang]);

  const items = useMemo(() => {
    const list = [
      { group: "Quick Actions", label: lang === "hi" ? "ROI और समय बचत कैलकुलेटर" : "ROI & Savings Calculator", to: "/#growth-tools", icon: Calculator, keywords: "roi calculator savings estimator" },
      { group: "Quick Actions", label: lang === "hi" ? "मुफ़्त परामर्श कॉल बुक करें" : "Book a Free Consultation", to: "/contact?tab=meeting", icon: Compass, keywords: "meeting call consultation book contact" },
      { group: "Quick Actions", label: lang === "hi" ? "मुफ़्त बिज़नेस ऑडिट चलाएं" : "Run Free Business Audit", to: "/contact?tab=audit", icon: Compass, keywords: "audit assessment score digital readiness" },
      { group: "Navigation", label: lang === "hi" ? "500+ सॉफ्टवेयर व 50 कैटेगरी हब" : "500+ Software Solutions Directory (50 Categories)", to: "/solutions", icon: Layers, keywords: "500 solutions directory categories catalog software" },
      { group: "Navigation", label: lang === "hi" ? "कीमतें व प्लान तुलना" : "Pricing & Comparison Matrix", to: "/pricing", icon: Compass, keywords: "pricing plans budget cost packages" },
      { group: "Navigation", label: lang === "hi" ? "हमारे बारे में और इंजीनियरिंग मानक" : "About Orbitex & Security Principles", to: "/about", icon: Compass, keywords: "about mission vision security principles" },
      { group: "Navigation", label: lang === "hi" ? "हमारी टीम" : "Leadership & Engineering Team", to: "/team", icon: Compass, keywords: "team members leadership engineers" },
      { group: "Navigation", label: lang === "hi" ? "प्रशिक्षण व इंटर्नशिप" : "Internship & Practical Training", to: "/internship", icon: Compass, keywords: "internship training cohort students apply" },
      { group: "Navigation", label: lang === "hi" ? "टेक्नोलॉजी ब्लॉग" : "Insights & Growth Blog", to: "/blog", icon: Compass, keywords: "blog articles playbooks seo" }
    ];

    for (const prod of bootstrap.products || []) {
      list.push({
        group: "SaaS Products",
        label: pickLang(prod, "name", lang),
        sub: prod.category,
        to: `/products/${prod.slug}`,
        icon: Box,
        keywords: `${prod.nameEn} ${prod.nameHi} ${prod.category} product saas`
      });
    }

    for (const srv of bootstrap.services || []) {
      list.push({
        group: "Services",
        label: pickLang(srv, "title", lang),
        sub: srv.startingPrice || "Engineering Service",
        to: `/services/${srv.slug}`,
        icon: Briefcase,
        keywords: `${srv.titleEn} ${srv.titleHi} service custom development`
      });
    }

    for (const col of SERVICE_MEGA_COLUMNS) {
      for (const cap of col.items) {
        list.push({
          group: `Capabilities · ${col.headingEn}`,
          label: lang === "hi" ? cap.labelHi : cap.labelEn,
          sub: col.headingEn,
          to: cap.to,
          icon: Briefcase,
          keywords: `${cap.labelEn} ${cap.labelHi} ${col.headingEn}`
        });
      }
    }

    for (const ind of INDUSTRIES_MEGA_GRID) {
      list.push({
        group: "Industries We Serve",
        label: lang === "hi" ? ind.labelHi : ind.labelEn,
        sub: ind.stackEn,
        to: `/solutions/${ind.id}`,
        icon: Compass,
        keywords: `${ind.labelEn} ${ind.labelHi} ${ind.stackEn} industry solution`
      });
    }

    for (const proj of bootstrap.projects || []) {
      list.push({
        group: "Case Studies",
        label: pickLang(proj, "title", lang),
        sub: proj.category,
        to: `/case-studies/${proj.slug}`,
        icon: FolderKanban,
        keywords: `${proj.titleEn} ${proj.titleHi} ${proj.category} portfolio case study`
      });
    }

    for (const sol of bootstrap.prioritySolutions || []) {
      list.push({
        group: "Top Priority Software",
        label: pickLang(sol, "name", lang),
        sub: `#${sol.priorityRank} Priority · ${sol.category ? pickLang(sol.category, "name", lang) : ""}`,
        to: `/solutions/${sol.slug}`,
        icon: Sparkles,
        keywords: `${sol.nameEn} ${sol.nameHi} ${sol.slug} priority software`
      });
    }

    for (const cat of bootstrap.solutionCategories || []) {
      list.push({
        group: "50 Solution Categories",
        label: `${String(cat.orderNo).padStart(2, "0")}. ${pickLang(cat, "name", lang)}`,
        sub: `${cat._count?.solutions || 10} Software Systems`,
        to: `/solutions?category=${cat.slug}`,
        icon: Layers,
        keywords: `${cat.nameEn} ${cat.nameHi} ${cat.slug} category software`
      });
    }

    if (user) {
      list.push(
        { group: "Admin & CRM Console", label: "Executive Command Overview", to: "/admin", icon: LayoutDashboard, keywords: "admin dashboard kpi telemetry" },
        { group: "Admin & CRM Console", label: "500+ Solutions & Categories Manager", to: "/admin/solutions", icon: Layers, keywords: "admin solutions 500 categories crud" },
        { group: "Admin & CRM Console", label: "Leads & CRM Pipeline (Board / Table)", to: "/admin/leads", icon: LayoutDashboard, keywords: "crm leads kanban pipeline csv" },
        { group: "Admin & CRM Console", label: "Inquiries, Demos & Audits", to: "/admin/customers", icon: LayoutDashboard, keywords: "inquiries demos audits customers" },
        { group: "Admin & CRM Console", label: "Consultation Meetings", to: "/admin/meetings", icon: LayoutDashboard, keywords: "meetings calendar calls" },
        { group: "Admin & CRM Console", label: "CMS Pages, Pricing & Team", to: "/admin/pages", icon: LayoutDashboard, keywords: "cms sections pricing team" },
        { group: "Admin & CRM Console", label: "Settings & Audit Logs", to: "/admin/settings", icon: LayoutDashboard, keywords: "settings password audit logs" }
      );
    } else {
      list.push({
        group: "Portal",
        label: "Admin & CRM Portal Sign In",
        to: "/admin/login",
        icon: LayoutDashboard,
        keywords: "admin login portal crm signin"
      });
    }

    return list;
  }, [bootstrap, lang, user]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    const localMatches = items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.sub && item.sub.toLowerCase().includes(q)) ||
        item.keywords.toLowerCase().includes(q)
    );
    const seen = new Set(remoteSolutions.map((r) => r.to));
    const combined = [...remoteSolutions, ...localMatches.filter((m) => !seen.has(m.to))];
    return combined.slice(0, 14);
  }, [items, query, remoteSolutions]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  function handleSelect(item) {
    if (!item) return;
    onClose();
    if (item.to.startsWith("/#")) {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(item.to.slice(2));
        el?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      navigate(item.to);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault();
      handleSelect(filtered[selectedIdx]);
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-slate-950/75 backdrop-blur-sm flex items-start justify-center pt-10 sm:pt-24 px-3 sm:px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl orbitex-card border border-[var(--border-accent)] shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center gap-3">
              <Search className="w-4 h-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  lang === "hi"
                    ? "प्रोडक्ट्स, सेवाएँ, केस स्टडी या एडमिन मॉड्यूल खोजें..."
                    : "Search products, services, case studies, or CRM routes..."
                }
                className="flex-1 bg-transparent text-sm focus:outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
              <kbd className="hidden sm:inline-flex px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[10px] font-mono text-[var(--text-muted)]">
                ESC
              </kbd>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[min(65dvh,24rem)] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-[var(--text-muted)]">
                  No matching platform capabilities found for "{query}".
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={`${item.group}-${item.to}-${item.label}`}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => handleSelect(item)}
                      className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors ${
                        active
                          ? "bg-[var(--bg-subtle)] border border-[var(--border-accent)] text-[var(--text-primary)]"
                          : "border border-transparent hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-8 h-8 rounded-lg bg-[var(--bg-subtle)] flex items-center justify-center shrink-0"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold truncate">{item.label}</div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {item.group}
                            {item.sub ? ` · ${item.sub}` : ""}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 ${active ? "" : "opacity-40"}`}
                        style={active ? { color: "var(--accent-primary)" } : undefined}
                      />
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="w-3 h-3" style={{ color: "var(--accent-primary)" }} /> Orbitex Platform Command Index
              </span>
              <span>↑↓ Navigate · Enter Open</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
