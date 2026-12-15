import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Calendar,
  Box,
  FolderKanban,
  Mail,
  GraduationCap,
  ClipboardCheck,
  MonitorPlay,
  ArrowRight,
  ArrowUpRight,
  IndianRupee,
  TrendingUp,
  Clock,
  FileText,
  BookOpen,
  ShieldCheck,
  Layers,
  RefreshCw,
  Sparkles,
  Activity,
  ExternalLink,
  CheckCircle2,
  Database,
  Star
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";

const STATUS_BADGE = {
  NEW: "bg-blue-500/12 text-blue-700 dark:text-sky-400 border-blue-500/30",
  CONTACTED: "bg-sky-500/12 text-sky-700 dark:text-sky-400 border-sky-500/30",
  QUALIFIED: "bg-indigo-500/12 text-indigo-700 dark:text-indigo-400 border-indigo-500/30",
  PROPOSAL: "bg-orange-500/12 text-orange-700 dark:text-orange-400 border-orange-500/30",
  WON: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
  LOST: "bg-rose-500/12 text-rose-700 dark:text-rose-400 border-rose-500/30"
};

function AnimatedCounter({ value = 0, prefix = "", suffix = "" }) {
  const numeric = Number(value) || 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf;
    const duration = 650;
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(numeric * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [numeric]);

  return (
    <span>
      {prefix}
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function AdminDashboardPage() {
  const { user } = useApp();
  const [overview, setOverview] = useState(null);
  const [forbidden, setForbidden] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [feedTab, setFeedTab] = useState("leads"); // leads | meetings | audit

  const fetchOverview = useCallback((silent = false) => {
    if (silent) setRefreshing(true);
    else setLoading(true);
    api
      .get("/api/admin/analytics/overview")
      .then((res) => {
        setOverview(res.data.data);
        setForbidden(false);
      })
      .catch((err) => {
        if (err.response?.status === 403) {
          setForbidden(true);
        }
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);

  useEffect(() => {
    fetchOverview(false);
  }, [fetchOverview]);

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="h-36 rounded-3xl orbitex-card animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-2xl orbitex-card animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-24 rounded-2xl orbitex-card animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (forbidden || !overview) {
    return (
      <div className="space-y-6">
        <div className="p-7 rounded-3xl bg-gradient-to-br from-[#061539] via-[#0b2358] to-[#12367c] text-white border border-blue-500/25 space-y-2 shadow-xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-300">
            <ShieldCheck className="w-4 h-4 text-orange-400" />
            <span>{user?.roleLabel || user?.role} Workspace</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Welcome back, {user?.name}</h1>
          <p className="text-sm text-slate-300">
            Jump directly to your authorized catalog, CMS, and editorial operations modules below.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "500+ Solutions Hub", desc: "Manage all 50 categories, 500+ software items, screenshots & pricing.", to: "/admin/solutions", icon: Layers },
            { title: "CMS Pages, Pricing & Team", desc: "Update homepage bilingual sections and team directory.", to: "/admin/pages", icon: FileText },
            { title: "Services & SaaS Catalog", desc: "Manage services, products, and live demos.", to: "/admin/services", icon: Box },
            { title: "Portfolio Case Studies", desc: "Publish engineering case studies and stacks.", to: "/admin/portfolio", icon: FolderKanban },
            { title: "Blog & SEO Insights", desc: "Write bilingual growth and architecture guides.", to: "/admin/blog", icon: BookOpen },
            { title: "Internship Tracks", desc: "Manage open cohorts and review applications.", to: "/admin/internships", icon: GraduationCap }
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="p-5 rounded-2xl orbitex-card hover:border-[var(--border-accent)] hover:-translate-y-0.5 transition-all space-y-2.5 group"
              >
                <Icon className="w-5 h-5 orbitex-text-accent" />
                <h2 className="font-display font-bold text-base group-hover:text-[var(--accent-primary)]">
                  {card.title}
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">{card.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  const c = overview.counts;
  const executiveMetrics = [
    {
      label: "Open Pipeline Value",
      numValue: c.openPipelineValue || 0,
      prefix: "₹",
      sub: `${c.newLeadsCount} New · ${c.openFollowUps || 0} Follow-Ups Due`,
      icon: IndianRupee,
      barGrad: "from-blue-600 to-sky-400",
      iconBox: "bg-blue-600 text-white shadow-blue-500/25",
      surface: "from-blue-500/12 via-blue-500/5 to-transparent border-blue-500/25",
      to: "/admin/leads"
    },
    {
      label: "Won Revenue Value",
      numValue: c.wonPipelineValue || 0,
      prefix: "₹",
      sub: `${c.wonLeadsCount} Closed Won Deals`,
      icon: TrendingUp,
      barGrad: "from-emerald-600 to-teal-400",
      iconBox: "bg-emerald-600 text-white shadow-emerald-500/25",
      surface: "from-emerald-500/12 via-emerald-500/5 to-transparent border-emerald-500/25",
      to: "/admin/leads"
    },
    {
      label: "Lead Conversion Rate",
      numValue: c.conversionRate || 0,
      suffix: "%",
      sub: `${c.wonLeadsCount} won out of ${c.totalLeads} leads`,
      icon: Users,
      barGrad: "from-indigo-600 to-violet-400",
      iconBox: "bg-indigo-600 text-white shadow-indigo-500/25",
      surface: "from-indigo-500/12 via-indigo-500/5 to-transparent border-indigo-500/25",
      to: "/admin/analytics"
    },
    {
      label: "Pending Follow-Ups",
      numValue: c.openFollowUps || 0,
      sub: `${c.pendingMeetings} Pending Meetings`,
      icon: Clock,
      barGrad: "from-orange-500 to-amber-400",
      iconBox: "bg-orange-500 text-white shadow-orange-500/25",
      surface: "from-orange-500/12 via-orange-500/5 to-transparent border-orange-500/25",
      to: "/admin/meetings"
    }
  ];

  const stats = [
    { label: "500+ Solutions Hub", value: c.totalSolutionItems ?? 500, sub: `${c.totalSolutionCategories ?? 50} Business Categories`, icon: Layers, to: "/admin/solutions", badge: "bg-blue-500/15 text-blue-600 dark:text-sky-400" },
    { label: "Total CRM Leads", value: c.totalLeads, sub: `${c.newLeadsCount} New`, icon: Users, to: "/admin/leads", badge: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400" },
    { label: "Contact Inquiries", value: c.totalInquiries, sub: `${c.unreadInquiries} Unread`, icon: Mail, to: "/admin/customers", badge: "bg-orange-500/15 text-orange-600 dark:text-orange-400" },
    { label: "Demo Requests", value: c.totalDemos, sub: `${c.totalProducts} Active SaaS`, icon: MonitorPlay, to: "/admin/customers", badge: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
    { label: "Meetings Booked", value: c.totalMeetings, sub: `${c.pendingMeetings} Pending`, icon: Calendar, to: "/admin/meetings", badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
    { label: "Published Projects", value: c.totalProjects, sub: "Portfolio Case Studies", icon: FolderKanban, to: "/admin/portfolio", badge: "bg-sky-500/15 text-sky-600 dark:text-sky-400" },
    { label: "Business Audits", value: c.totalAudits, sub: "Completed Assessments", icon: ClipboardCheck, to: "/admin/customers", badge: "bg-violet-500/15 text-violet-600 dark:text-violet-400" },
    { label: "Internships & News", value: c.totalApplications, sub: `${c.totalSubscribers} Subscribers`, icon: GraduationCap, to: "/admin/internships", badge: "bg-rose-500/15 text-rose-600 dark:text-rose-400" }
  ];

  const recentMeetings = overview.recentMeetings || [];
  const topPriorities = overview.topPrioritySolutions || [];

  return (
    <div className="space-y-6">
      {/* 1. HERO EXECUTIVE COMMAND BANNER */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#061539] via-[#0b2358] to-[#12367c] text-white border border-blue-400/20 shadow-[0_24px_64px_-16px_rgba(6,21,57,0.35)]"
      >
        <div
          className="pointer-events-none absolute -top-20 -right-12 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 w-64 h-64 rounded-full bg-sky-400/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-[11px] font-semibold text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>LIVE TIDB SYNC · orbitex_db</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-sky-200">
                <Database className="w-3 h-3 text-orange-300" />
                <span>{user?.roleLabel || "Super Admin"}</span>
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Welcome back, {user?.name || "Manish Kumar Patel"}
            </h1>
            <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed">
              Manage your 50-category / {c.totalSolutionItems ?? 500}+ software portfolio, real-time CRM leads, demo bookings, consultations, and bilingual CMS from one unified command deck.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => fetchOverview(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold backdrop-blur-sm transition-all disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
              <span>{refreshing ? "Syncing..." : "Refresh Data"}</span>
            </button>
            <Link
              to="/admin/solutions"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-xs font-semibold backdrop-blur-sm transition-all"
            >
              <Layers className="w-3.5 h-3.5 text-orange-300" />
              <span>500+ Solutions</span>
            </Link>
            <Link
              to="/admin/leads"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-white text-xs font-semibold shadow-lg transition-all"
            >
              <span>Open Leads Board</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 2. EXECUTIVE REVENUE & PIPELINE METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {executiveMetrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <Link
                to={m.to}
                className={`block relative overflow-hidden p-5 rounded-2xl bg-[var(--bg-elevated)] bg-gradient-to-br ${m.surface} border shadow-sm hover:shadow-xl transition-all space-y-3 group`}
              >
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${m.barGrad}`} />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">{m.label}</span>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-md transition-transform group-hover:scale-110 ${m.iconBox}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
                  <AnimatedCounter value={m.numValue} prefix={m.prefix} suffix={m.suffix} />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>{m.sub}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity orbitex-text-accent" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* 3. OPERATIONAL ECOSYSTEM + 500+ SOLUTIONS HUB SPOTLIGHT */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* 8 Interactive Module KPI Tiles */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.1 + idx * 0.03 }}
                whileHover={{ y: -3 }}
              >
                <Link
                  to={s.to}
                  className="h-full p-4 rounded-2xl orbitex-card border border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:shadow-lg transition-all flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center ${s.badge} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--accent-primary)] transition-all" />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                      <AnimatedCounter value={s.value} />
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5 truncate">
                      {s.label}
                    </div>
                    <div className="text-[10.5px] text-[var(--text-muted)] truncate mt-0.5">{s.sub}</div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Right Quick Launch & Catalogue Command Card */}
        <div className="lg:col-span-4 rounded-2xl orbitex-card border border-[var(--border-accent)] p-5 flex flex-col justify-between gap-4 bg-gradient-to-b from-[var(--bg-elevated)] to-[var(--bg-subtle)]/40">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider orbitex-text-accent">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span>Solutions Portfolio</span>
              </span>
              <Link to="/admin/solutions" className="text-xs font-semibold orbitex-text-accent hover:underline">
                Manage All →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-[var(--bg-page)]/80 border border-[var(--border-subtle)]">
                <div className="font-display text-xl font-extrabold orbitex-text-accent">
                  <AnimatedCounter value={c.totalSolutionCategories ?? 50} />
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">Active Categories</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-page)]/80 border border-[var(--border-subtle)]">
                <div className="font-display text-xl font-extrabold text-orange-500">
                  <AnimatedCounter value={c.totalSolutionItems ?? 500} />
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">Software Pages</div>
              </div>
            </div>

            {topPriorities.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                  <Star className="w-3 h-3 text-orange-400" />
                  <span>Top Flagship Priorities</span>
                </div>
                <div className="space-y-1.5">
                  {topPriorities.slice(0, 3).map((item) => (
                    <Link
                      key={item.id}
                      to={`/solutions/${item.slug}`}
                      target="_blank"
                      className="px-3 py-1.5 rounded-xl bg-[var(--bg-page)]/70 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-center justify-between text-xs transition-colors"
                    >
                      <span className="font-medium truncate">
                        #{item.priorityRank} {item.nameEn}
                      </span>
                      <ExternalLink className="w-3 h-3 text-[var(--text-muted)] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)]">
            <Link to="/admin/pages" className="py-2 px-3 rounded-xl text-center text-xs font-semibold btn-secondary">
              Edit Site CMS
            </Link>
            <Link to="/admin/customers" className="py-2 px-3 rounded-xl text-center text-xs font-semibold btn-primary">
              View Inquiries
            </Link>
          </div>
        </div>
      </div>

      {/* 4. ANIMATED LEAD PIPELINE & ACQUISITION VISUALIZATION */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-blue-500/15 text-blue-600 dark:text-sky-400 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-display font-bold text-base sm:text-lg">Lead Pipeline by Stage</h2>
                <p className="text-[11px] text-[var(--text-muted)]">Real-time funnel progression across stages</p>
              </div>
            </div>
            <Link to="/admin/leads" className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1">
              Open CRM <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {overview.leadsByStatus.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No leads recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {overview.leadsByStatus.map((row) => {
                const pct = Math.min(100, Math.round((row.count / Math.max(1, c.totalLeads)) * 100));
                return (
                  <div key={row.status} className="space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${STATUS_BADGE[row.status] || ""}`}>
                        {row.status}
                      </span>
                      <span className="font-mono font-bold orbitex-text-accent">
                        {row.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ background: "var(--btn-grad)" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-display font-bold text-base sm:text-lg">Lead Acquisition Channels</h2>
                <p className="text-[11px] text-[var(--text-muted)]">Source breakdown across Chatbot, Forms & Demos</p>
              </div>
            </div>
            <Link to="/admin/analytics" className="text-xs font-semibold orbitex-text-accent hover:underline">
              Analytics →
            </Link>
          </div>
          {overview.leadsBySource.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No lead source activity yet.</p>
          ) : (
            <div className="space-y-3">
              {overview.leadsBySource.map((row) => {
                const pct = Math.min(100, Math.round((row.count / Math.max(1, c.totalLeads)) * 100));
                return (
                  <div key={row.source} className="space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-semibold text-[var(--text-secondary)]">{row.source}</span>
                      <span className="font-mono font-bold orbitex-text-warm">
                        {row.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-600 to-orange-500 rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 5. INTERACTIVE TABBED ACTIVITY FEED (LEADS · MEETINGS · SECURITY AUDIT) */}
      <div className="p-6 rounded-2xl orbitex-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] self-start">
            {[
              { key: "leads", label: `Latest CRM Leads (${overview.recentLeads.length})` },
              { key: "meetings", label: `Consultations (${recentMeetings.length})` },
              { key: "audit", label: `Security Audit Trail (${overview.recentAuditLogs.length})` }
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setFeedTab(t.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  feedTab === t.key ? "btn-primary shadow-xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <Link
            to={feedTab === "meetings" ? "/admin/meetings" : feedTab === "audit" ? "/admin/settings" : "/admin/leads"}
            className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1"
          >
            <span>{feedTab === "audit" ? "Open Full Audit Logs" : feedTab === "meetings" ? "Open Consultations" : "View Full CRM Pipeline"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <AnimatePresence mode="wait">
          {feedTab === "leads" && (
            <motion.div
              key="leads"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid md:grid-cols-2 gap-3"
            >
              {overview.recentLeads.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] col-span-2 py-4 text-center">
                  Public inquiries, demo bookings, and audits will appear here automatically.
                </p>
              ) : (
                overview.recentLeads.map((lead) => (
                  <Link
                    key={lead.id}
                    to="/admin/leads"
                    className="p-3.5 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-center justify-between gap-3 text-xs transition-all group"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm group-hover:text-[var(--accent-primary)] truncate">
                        {lead.name}
                      </div>
                      <div className="text-[var(--text-muted)] truncate mt-0.5">
                        {lead.service || lead.source} · {lead.phone || lead.email}
                      </div>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${STATUS_BADGE[lead.status] || "orbitex-pill-accent"}`}>
                      {lead.status}
                    </span>
                  </Link>
                ))
              )}
            </motion.div>
          )}

          {feedTab === "meetings" && (
            <motion.div
              key="meetings"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid md:grid-cols-2 gap-3"
            >
              {recentMeetings.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] col-span-2 py-4 text-center">
                  No consultation requests scheduled yet.
                </p>
              ) : (
                recentMeetings.map((mt) => (
                  <Link
                    key={mt.id}
                    to="/admin/meetings"
                    className="p-3.5 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-center justify-between gap-3 text-xs transition-all"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm truncate">{mt.name}</div>
                      <div className="text-[var(--text-muted)] truncate mt-0.5">
                        {mt.topic || "Consultation Call"} · {mt.preferredDate || "TBD"} {mt.preferredSlot || ""}
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold border orbitex-pill-accent shrink-0">
                      {mt.status}
                    </span>
                  </Link>
                ))
              )}
            </motion.div>
          )}

          {feedTab === "audit" && (
            <motion.div
              key="audit"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid md:grid-cols-2 gap-2.5"
            >
              {overview.recentAuditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <div className="truncate">
                      <span className="font-mono font-semibold orbitex-text-accent">{log.action}</span>{" "}
                      <span className="text-[var(--text-secondary)]">on {log.entity}</span>
                    </div>
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                    {log.user?.name || "System"}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
