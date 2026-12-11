import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Lock,
  Sparkles,
  ChevronRight
} from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { OrbitexLogo } from "../common/OrbitexLogo";
import { WhatsAppIcon } from "../common/WhatsAppIcon";

export function Footer() {
  const { t } = useTranslation();
  const { bootstrap, lang } = useApp();
  const settings = bootstrap.settings || {};
  const isHi = lang === "hi";

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const waRaw = String(settings.whatsapp_number || "919876543210").replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${waRaw}?text=${encodeURIComponent(
    "Hello Orbitex Technologies, I would like to discuss software or digital solutions for my business."
  )}`;

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus({ state: "loading", msg: "" });
    try {
      const { data } = await api.post("/api/public/newsletter", {
        email: email.trim(),
        locale: lang
      });
      setStatus({ state: "success", msg: data.message });
      setEmail("");
    } catch (err) {
      setStatus({
        state: "error",
        msg: err.response?.data?.message || "Subscription failed"
      });
    }
  }

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] mt-14 overflow-hidden">
      {/* Subtle Top Scanning Gradient Beam */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-30%", "130%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-0 left-0 w-1/3 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.7), rgba(var(--accent2-rgb), 0.7), transparent)"
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-24 sm:pb-20 relative z-10">
        {/* Executive Newsletter + Quick Dispatch Card */}
        <div className="rounded-3xl p-6 sm:p-8 orbitex-cta-band mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
          <div className="max-w-xl space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest orbitex-text-accent">
              <Sparkles className="w-3.5 h-3.5 orbitex-text-warm" />
              <span>{isHi ? "ऑर्बिटेक्स अपडेट डेस्क" : "Orbitex Product Dispatch"}</span>
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold">
              {t("footer.newsletterTitle")}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {t("footer.newsletterSub")}
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full lg:w-[410px] shrink-0">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("footer.emailPlaceholder")}
                className="flex-1 px-4 py-3 rounded-xl orbitex-input text-sm"
              />
              <button
                type="submit"
                disabled={status.state === "loading"}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold btn-primary disabled:opacity-60"
              >
                <span>{t("footer.subscribe")}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {status.state === "success" && (
              <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> {status.msg}
              </p>
            )}
            {status.state === "error" && (
              <p className="mt-2 text-xs text-rose-600 dark:text-rose-400">{status.msg}</p>
            )}
          </form>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <OrbitexLogo />
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isHi
                ? settings.tagline_hi || t("brand.tagline")
                : settings.tagline_en || t("brand.tagline")}
            </p>

            {/* Quick WhatsApp Support + Status Chip */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isHi ? "WhatsApp चैट" : "WhatsApp Desk"}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>{isHi ? "सपोर्ट सक्रिय" : "Live Support"}</span>
              </span>
            </div>

            <div className="space-y-2 text-xs text-[var(--text-secondary)] pt-1">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
                <span>{settings.contact_email || "hello@orbitextechnologies.com"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
                <span>{settings.contact_phone || "+91 98765 43210"}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--accent-primary)" }} />
                <span>
                  {isHi
                    ? settings.office_address_hi || "Noida / Remote Pan-India"
                    : settings.office_address_en || "Noida / Remote Pan-India"}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-xs uppercase tracking-widest mb-4 orbitex-text-accent">
              {t("nav.services")} & {t("nav.solutions")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {[
                { to: "/services/website-development", label: "Website Development" },
                { to: "/services/custom-software-saas", label: "Custom Software & SaaS" },
                { to: "/services/business-automation", label: "Business Automation & CRM" },
                { to: "/solutions", label: "Industry Solutions" },
                { to: "/pricing", label: t("nav.pricing") }
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-secondary)] opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-xs uppercase tracking-widest mb-4 orbitex-text-accent">
              {t("nav.products")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {[
                { to: "/products", label: isHi ? "सभी SaaS सूट्स" : "Interactive Suite Hub" },
                { to: "/products/restaurantos", label: "RestaurantOS" },
                { href: "https://restaurant-os-pi-nine.vercel.app/", label: isHi ? "RestaurantOS लाइव डेमो" : "RestaurantOS Live Demo" },
                { to: "/products/salonos", label: "SalonOS" },
                { to: "/products/garage-pro", label: "Garage Pro" },
                { to: "/products/coachingos", label: "CoachingOS" },
                { href: "https://coaching-os-xi.vercel.app/", label: isHi ? "CoachingOS लाइव डेमो" : "CoachingOS Live Demo" },
                { to: "/portfolio", label: t("nav.portfolio") }
              ].map((item) => (
                <li key={item.to || item.href}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-secondary)] opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-secondary)] opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-xs uppercase tracking-widest mb-4 orbitex-text-accent">
              {isHi ? "कंपनी" : "Company"}
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {[
                { to: "/about", label: t("nav.about") },
                { to: "/team", label: isHi ? "हमारी टीम" : "Team" },
                { to: "/internship", label: t("nav.internship") },
                { to: "/blog", label: t("nav.blog") },
                { to: "/contact", label: t("nav.contact") }
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-secondary)] opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} Orbitex Technologies. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[var(--text-primary)] transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="hover:text-[var(--text-primary)] transition-colors">
              {t("footer.terms")}
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full orbitex-pill-accent hover:opacity-90 transition-opacity font-medium"
            >
              <Lock className="w-3 h-3" /> {t("footer.adminPortal")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
