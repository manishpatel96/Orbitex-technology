import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Linkedin,
  Github,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Calendar,
  MapPin,
  Cpu,
  Layers,
  Code2,
  Quote,
  PhoneCall,
  CheckCircle2,
  Rocket
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import api, { resolveUploadUrl } from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang } from "../../i18n";
import { SpotlightCard } from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";
import { WhatsAppIcon } from "../../components/common/WhatsAppIcon";

function getInitials(name = "OT", maxChars = 3) {
  const words = String(name || "")
    .split(" ")
    .filter(Boolean);
  if (words.length >= 3 && maxChars >= 3) {
    return `${words[0][0]}${words[1][0]}${words[2][0]}`.toUpperCase();
  }
  return words
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function splitExpertise(expertise = "") {
  return String(expertise || "")
    .split(/[·,|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function TeamPage() {
  const { lang, bootstrap } = useApp();
  const isHi = lang === "hi";
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [founderTab, setFounderTab] = useState("vision");

  const settings = bootstrap.settings || {};
  const waNum = String(settings.whatsapp_number || "919758398954").replace(/[^0-9]/g, "");
  const phoneDisplay = settings.contact_phone || "+91 97583 98954";
  const phoneHref = `tel:${phoneDisplay.replace(/[^+\d]/g, "")}`;

  useEffect(() => {
    let active = true;

    async function loadMembers() {
      try {
        const { data } = await api.get("/api/public/team", {
          params: { _ts: Date.now() }
        });
        if (active) setMembers(data.data || []);
      } catch (err) {
        console.error("Team load failed:", err);
      } finally {
        if (active) setLoading(false);
      }
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") loadMembers();
    }

    loadMembers();
    window.addEventListener("focus", loadMembers);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      active = false;
      window.removeEventListener("focus", loadMembers);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const founder =
    members.find((m) => /founder/i.test(m.roleEn || "") || m.sortOrder === 1) || members[0] || null;
  const teamDesks = founder ? members.filter((m) => m.id !== founder.id) : [];

  const founderTabs = [
    { key: "vision", label: isHi ? "दृष्टिकोण" : "Vision & Bio" },
    { key: "builds", label: isHi ? "प्रमुख प्रोजेक्ट्स" : "500+ Suite" },
    { key: "approach", label: isHi ? "कार्य प्रणाली" : "Client SLA" }
  ];

  return (
    <div>
      <PageHeroBanner
        eyebrow={isHi ? "नेतृत्व और इंजीनियरिंग" : "Orbitex Leadership & Engineering"}
        title={isHi ? "प्रौद्योगिकी नेतृत्व और इंजीनियरिंग टीम" : "Builders, Architects & Growth Specialists"}
        subtitle={
          isHi
            ? "मजबूत सिस्टम आर्किटेक्चर, आधुनिक UI और विश्वसनीय क्लाइंट डिलीवरी के पीछे काम करने वाला नेतृत्व और विशेषज्ञ डेस्क।"
            : "Led by principal systems architecture focused on dependable software execution, clean UI, and transparent business growth."
        }
        image="/images/dark-code-desk.jpg"
        imageAlt="Orbitex engineering leadership"
        badgeRight="Founder · Architecture · Delivery"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-9">
        {loading ? (
          <div className="space-y-6">
            <div className="h-72 rounded-3xl orbitex-card animate-pulse" />
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="h-56 rounded-2xl orbitex-card animate-pulse" />
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* EXECUTIVE FOUNDER SPOTLIGHT CARD */}
            {founder && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl p-[1.5px] bg-gradient-to-br from-blue-500/50 via-sky-300/35 to-orange-500/50 shadow-[0_28px_80px_-20px_rgba(6,21,57,0.3)]"
              >
                <div className="rounded-[22.5px] overflow-hidden bg-[var(--bg-elevated)] grid lg:grid-cols-12 items-stretch">
                  {/* Left Dark-Navy Executive Identity Column */}
                  <div className="lg:col-span-5 relative overflow-hidden p-5 sm:p-6 bg-gradient-to-br from-[#051233] via-[#091f52] to-[#113375] text-white flex flex-col justify-between gap-4">
                    {/* Ambient Subtle Mesh Orbs */}
                    <div
                      className="pointer-events-none absolute -top-12 -left-12 w-44 h-44 rounded-full bg-blue-500/20 blur-2xl"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute -bottom-16 -right-12 w-48 h-48 rounded-full bg-orange-500/15 blur-2xl"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-semibold text-sky-200 backdrop-blur-xs">
                          <Sparkles className="w-3 h-3 text-orange-400" />
                          <span>{isHi ? "संस्थापक प्रोफ़ाइल" : "Founder Spotlight"}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10.5px] font-medium text-emerald-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>{isHi ? "परामर्श उपलब्ध" : "Open for Projects"}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-[2px] bg-gradient-to-br from-sky-400 via-blue-500 to-orange-500 shrink-0 shadow-lg">
                          <div className="w-full h-full rounded-[14px] bg-[#07183b] flex items-center justify-center">
                            <span className="font-display font-extrabold text-base sm:text-lg tracking-wider text-white">
                              {getInitials(founder.name, 3)}
                            </span>
                          </div>
                          <span
                            className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#081a42] flex items-center justify-center shadow-md"
                            title="Verified Systems Architect"
                          >
                            <ShieldCheck className="w-3 h-3 text-white" />
                          </span>
                        </div>

                        <div className="min-w-0">
                          <h2 className="font-display font-extrabold text-xl sm:text-2xl leading-tight text-white">
                            {founder.name}
                          </h2>
                          <p className="text-xs font-semibold text-orange-300 mt-0.5">
                            {pickLang(founder, "role", lang)}
                          </p>
                          <p className="inline-flex items-center gap-1 text-[11px] text-sky-200/85 mt-1">
                            <MapPin className="w-3 h-3 text-sky-300 shrink-0" />
                            <span>Orbitex Technologies · India</span>
                          </p>
                        </div>
                      </div>

                      {/* Framed Founder Visual Showcase */}
                      <div className="relative rounded-2xl overflow-hidden border border-white/20 ring-1 ring-white/10 bg-[#04102b] aspect-[16/9] shadow-2xl group">
                        <img
                          src={resolveUploadUrl(founder.avatarUrl) || "/images/founder-manish-patel.jpg"}
                          alt={`${founder.name} — ${pickLang(founder, "role", lang)}`}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                          onError={(e) => {
                            e.currentTarget.src = "/images/founder-manish-patel.jpg";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#04102b]/90 via-transparent to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-white truncate">
                              {isHi ? "सिस्टम आर्किटेक्चर एवं SaaS स्टूडियो" : "Systems Architecture & SaaS Studio"}
                            </div>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-mono text-orange-300 shrink-0">
                            Principal Lead
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Direct Founder Action Strip */}
                    <div className="relative z-10 pt-3 border-t border-white/15 flex items-center gap-2">
                      <Link
                        to="/contact?tab=meeting"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-white text-xs font-semibold shadow-lg transition-all"
                      >
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{isHi ? "मीटिंग बुक करें" : "Book Strategy Call"}</span>
                      </Link>
                      <a
                        href={`https://wa.me/${waNum}?text=${encodeURIComponent(
                          `Hello ${founder.name}, I would like to discuss a software project with Orbitex Technologies.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-100 text-xs font-semibold backdrop-blur-sm transition-colors"
                      >
                        <WhatsAppIcon variant="glyph" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={phoneHref}
                        title={phoneDisplay}
                        aria-label={`Call ${phoneDisplay}`}
                        className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sky-100 transition-colors shrink-0"
                      >
                        <PhoneCall className="w-4 h-4" />
                      </a>
                      {founder.linkedinUrl && (
                        <a
                          href={founder.linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Founder LinkedIn"
                          className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sky-200 transition-colors shrink-0"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                      {founder.githubUrl && (
                        <a
                          href={founder.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Founder GitHub"
                          className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sky-200 transition-colors shrink-0"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Interactive Content Area */}
                  <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-gradient-to-br from-[var(--bg-elevated)] via-[var(--bg-elevated)] to-[var(--bg-subtle)]/40">
                    {/* Top Row: Label + Interactive Tabs */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest orbitex-text-accent">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>{isHi ? "तकनीकी नेतृत्व व विज़न" : "Architecture & Leadership"}</span>
                        </div>

                        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                          {founderTabs.map((tb) => (
                            <button
                              key={tb.key}
                              type="button"
                              onClick={() => setFounderTab(tb.key)}
                              className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                                founderTab === tb.key
                                  ? "btn-primary shadow-xs"
                                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              {tb.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 4 Quick Authority Metric Tiles */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { val: "50+", label: isHi ? "बिज़नेस कैटेगरी" : "Categories" },
                          { val: "500+", label: isHi ? "सॉफ्टवेयर ब्लूप्रिंट" : "Software Systems" },
                          { val: "EN | HI", label: isHi ? "द्विभाषी प्लेटफॉर्म" : "Bilingual Ready" },
                          { val: "< 24h", label: isHi ? "डायरेक्ट सपोर्ट" : "Response SLA" }
                        ].map((m) => (
                          <div
                            key={m.label}
                            className="px-3 py-2 rounded-xl bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                          >
                            <div className="font-display font-extrabold text-sm sm:text-base orbitex-text-accent">
                              {m.val}
                            </div>
                            <div className="text-[10.5px] font-medium text-[var(--text-muted)]">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Dynamic Interactive Tab Body */}
                      <AnimatePresence mode="wait">
                        {founderTab === "vision" && (
                          <motion.div
                            key="vision"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="space-y-3"
                          >
                            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                              {pickLang(founder, "bio", lang)}
                            </p>

                            <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] border-l-4 border-l-orange-500 bg-[var(--bg-subtle)]/55 flex items-start gap-2.5">
                              <Quote className="w-4 h-4 orbitex-text-warm shrink-0 mt-0.5" />
                              <p className="text-xs sm:text-[13px] italic text-[var(--text-primary)] leading-relaxed">
                                {isHi
                                  ? "हर व्यवसाय को ऐसी विश्वसनीय और पारदर्शी डिजिटल प्रणाली मिलनी चाहिए जो रोज़मर्रा के संचालन को सरल बनाए—बिना अनावश्यक जटिलता के।"
                                  : "Every ambitious business deserves dependable, custom-fit software that replaces manual chaos with clear real-time operations—built cleanly and transparently."}
                              </p>
                            </div>

                            <div className="grid sm:grid-cols-3 gap-2.5">
                              {[
                                {
                                  icon: Layers,
                                  title: isHi ? "50+ उद्योग श्रेणी" : "50+ Industry Suites",
                                  desc: isHi ? "500+ तैयार सॉफ्टवेयर स्पेक्स" : "500+ ready solution pages"
                                },
                                {
                                  icon: Code2,
                                  title: isHi ? "एंटरप्राइज़ सुरक्षा" : "RBAC & Cloud Security",
                                  desc: isHi ? "Node · React · Prisma · MySQL" : "Node · React · Prisma · MySQL"
                                },
                                {
                                  icon: Sparkles,
                                  title: isHi ? "लाइव डेमो प्रथम" : "Demo-First Delivery",
                                  desc: isHi ? "लॉन्च से पहले लाइव प्रीव्यू" : "Inspect workflows before rollout"
                                }
                              ].map((pil, idx) => {
                                const PIcon = pil.icon;
                                return (
                                  <div
                                    key={idx}
                                    className="p-3 rounded-xl bg-[var(--bg-page)]/70 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors space-y-1.5"
                                  >
                                    <div className="w-7 h-7 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-accent)] flex items-center justify-center">
                                      <PIcon className="w-3.5 h-3.5 orbitex-text-accent" />
                                    </div>
                                    <div className="font-display font-bold text-xs text-[var(--text-primary)]">
                                      {pil.title}
                                    </div>
                                    <div className="text-[11px] text-[var(--text-muted)] leading-snug">{pil.desc}</div>
                                  </div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}

                        {founderTab === "builds" && (
                          <motion.div
                            key="builds"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="grid sm:grid-cols-2 gap-2.5"
                          >
                            {[
                              {
                                title: "RestaurantOS",
                                sub: isHi ? "POS, QR टेबल ऑर्डर व KOT" : "Table POS, QR Ordering & KOT",
                                to: "/solutions/restaurant-management-system"
                              },
                              {
                                title: "CoachingOS",
                                sub: isHi ? "बैच, शुल्क व QR उपस्थिति" : "Batch, Fees & Student Portal",
                                to: "/solutions/coaching-management-system"
                              },
                              {
                                title: "SalonOS",
                                sub: isHi ? "बुकिंग, स्टाफ कमीशन व CRM" : "Smart Bookings & Memberships",
                                to: "/solutions/salon-management-system"
                              },
                              {
                                title: isHi ? "सभी 500+ सॉल्यूशंस" : "Complete 500+ Directory",
                                sub: isHi ? "50 उद्योग श्रेणियाँ देखें" : "Explore all 50 categories",
                                to: "/solutions"
                              }
                            ].map((b) => (
                              <Link
                                key={b.title}
                                to={b.to}
                                className="group p-3.5 rounded-xl bg-[var(--bg-page)]/70 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-center justify-between gap-2 transition-all"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-8 h-8 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-accent)] flex items-center justify-center shrink-0">
                                    <Rocket className="w-4 h-4 orbitex-text-accent" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-display font-bold text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate">
                                      {b.title}
                                    </div>
                                    <div className="text-[11px] text-[var(--text-muted)] truncate">{b.sub}</div>
                                  </div>
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0" />
                              </Link>
                            ))}
                          </motion.div>
                        )}

                        {founderTab === "approach" && (
                          <motion.div
                            key="approach"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="space-y-2.5"
                          >
                            {[
                              {
                                title: isHi ? "निर्णय से पहले लाइव डेमो" : "1. Live Walkthrough Before Any Commitment",
                                desc: isHi ? "अपनी टीम के साथ वास्तविक डैशबोर्ड और मोबाइल फ्लो टेस्ट करें।" : "Test interactive modules and workflows with zero upfront pressure."
                              },
                              {
                                title: isHi ? "पारदर्शी सेटअप + मासिक मॉडल" : "2. Transparent Setup + Monthly Pricing",
                                desc: isHi ? "बिना छिपे शुल्क के स्पष्ट विकास और मेंटेनेंस SLA।" : "Clear one-time setup, predictable monthly SaaS, and ongoing cloud support."
                              },
                              {
                                title: isHi ? "सीधे आर्किटेक्ट एक्सेस" : "3. Direct Architecture & Rapid Support",
                                desc: isHi ? "कस्टम API, GST बिलिंग और CRM वर्कफ़्लो में त्वरित सहायता।" : "Direct escalation at +91 97583 98954 for custom integrations & scaling."
                              }
                            ].map((item) => (
                              <div
                                key={item.title}
                                className="p-3 rounded-xl bg-[var(--bg-page)]/70 border border-[var(--border-subtle)] flex items-start gap-2.5"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <div>
                                  <div className="font-display font-bold text-xs text-[var(--text-primary)]">{item.title}</div>
                                  <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">{item.desc}</div>
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Wrapped Skill Tags + Quick Phone/Directory Strip */}
                    <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono uppercase tracking-widest text-[10.5px] text-[var(--text-muted)]">
                          {isHi ? "मुख्य तकनीकी विशेषज्ञता" : "Core Stack & Capabilities"}
                        </span>
                        <div className="flex items-center gap-3">
                          <a href={phoneHref} className="font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                            {phoneDisplay}
                          </a>
                          <Link
                            to="/solutions"
                            className="font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1"
                          >
                            <span>{isHi ? "500+ सॉल्यूशंस" : "Explore 500+ Solutions"}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {splitExpertise(founder.expertise).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full text-[11px] font-semibold orbitex-pill-accent"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* SPECIALIZED TEAM DESKS */}
            {teamDesks.length > 0 && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                      {isHi ? "विशेषज्ञ इंजीनियरिंग डेस्क" : "Dedicated Functional Desks"}
                    </span>
                    <h2 className="font-display text-2xl font-bold mt-1">
                      {isHi ? "उत्पाद, डिज़ाइन और ग्रोथ टीमें" : "Product, UI/UX & Automation Engineering Desks"}
                    </h2>
                  </div>
                  <Link
                    to="/services"
                    className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1"
                  >
                    <span>{isHi ? "सभी सेवाएँ देखें" : "Explore Engineering Services"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {teamDesks.map((m) => (
                    <SpotlightCard key={m.id} className="overflow-hidden flex flex-col justify-between">
                      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-sky-400 to-orange-500" />
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3.5">
                            <div
                              className="w-14 h-14 rounded-2xl border border-[var(--border-accent)] flex items-center justify-center font-display font-extrabold text-lg text-white shrink-0 overflow-hidden shadow-md"
                              style={{ background: "var(--btn-grad)" }}
                            >
                              {m.avatarUrl ? (
                                <img src={resolveUploadUrl(m.avatarUrl)} alt={m.name} className="w-full h-full object-cover" />
                              ) : (
                                <span>{getInitials(m.name, 2)}</span>
                              )}
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-xl leading-snug">{m.name}</h3>
                              <div className="text-xs font-semibold orbitex-text-accent mt-0.5">
                                {pickLang(m, "role", lang)}
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            {pickLang(m, "bio", lang)}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            {splitExpertise(m.expertise).map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {m.linkedinUrl && (
                              <a href={m.linkedinUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                                <Linkedin className="w-4 h-4" />
                              </a>
                            )}
                            {m.githubUrl && (
                              <a href={m.githubUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        <div className="p-7 rounded-3xl orbitex-cta-band flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-lg">
              {isHi ? "हमारी इंटर्नशिप व ट्रेनिंग कोहोर्ट देखें" : "Want to Build Real Production Modules With Us?"}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {isHi ? "पारदर्शी मूल्यांकन के साथ प्रैक्टिकल प्रोजेक्ट्स पर काम करें।" : "Explore our structured engineering & UI/UX internship cohorts."}
            </p>
          </div>
          <Link to="/internship" className="px-5 py-2.5 rounded-xl text-xs font-semibold btn-primary inline-flex items-center gap-1.5 shrink-0 self-start">
            <span>{isHi ? "इंटर्नशिप देखें" : "Explore Internships"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
