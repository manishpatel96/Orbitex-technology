import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Globe2,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  PhoneCall,
  FolderKanban,
  Tag,
  Box,
  Lock,
  Search,
  Palette,
  Check,
  Sparkles,
  CheckCircle2,
  MonitorPlay
} from "lucide-react";
import { useApp, THEME_PRESETS } from "../../context/AppContext";
import { OrbitexLogo } from "../common/OrbitexLogo";
import { DynamicIcon } from "../common/IconMap";
import {
  SERVICE_MEGA_COLUMNS,
  INDUSTRIES_MEGA_GRID,
  STEPS_TO_ENGAGE,
  TONE_CLASSES
} from "../../data/megaMenuData";

export function Navbar() {
  const { t } = useTranslation();
  const { themePreset, setThemePreset, lang, changeLang, user, openCommandPalette, openDemoModal } = useApp();
  const { pathname } = useLocation();
  const isHi = lang === "hi";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null); // null | "company" | "services" | "industries" | "theme"
  const [mobileSection, setMobileSection] = useState(null);
  const [hoveredService, setHoveredService] = useState(() => SERVICE_MEGA_COLUMNS[0].items[0]);
  const [hoveredServiceCat, setHoveredServiceCat] = useState(() => SERVICE_MEGA_COLUMNS[0].headingEn);
  const [hoveredIndustry, setHoveredIndustry] = useState(() => INDUSTRIES_MEGA_GRID[0]);
  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    }
    function handleEscape(e) {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  function openMenu(key) {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(key);
  }

  function scheduleClose() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 170);
  }

  function toggleMenu(key) {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu((prev) => (prev === key ? null : key));
  }

  const companyLinks = [
    { to: "/about", label: t("nav.about"), icon: Building2, desc: isHi ? "हमारी कहानी और उद्देश्य" : "Story, mission & principles" },
    { to: "/team", label: isHi ? "हमारी टीम" : "Our Team", icon: Users, desc: isHi ? "आर्किटेक्चर और ग्रोथ टीम" : "Engineering & strategy leads" },
    { to: "/portfolio", label: t("nav.portfolio"), icon: FolderKanban, desc: isHi ? "केस स्टडी व आर्किटेक्चर" : "Architecture & case studies" },
    { to: "/pricing", label: t("nav.pricing"), icon: Tag, desc: isHi ? "पारदर्शी प्लान व तुलना" : "Packages & comparison matrix" },
    { to: "/internship", label: t("nav.internship"), icon: GraduationCap, desc: isHi ? "प्रैक्टिकल ट्रेनिंग कोहोर्ट" : "Practical project cohorts" },
    { to: "/blog", label: t("nav.blog"), icon: BookOpen, desc: isHi ? "ग्रोथ और टेक लेख" : "Business & tech playbooks" },
    { to: "/contact", label: t("nav.contact"), icon: PhoneCall, desc: isHi ? "सीधा संपर्क और मीटिंग" : "Inquiries, WhatsApp & calls" }
  ];

  const companyActive = ["/about", "/team", "/portfolio", "/pricing", "/internship", "/blog", "/contact"].some((p) =>
    pathname.startsWith(p)
  );
  const servicesActive = pathname.startsWith("/services");
  const industriesActive = pathname.startsWith("/solutions");
  const currentPresetObj = THEME_PRESETS.find((p) => p.id === themePreset) || THEME_PRESETS[0];

  return (
    <>
      {/* Subtle Backdrop Scrim behind Desktop Mega-Menus for crystal focus */}
      <AnimatePresence>
        {(activeMenu === "services" || activeMenu === "industries") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setActiveMenu(null)}
            className="hidden lg:block fixed inset-0 top-[96px] z-40 bg-slate-950/25 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <header ref={headerRef} className="sticky top-0 z-50" onMouseLeave={scheduleClose}>
        {/* Enterprise Utility Strip */}
        <div
          className="hidden md:block text-slate-300 border-b border-white/10 text-[11px]"
          style={{ backgroundColor: "var(--bg-utility)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Orbitex Enterprise Platform
              </span>
              <span className="text-slate-600">|</span>
              <Link to="/solutions" className="text-slate-300 hover:text-white transition-colors">
                50+ Categories · 500+ Software Solutions
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/contact?tab=audit" className="hover:text-white transition-colors">
                {isHi ? "मुफ़्त बिज़नेस ऑडिट" : "Free Business Audit"}
              </Link>
              <span className="text-slate-600">|</span>
              <Link
                to={user ? "/admin" : "/admin/login"}
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <Lock className="w-3 h-3" />
                <span>{user ? "Admin Console" : "Partner / Admin Portal"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="border-b border-[var(--border-subtle)] orbitex-glass relative">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[68px] flex items-center justify-between gap-2 sm:gap-3">
            <Link to="/" className="shrink-0 group" aria-label="Orbitex Technologies Home">
              <OrbitexLogo showSolutionsTag />
            </Link>

            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 px-1.5 xl:px-2 py-1 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              {/* Company Dropdown */}
              <div className="relative" onMouseEnter={() => openMenu("company")}>
                <button
                  type="button"
                  onClick={() => toggleMenu("company")}
                  aria-expanded={activeMenu === "company"}
                  className={`relative inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    activeMenu === "company" || companyActive
                      ? "text-[var(--accent-primary)] bg-[var(--bg-elevated)] shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{isHi ? "कंपनी" : "Company"}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === "company" ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {activeMenu === "company" && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      onMouseEnter={() => openMenu("company")}
                      className="absolute left-0 mt-3 w-[340px] rounded-2xl p-[1.5px] bg-gradient-to-br from-blue-500/45 via-sky-300/30 to-orange-400/45 shadow-[0_24px_60px_-14px_rgba(6,21,57,0.34)]"
                    >
                      <div className="rounded-[14.5px] bg-[var(--bg-elevated)] overflow-hidden">
                        <div className="px-4 py-2.5 bg-gradient-to-r from-[#061539] to-[#0b2358] text-white flex items-center justify-between text-[10px] font-mono uppercase tracking-widest">
                          <span className="inline-flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-orange-400" />
                            <span>Orbitex Overview</span>
                          </span>
                          <span className="text-sky-300">7 Hubs</span>
                        </div>
                        <div className="p-2 space-y-0.5">
                          {companyLinks.map((c, idx) => {
                            const Icon = c.icon;
                            return (
                              <motion.div
                                key={c.to}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.025 }}
                              >
                                <Link
                                  to={c.to}
                                  onClick={() => setActiveMenu(null)}
                                  className="group flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--bg-subtle)] transition-all"
                                >
                                  <div
                                    className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                                    style={{
                                      background: "var(--bg-subtle)",
                                      borderColor: "var(--border-accent)",
                                      color: "var(--accent-primary)"
                                    }}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                                      {c.label}
                                    </div>
                                    <div className="text-[11px] text-[var(--text-muted)] truncate">{c.desc}</div>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[var(--accent-primary)] transition-all shrink-0" />
                                </Link>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Services & Solutions Mega-Menu Trigger */}
              <div className="relative" onMouseEnter={() => openMenu("services")}>
                <button
                  type="button"
                  onClick={() => toggleMenu("services")}
                  aria-expanded={activeMenu === "services"}
                  className={`relative inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    activeMenu === "services" || servicesActive
                      ? "text-[var(--accent-primary)] bg-[var(--bg-elevated)] shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{isHi ? "सेवाएँ व समाधान" : "Services & Solutions"}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === "services" ? "rotate-180" : ""}`} />
                  {activeMenu === "services" && (
                    <span className="pointer-events-none absolute -bottom-[17px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[var(--bg-elevated)] border-l border-t border-[var(--border-subtle)] z-20" />
                  )}
                </button>
              </div>

              {/* Industries We Serve Mega-Menu Trigger */}
              <div className="relative" onMouseEnter={() => openMenu("industries")}>
                <button
                  type="button"
                  onClick={() => toggleMenu("industries")}
                  aria-expanded={activeMenu === "industries"}
                  className={`relative inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    activeMenu === "industries" || industriesActive
                      ? "text-[var(--accent-primary)] bg-[var(--bg-elevated)] shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{isHi ? "उद्योग" : "Industries"}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === "industries" ? "rotate-180" : ""}`} />
                  {activeMenu === "industries" && (
                    <span className="pointer-events-none absolute -bottom-[17px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[var(--bg-elevated)] border-l border-t border-[var(--border-subtle)] z-20" />
                  )}
                </button>
              </div>

              {/* Direct Destinations */}
              {[
                { to: "/solutions", label: isHi ? "सॉल्यूशंस (500+)" : "Solutions", badge: "500+" },
                { to: "/products", label: t("nav.products") },
                { to: "/portfolio", label: t("nav.portfolio") },
                { to: "/pricing", label: t("nav.pricing") }
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onMouseEnter={() => setActiveMenu(null)}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-xl text-xs xl:text-sm font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? "btn-primary text-white shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`
                  }
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="hidden xl:inline-flex px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-orange-500/15 text-orange-500 border border-orange-500/25">
                      {link.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={openCommandPalette}
                title="Quick Search (Ctrl+K)"
                aria-label="Quick Search"
                className="hidden min-[380px]:inline-flex items-center gap-2 p-2 sm:px-2.5 sm:py-2 rounded-xl text-xs font-medium btn-secondary"
              >
                <Search className="w-3.5 h-3.5" style={{ color: "var(--accent-primary)" }} />
                <kbd className="hidden xl:inline px-1.5 py-0.5 rounded bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-muted)]">
                  Ctrl+K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => changeLang(lang === "en" ? "hi" : "en")}
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-semibold btn-secondary whitespace-nowrap"
                title="Switch Language (English / Hindi)"
              >
                <Globe2 className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--accent-primary)" }} />
                <span className="hidden min-[400px]:inline">{lang === "en" ? "EN | हिं" : "हिं | EN"}</span>
                <span className="min-[400px]:hidden">{lang === "en" ? "EN" : "हिं"}</span>
              </button>

              {/* Multi-Theme Studio Switcher */}
              <div className="relative" onMouseEnter={() => openMenu("theme")}>
                <button
                  type="button"
                  onClick={() => toggleMenu("theme")}
                  aria-label="Change color theme"
                  title="Switch Website Theme"
                  className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-2 rounded-xl text-xs font-semibold btn-secondary whitespace-nowrap"
                >
                  <span className={`w-3 h-3 rounded-full bg-gradient-to-br ${currentPresetObj.dot}`} />
                  <Palette className="w-3.5 h-3.5 hidden sm:inline" style={{ color: "var(--accent-primary)" }} />
                  <span className="hidden xl:inline">{currentPresetObj.label}</span>
                </button>

                <AnimatePresence>
                  {activeMenu === "theme" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      onMouseEnter={() => openMenu("theme")}
                      className="absolute right-0 mt-3 w-56 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-[var(--bg-elevated)] p-2 shadow-2xl border border-[var(--border-subtle)] z-50 space-y-1"
                    >
                      <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                        Enterprise Theme Studio
                      </div>
                      {THEME_PRESETS.map((preset) => {
                        const selected = preset.id === themePreset;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setThemePreset(preset.id);
                              setActiveMenu(null);
                            }}
                            className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between text-xs font-medium transition-colors ${
                              selected
                                ? "bg-[var(--bg-subtle)] text-[var(--accent-primary)] font-semibold"
                                : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            <span className="inline-flex items-center gap-2.5">
                              <span className={`w-3.5 h-3.5 rounded-full bg-gradient-to-br ${preset.dot} shadow-xs`} />
                              <span>{preset.label}</span>
                            </span>
                            {selected && <Check className="w-3.5 h-3.5" />}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {user && (
                <Link
                  to="/admin"
                  className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors"
                  style={{
                    background: "var(--bg-subtle)",
                    borderColor: "var(--border-accent)",
                    color: "var(--accent-primary)"
                  }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t("nav.admin")}</span>
                </Link>
              )}

              <Link
                to="/contact?tab=meeting"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-primary whitespace-nowrap"
              >
                <span>{t("nav.bookCall")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2 rounded-xl btn-secondary"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* FULL-WIDTH INTERACTIVE SPOTLIGHT MEGA-MENUS (Desktop) */}
          <AnimatePresence>
            {activeMenu === "services" && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.985 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                onMouseEnter={() => openMenu("services")}
                className="hidden lg:block absolute left-0 right-0 top-full pt-2.5 px-4 sm:px-6 z-50"
              >
                <div className="max-w-7xl mx-auto rounded-3xl p-[1.5px] bg-gradient-to-br from-blue-500/55 via-sky-300/35 to-orange-500/55 shadow-[0_34px_96px_-18px_rgba(6,21,57,0.42)]">
                  <div className="rounded-[22.5px] bg-[var(--bg-elevated)] overflow-hidden max-h-[calc(100vh-112px)] overflow-y-auto">
                    {/* Navy Command Top Header Strip */}
                    <div className="relative overflow-hidden px-6 sm:px-8 py-3.5 bg-gradient-to-r from-[#061539] via-[#0b2358] to-[#12367c] text-white flex items-center justify-between">
                      <svg
                        viewBox="0 0 180 56"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute top-0 right-0 h-full w-36 opacity-85"
                        aria-hidden="true"
                      >
                        <path d="M70,56 C115,48 140,26 180,8 L180,56 Z" fill="#f97316" />
                      </svg>

                      <div className="relative z-10 flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-sky-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                          22+ CAPABILITIES
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-sky-100/90">
                          {isHi ? "ऑर्बिटेक्स सेवाएँ और तकनीकी क्षमताएँ" : "SERVICES & TECHNOLOGY CAPABILITY MATRIX"}
                        </span>
                      </div>

                      <div className="relative z-10 flex items-center gap-3">
                        <Link
                          to="/services"
                          onClick={() => setActiveMenu(null)}
                          className="px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md transition-all"
                        >
                          <span>{isHi ? "सभी सेवाएँ देखें" : "View Full Capabilities"}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-orange-300" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setActiveMenu(null)}
                          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                          aria-label="Close services menu"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Two-Pane Matrix + Live Navy Architecture Spotlight */}
                    <div className="grid lg:grid-cols-12">
                      {/* Left Interactive 4-Column Capability Grid */}
                      <div className="lg:col-span-9 p-5 xl:p-6 grid grid-cols-4 gap-3.5 xl:gap-5">
                        {SERVICE_MEGA_COLUMNS.map((col, colIdx) => (
                          <div key={col.headingEn} className="space-y-3">
                            <div className="flex items-center justify-between px-2 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                                {isHi ? col.headingHi : col.headingEn}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-[var(--accent-primary)]">
                                0{col.items.length}
                              </span>
                            </div>

                            <ul className="space-y-1">
                              {col.items.map((item, idx) => {
                                const isFocused = hoveredService?.id === item.id;
                                return (
                                  <motion.li
                                    key={item.id}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: colIdx * 0.04 + idx * 0.02 }}
                                  >
                                    <Link
                                      to={item.to}
                                      onMouseEnter={() => {
                                        setHoveredService(item);
                                        setHoveredServiceCat(isHi ? col.headingHi : col.headingEn);
                                      }}
                                      onClick={() => setActiveMenu(null)}
                                      className={`group relative flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-all ${
                                        isFocused
                                          ? "bg-[var(--bg-subtle)] border border-[var(--border-accent)] shadow-xs translate-x-0.5"
                                          : "border border-transparent hover:bg-[var(--bg-subtle)]"
                                      }`}
                                    >
                                      {isFocused && (
                                        <motion.span
                                          layoutId="mega-srv-indicator"
                                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-blue-600 to-orange-500"
                                        />
                                      )}
                                      <span
                                        className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-transform ${
                                          isFocused ? "scale-110 shadow-xs" : "group-hover:scale-105"
                                        } ${TONE_CLASSES[item.tone] || TONE_CLASSES.blue}`}
                                      >
                                        <DynamicIcon name={item.icon} className="w-3.5 h-3.5" />
                                      </span>
                                      <span
                                        className={`text-xs font-semibold truncate flex-1 transition-colors ${
                                          isFocused
                                            ? "text-[var(--accent-primary)]"
                                            : "text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]"
                                        }`}
                                      >
                                        {isHi ? item.labelHi : item.labelEn}
                                      </span>
                                      <ArrowRight
                                        className={`w-3 h-3 shrink-0 transition-all ${
                                          isFocused
                                            ? "opacity-100 translate-x-0 text-[var(--accent-secondary)]"
                                            : "opacity-0 -translate-x-1"
                                        }`}
                                      />
                                    </Link>
                                  </motion.li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Right Live Capability Spotlight Inspector */}
                      <div className="lg:col-span-3 relative overflow-hidden bg-gradient-to-b from-[#061539] via-[#0a2154] to-[#081940] text-white p-6 border-l border-white/10 flex flex-col justify-between">
                        {/* Ambient glowing particles/orbs inside spotlight */}
                        <div
                          className="pointer-events-none -top-12 -right-12 absolute w-44 h-44 rounded-full bg-blue-500/25 blur-2xl"
                          aria-hidden="true"
                        />
                        <div
                          className="pointer-events-none -bottom-12 -left-10 absolute w-40 h-40 rounded-full bg-orange-500/20 blur-2xl"
                          aria-hidden="true"
                        />

                        <AnimatePresence mode="wait">
                          {hoveredService && (
                            <motion.div
                              key={hoveredService.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.16 }}
                              className="relative z-10 space-y-4"
                            >
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-sky-300">
                                <Sparkles className="w-3 h-3 text-orange-400" />
                                <span>{hoveredServiceCat}</span>
                              </div>

                              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/30 to-orange-500/25 border border-sky-400/35 flex items-center justify-center shadow-lg">
                                <DynamicIcon name={hoveredService.icon} className="w-6 h-6 text-sky-300" />
                              </div>

                              <div className="space-y-2">
                                <div className="text-[10.5px] font-mono uppercase tracking-wider text-orange-300">
                                  Live Blueprint Preview
                                </div>
                                <h3 className="font-display font-bold text-lg text-white leading-snug">
                                  {isHi ? hoveredService.labelHi : hoveredService.labelEn}
                                </h3>
                                <p className="text-xs text-sky-100/85 leading-relaxed">
                                  {isHi ? hoveredService.descHi : hoveredService.descEn}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="relative z-10 pt-5 mt-4 border-t border-white/15 space-y-2.5">
                          <Link
                            to={hoveredService?.to || "/services"}
                            onClick={() => setActiveMenu(null)}
                            className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-lg transition-all"
                          >
                            <span>{isHi ? "पूर्ण ब्लूप्रिंट खोलें" : "Inspect Architecture"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMenu(null);
                              openDemoModal({ name: hoveredService?.labelEn || "Orbitex Custom Suite", category: hoveredServiceCat });
                            }}
                            className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-sky-100 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <MonitorPlay className="w-3.5 h-3.5 text-orange-300" />
                            <span>{isHi ? "20-मिनट डेमो बुक करें" : "Book Quick Walkthrough"}</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="px-6 sm:px-8 py-3 bg-[var(--bg-subtle)] border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                      <span className="text-[var(--text-secondary)]">
                        {isHi
                          ? "अपने व्यवसाय के लिए सही स्टैक चुनने में सहायता चाहिए?"
                          : "Compare custom engineering vs. ready SaaS stacks inside our interactive Growth Lab."}
                      </span>
                      <div className="flex items-center gap-4">
                        <Link
                          to="/products"
                          onClick={() => setActiveMenu(null)}
                          className="font-semibold hover:underline inline-flex items-center gap-1"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          <Box className="w-3.5 h-3.5" />
                          <span>{isHi ? "SaaS प्रोडक्ट डेमो" : "Test SaaS Demos"}</span>
                        </Link>
                        <Link
                          to="/contact?tab=estimator"
                          onClick={() => setActiveMenu(null)}
                          className="font-semibold text-[var(--text-primary)] hover:underline inline-flex items-center gap-1"
                        >
                          <span>{isHi ? "प्रोजेक्ट अनुमान लगाएं" : "Project Cost Estimator"}</span>
                          <ArrowRight className="w-3.5 h-3.5" style={{ color: "var(--accent-secondary)" }} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeMenu === "industries" && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.985 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                onMouseEnter={() => openMenu("industries")}
                className="hidden lg:block absolute left-0 right-0 top-full pt-2.5 px-4 sm:px-6 z-50"
              >
                <div className="max-w-7xl mx-auto rounded-3xl p-[1.5px] bg-gradient-to-br from-blue-500/55 via-sky-300/35 to-orange-500/55 shadow-[0_34px_96px_-18px_rgba(6,21,57,0.42)]">
                  <div className="rounded-[22.5px] bg-[var(--bg-elevated)] overflow-hidden max-h-[calc(100vh-112px)] overflow-y-auto">
                    {/* Navy Command Header */}
                    <div className="relative overflow-hidden px-6 sm:px-8 py-3.5 bg-gradient-to-r from-[#061539] via-[#0b2358] to-[#12367c] text-white flex items-center justify-between">
                      <svg
                        viewBox="0 0 180 56"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute top-0 right-0 h-full w-36 opacity-85"
                        aria-hidden="true"
                      >
                        <path d="M70,56 C115,48 140,26 180,8 L180,56 Z" fill="#f97316" />
                      </svg>
                      <div className="relative z-10 flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-sky-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                          50 CATEGORIES · 500+ SOLUTIONS · 12 PLAYBOOKS
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-sky-100/90">
                          {isHi ? "उद्योग व सॉफ्टवेयर सॉल्यूशंस" : "INDUSTRIES & SOFTWARE CATALOGUE"}
                        </span>
                      </div>
                      <div className="relative z-10 flex items-center gap-3">
                        <Link
                          to="/solutions"
                          onClick={() => setActiveMenu(null)}
                          className="px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md transition-all"
                        >
                          <span>{isHi ? "सभी 500+ सॉल्यूशंस देखें" : "Explore All 500+ Solutions"}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-orange-300" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setActiveMenu(null)}
                          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                          aria-label="Close industries menu"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Dual-Pane Industry Selector + Live Playbook Spotlight */}
                    <div className="grid lg:grid-cols-12">
                      {/* 12 Interactive Industry Tiles */}
                      <div className="lg:col-span-8 p-6 grid grid-cols-3 gap-3">
                        {INDUSTRIES_MEGA_GRID.map((ind, idx) => {
                          const isFocused = hoveredIndustry?.id === ind.id;
                          return (
                            <motion.div
                              key={ind.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.02 }}
                            >
                              <Link
                                to={`/solutions/${ind.id}`}
                                onMouseEnter={() => setHoveredIndustry(ind)}
                                onClick={() => setActiveMenu(null)}
                                className={`group relative flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                                  isFocused
                                    ? "bg-[var(--bg-subtle)] border-[var(--border-accent)] shadow-sm -translate-y-0.5"
                                    : "border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                                }`}
                              >
                                <span
                                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform ${
                                    isFocused ? "scale-110 shadow-xs" : "group-hover:scale-105"
                                  } ${TONE_CLASSES[ind.tone] || TONE_CLASSES.blue}`}
                                >
                                  <DynamicIcon name={ind.icon} className="w-4 h-4" />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div
                                    className={`text-xs xl:text-sm font-semibold truncate transition-colors ${
                                      isFocused ? "text-[var(--accent-primary)]" : "text-[var(--text-primary)]"
                                    }`}
                                  >
                                    {isHi ? ind.labelHi : ind.labelEn}
                                  </div>
                                  <div className="text-[10.5px] text-[var(--text-muted)] truncate mt-0.5">
                                    {isHi ? ind.stackHi : ind.stackEn}
                                  </div>
                                </div>
                              </Link>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* Right Live Industry Spotlight Inspector */}
                      <div className="lg:col-span-4 relative overflow-hidden bg-gradient-to-b from-[#061539] via-[#0a2154] to-[#081940] text-white p-6 border-l border-white/10 flex flex-col justify-between">
                        <div
                          className="pointer-events-none -top-12 -right-12 absolute w-44 h-44 rounded-full bg-blue-500/25 blur-2xl"
                          aria-hidden="true"
                        />
                        <div
                          className="pointer-events-none -bottom-12 -left-10 absolute w-40 h-40 rounded-full bg-orange-500/20 blur-2xl"
                          aria-hidden="true"
                        />

                        <AnimatePresence mode="wait">
                          {hoveredIndustry && (
                            <motion.div
                              key={hoveredIndustry.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.16 }}
                              className="relative z-10 space-y-3.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="inline-flex items-center gap-2">
                                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-sky-400/35 flex items-center justify-center">
                                    <DynamicIcon name={hoveredIndustry.icon} className="w-4 h-4 text-sky-300" />
                                  </div>
                                  <div>
                                    <div className="text-[10px] font-mono uppercase tracking-wider text-orange-300">
                                      Industry Playbook
                                    </div>
                                    <h3 className="font-display font-bold text-base text-white">
                                      {isHi ? hoveredIndustry.labelHi : hoveredIndustry.labelEn}
                                    </h3>
                                  </div>
                                </div>
                              </div>

                              <div className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-[11px] font-semibold text-sky-200">
                                {isHi ? hoveredIndustry.stackHi : hoveredIndustry.stackEn}
                              </div>

                              <p className="text-[11.5px] text-slate-300 leading-relaxed">
                                {isHi ? hoveredIndustry.painHi : hoveredIndustry.painEn}
                              </p>

                              <ul className="space-y-1.5">
                                {(isHi ? hoveredIndustry.pointsHi : hoveredIndustry.pointsEn).map((pt, i) => (
                                  <li key={i} className="flex items-start gap-2 text-[11.5px] text-sky-100">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                    <span>{pt}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <Link
                          to={`/solutions/${hoveredIndustry?.id || "fintech"}`}
                          onClick={() => setActiveMenu(null)}
                          className="relative z-10 mt-4 w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-lg transition-all"
                        >
                          <span>{isHi ? "विस्तृत प्लेबुक खोलें" : "Open Industry Playbook"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Connected Animated STEPS TO ENGAGE Timeline Strip */}
                    <div className="px-6 sm:px-8 py-4 bg-[var(--bg-subtle)] border-t border-[var(--border-subtle)] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10.5px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                          {isHi ? "शुरुआत करने के 4 चरण" : "STEPS TO ENGAGE"}
                        </span>
                        <span className="text-[10.5px] font-mono text-[var(--accent-primary)]">
                          Fast Sprint Onboarding
                        </span>
                      </div>
                      <div className="relative grid grid-cols-4 gap-3.5">
                        {STEPS_TO_ENGAGE.map((st) => (
                          <Link
                            key={st.num}
                            to={st.to}
                            onClick={() => setActiveMenu(null)}
                            className="group p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:-translate-y-0.5 shadow-xs transition-all space-y-1.5"
                          >
                            <div className="flex items-center justify-between">
                              <span
                                className="w-7 h-7 rounded-full text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-xs"
                                style={{ background: "var(--btn-grad)" }}
                              >
                                {st.num}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)] group-hover:translate-x-0.5 transition-all" />
                            </div>
                            <div className="font-display font-bold text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                              {isHi ? st.titleHi : st.titleEn}
                            </div>
                            <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
                              {isHi ? st.descHi : st.descEn}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="lg:hidden fixed inset-0 top-16 sm:top-[68px] z-30 bg-black/50 backdrop-blur-xs"
              />
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden relative z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-y-auto max-h-[calc(100dvh-64px)] pb-[calc(1rem+env(safe-area-inset-bottom))]"
              >
                <div className="px-4 py-4 space-y-3">
                  {/* Mobile Quick Search Bar */}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openCommandPalette();
                    }}
                    className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Search className="w-3.5 h-3.5 orbitex-text-accent" />
                      <span>{isHi ? "सेवाएँ, सॉफ्टवेयर या पेज खोजें..." : "Search services, products, solutions..."}</span>
                    </span>
                    <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[10px] font-mono">
                      Ctrl+K
                    </kbd>
                  </button>

                  <div className="grid grid-cols-2 gap-1.5">
                    <NavLink to="/services" className="px-3 py-2.5 rounded-xl text-sm font-semibold bg-[var(--bg-subtle)] text-[var(--accent-primary)]">
                      {t("nav.services")}
                    </NavLink>
                    <NavLink to="/solutions" className="px-3 py-2.5 rounded-xl text-sm font-semibold bg-[var(--bg-subtle)] text-[var(--accent-secondary)]">
                      {isHi ? "500+ सॉल्यूशंस" : "500+ Solutions"}
                    </NavLink>
                    <NavLink to="/products" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {t("nav.products")}
                    </NavLink>
                    <NavLink to="/portfolio" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {t("nav.portfolio")}
                    </NavLink>
                    <NavLink to="/pricing" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {t("nav.pricing")}
                    </NavLink>
                    <NavLink to="/about" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {t("nav.about")}
                    </NavLink>
                    <NavLink to="/internship" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {t("nav.internship")}
                    </NavLink>
                    <NavLink to="/blog" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {t("nav.blog")}
                    </NavLink>
                    <NavLink to="/team" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {isHi ? "हमारी टीम" : "Our Team"}
                    </NavLink>
                    <NavLink to="/contact" className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]">
                      {t("nav.contact")}
                    </NavLink>
                  </div>

                  {/* Mobile Expandables */}
                  <div className="border-t border-[var(--border-subtle)] pt-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => setMobileSection((s) => (s === "services" ? null : "services"))}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold"
                    >
                      <span>{isHi ? "सभी तकनीकी सेवाएँ (22+)" : "Explore Capabilities (22+)"}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === "services" ? "rotate-180" : ""}`} />
                    </button>
                    {mobileSection === "services" && (
                      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-1.5 pl-1">
                        {SERVICE_MEGA_COLUMNS.flatMap((c) => c.items).map((item) => (
                          <Link
                            key={item.id}
                            to={item.to}
                            className="px-2.5 py-2 rounded-lg text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] truncate"
                          >
                            {isHi ? item.labelHi : item.labelEn}
                          </Link>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setMobileSection((s) => (s === "industries" ? null : "industries"))}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold"
                    >
                      <span>{isHi ? "12 प्रमुख उद्योग" : "12 Industries We Serve"}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === "industries" ? "rotate-180" : ""}`} />
                    </button>
                    {mobileSection === "industries" && (
                      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-1.5 pl-1">
                        {INDUSTRIES_MEGA_GRID.map((ind) => (
                          <Link
                            key={ind.id}
                            to={`/solutions/${ind.id}`}
                            className="px-2.5 py-2 rounded-lg text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] truncate"
                          >
                            {isHi ? ind.labelHi : ind.labelEn}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-2 flex gap-2">
                    <Link to="/contact?tab=meeting" className="flex-1 text-center py-2.5 rounded-xl text-sm font-semibold btn-primary">
                      {t("nav.bookCall")}
                    </Link>
                    <Link to="/admin" className="px-4 py-2.5 rounded-xl text-sm font-semibold btn-secondary">
                      {t("nav.admin")}
                    </Link>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
