import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Linkedin,
  Github,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Calendar,
  MapPin,
  Cpu,
  Layers,
  Code2,
  Quote
} from "lucide-react";
import { motion } from "framer-motion";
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

  const settings = bootstrap.settings || {};
  const waNum = String(settings.whatsapp_number || "919758398954").replace(/[^0-9]/g, "");

  useEffect(() => {
    api
      .get("/api/public/team")
      .then(({ data }) => setMembers(data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const founder =
    members.find((m) => /founder/i.test(m.roleEn || "") || m.sortOrder === 1) || members[0] || null;
  const teamDesks = founder ? members.filter((m) => m.id !== founder.id) : [];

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
                className="rounded-3xl p-[1.5px] bg-gradient-to-br from-blue-500/45 via-sky-300/30 to-orange-500/45 shadow-[0_24px_70px_-18px_rgba(6,21,57,0.28)]"
              >
                <div className="rounded-[22.5px] overflow-hidden bg-[var(--bg-elevated)] grid lg:grid-cols-12 items-stretch">
                  {/* Left Dark-Navy Executive Identity Column */}
                  <div className="lg:col-span-5 relative overflow-hidden p-5 sm:p-6 bg-gradient-to-br from-[#061539] via-[#0b2358] to-[#12367c] text-white flex flex-col justify-between gap-4">
                    <svg
                      viewBox="0 0 220 220"
                      className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 opacity-15"
                      aria-hidden="true"
                    >
                      <circle cx="110" cy="110" r="88" stroke="#3B82F6" strokeWidth="14" fill="none" strokeDasharray="190 120" />
                      <circle cx="110" cy="110" r="62" stroke="#F97316" strokeWidth="10" fill="none" strokeDasharray="140 90" />
                    </svg>

                    <div className="relative z-10 space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-semibold text-sky-200">
                          <Sparkles className="w-3 h-3 text-orange-400" />
                          <span>{isHi ? "संस्थापक प्रोफ़ाइल" : "Founder Spotlight"}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10.5px] font-medium text-emerald-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>{isHi ? "परामर्श उपलब्ध" : "Active Advisory"}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-[2px] bg-gradient-to-br from-sky-400 via-blue-500 to-orange-500 shrink-0 shadow-lg">
                          <div className="w-full h-full rounded-[14px] bg-[#07183b] flex items-center justify-center overflow-hidden">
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
                      <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#04102b] aspect-[16/9] shadow-xl group">
                        <img
                          src={resolveUploadUrl(founder.avatarUrl) || "/images/founder-manish-patel.jpg"}
                          alt={`${founder.name} — ${pickLang(founder, "role", lang)}`}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                          onError={(e) => {
                            e.currentTarget.src = "/images/founder-manish-patel.jpg";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#051231]/85 via-transparent to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-sky-100 truncate">
                            {isHi ? "सिस्टम आर्किटेक्चर एवं प्रोडक्ट स्टूडियो" : "Systems Architecture & SaaS Studio"}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-mono text-orange-300 shrink-0">
                            Orbitex Lead
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Direct Founder Channels (Balanced Full-Row CTA Grid) */}
                    <div className="relative z-10 pt-3 border-t border-white/15 flex items-center gap-2">
                      <Link
                        to="/contact?tab=meeting"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-white text-xs font-semibold shadow-lg transition-all"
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
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-sm transition-colors"
                      >
                        <WhatsAppIcon variant="glyph" className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                        <span>WhatsApp</span>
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

                  {/* Right Bio, Vision, Execution Pillars & Stack (Tight Balanced Spacing) */}
                  <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-center gap-4">
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest orbitex-text-accent">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>{isHi ? "दृष्टिकोण और तकनीकी नेतृत्व" : "Architecture Vision & Product Leadership"}</span>
                      </div>

                      <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                        {pickLang(founder, "bio", lang)}
                      </p>

                      {/* Clean Founder Statement Callout */}
                      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5">
                        <Quote className="w-4 h-4 orbitex-text-warm shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-[13px] italic text-[var(--text-primary)] leading-relaxed">
                          {isHi
                            ? "हर व्यवसाय को ऐसी विश्वसनीय और पारदर्शी डिजिटल प्रणाली मिलनी चाहिए जो रोज़मर्रा के संचालन को सरल बनाए—बिना अनावश्यक जटिलता के।"
                            : "Every ambitious business deserves dependable, custom-fit software that replaces manual chaos with clear real-time operations—built cleanly and transparently."}
                        </p>
                      </div>

                      {/* 3 Executive Delivery Pillars */}
                      <div className="grid sm:grid-cols-3 gap-2.5">
                        {[
                          {
                            icon: Layers,
                            title: isHi ? "50+ उद्योग श्रेणी" : "50+ Industry Blueprints",
                            desc: isHi ? "500+ तैयार व कस्टम सॉल्यूशंस" : "500+ structured software specs"
                          },
                          {
                            icon: Code2,
                            title: isHi ? "फुल-स्टैक सिस्टम" : "Full-Stack Security",
                            desc: isHi ? "Node.js · React · Prisma · MySQL" : "Node · React · Prisma · MySQL"
                          },
                          {
                            icon: Sparkles,
                            title: isHi ? "लाइव डेमो प्रथम" : "Demo-First Approach",
                            desc: isHi ? "निर्णय से पहले लाइव प्रीव्यू" : "Inspect workflows before rollout"
                          }
                        ].map((pil, idx) => {
                          const PIcon = pil.icon;
                          return (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-[var(--bg-page)]/65 border border-[var(--border-subtle)] space-y-1"
                            >
                              <PIcon className="w-4 h-4 orbitex-text-accent" />
                              <div className="font-display font-bold text-xs text-[var(--text-primary)]">
                                {pil.title}
                              </div>
                              <div className="text-[11px] text-[var(--text-muted)] leading-snug">{pil.desc}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Wrapped Skill Tags (Anchored Tightly Under Pillars) */}
                    <div className="pt-3.5 border-t border-[var(--border-subtle)] flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10.5px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                          {isHi ? "मुख्य तकनीकी विशेषज्ञता" : "Core Architecture & Engineering Stack"}
                        </span>
                        <Link
                          to="/solutions"
                          className="text-[11px] font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1"
                        >
                          <span>{isHi ? "500+ सॉल्यूशंस देखें" : "Explore 500+ Solutions"}</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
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
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                    {isHi ? "विशेषज्ञ इंजीनियरिंग डेस्क" : "Dedicated Functional Desks"}
                  </span>
                  <h2 className="font-display text-2xl font-bold mt-1">
                    {isHi ? "उत्पाद, डिज़ाइन और ग्रोथ टीमें" : "Product, UI/UX & Automation Engineering Desks"}
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {teamDesks.map((m) => (
                    <SpotlightCard key={m.id} className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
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
