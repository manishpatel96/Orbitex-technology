import { useEffect, useState } from "react";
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
  IndianRupee,
  TrendingUp,
  Clock,
  FileText,
  BookOpen,
  ShieldCheck
} from "lucide-react";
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

export function AdminDashboardPage() {
  const { user } = useApp();
  const [overview, setOverview] = useState(null);
  const [forbidden, setForbidden] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/admin/analytics/overview")
      .then((res) => setOverview(res.data.data))
      .catch((err) => {
        if (err.response?.status === 403) {
          setForbidden(true);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-24 rounded-2xl orbitex-card animate-pulse" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-2xl orbitex-card animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (forbidden || !overview) {
    return (
      <div className="space-y-6">
        <div className="p-6 rounded-3xl orbitex-cta-band space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono orbitex-text-accent">
            <ShieldCheck className="w-4 h-4" />
            <span>{user?.roleLabel || user?.role} Workspace</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Welcome back, {user?.name}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Jump directly to your authorized catalog, CMS, and editorial operations modules below.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "CMS Pages, Pricing & Team", desc: "Update homepage bilingual sections and team directory.", to: "/admin/pages", icon: FileText },
            { title: "Services & SaaS Catalog", desc: "Manage services, products, and live demos.", to: "/admin/services", icon: Box },
            { title: "Portfolio Case Studies", desc: "Publish engineering case studies and stacks.", to: "/admin/portfolio", icon: FolderKanban },
            { title: "Blog & SEO Insights", desc: "Write bilingual growth and architecture guides.", to: "/admin/blog", icon: BookOpen },
            { title: "Internship Tracks", desc: "Manage open cohorts and review applications.", to: "/admin/internships", icon: GraduationCap }
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.to} to={card.to} className="p-5 rounded-2xl orbitex-card hover:border-[var(--border-accent)] space-y-2.5 group">
                <Icon className="w-5 h-5 orbitex-text-accent" />
                <h2 className="font-display font-bold text-base group-hover:text-[var(--accent-primary)]">{card.title}</h2>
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
      value: `₹${(c.openPipelineValue || 0).toLocaleString("en-IN")}`,
      sub: `${c.newLeadsCount} New · ${c.openFollowUps || 0} Follow-Ups Due`,
      icon: IndianRupee,
      accent: "from-blue-600/15 to-sky-500/10 border-blue-500/30 text-blue-700 dark:text-sky-400"
    },
    {
      label: "Won Revenue Value",
      value: `₹${(c.wonPipelineValue || 0).toLocaleString("en-IN")}`,
      sub: `${c.wonLeadsCount} Closed Won Deals`,
      icon: TrendingUp,
      accent: "from-emerald-500/15 to-teal-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
    },
    {
      label: "Lead Conversion Rate",
      value: `${c.conversionRate || 0}%`,
      sub: `${c.wonLeadsCount} won out of ${c.totalLeads} leads`,
      icon: Users,
      accent: "from-indigo-500/15 to-blue-600/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-400"
    },
    {
      label: "Pending Follow-Ups",
      value: c.openFollowUps || 0,
      sub: `${c.pendingMeetings} Pending Meetings`,
      icon: Clock,
      accent: "from-orange-500/15 to-amber-500/10 border-orange-500/30 text-orange-700 dark:text-orange-400"
    }
  ];

  const stats = [
    { label: "Total CRM Leads", value: c.totalLeads, sub: `${c.newLeadsCount} New`, icon: Users, to: "/admin/leads", color: "text-blue-600 dark:text-sky-400" },
    { label: "Contact Inquiries", value: c.totalInquiries, sub: `${c.unreadInquiries} Unread`, icon: Mail, to: "/admin/customers", color: "text-orange-600 dark:text-orange-400" },
    { label: "Meetings Booked", value: c.totalMeetings, sub: `${c.pendingMeetings} Pending`, icon: Calendar, to: "/admin/meetings", color: "text-emerald-600 dark:text-emerald-400" },
    { label: "Demo Requests", value: c.totalDemos, sub: `${c.totalProducts} Active Products`, icon: MonitorPlay, to: "/admin/customers", color: "text-amber-600 dark:text-amber-400" },
    { label: "Published Projects", value: c.totalProjects, sub: "Portfolio & Case Studies", icon: FolderKanban, to: "/admin/portfolio", color: "text-blue-700 dark:text-blue-400" },
    { label: "Business Audits", value: c.totalAudits, sub: "Completed Assessments", icon: ClipboardCheck, to: "/admin/customers", color: "text-indigo-600 dark:text-indigo-400" },
    { label: "Internship Apps", value: c.totalApplications, sub: "Candidate Submissions", icon: GraduationCap, to: "/admin/internships", color: "text-rose-600 dark:text-rose-400" },
    { label: "SaaS Products", value: c.totalProducts, sub: `${c.totalSubscribers} Subscribers`, icon: Box, to: "/admin/products", color: "text-teal-600 dark:text-teal-400" }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Executive Command Overview</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Live CRM telemetry and operational metrics synced with MySQL (<code className="orbitex-text-accent">orbitex_db</code>).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/leads" className="px-4 py-2 rounded-xl text-xs font-semibold btn-primary">
            Open Leads Board
          </Link>
          <Link to="/admin/pages" className="px-4 py-2 rounded-xl text-xs font-semibold btn-secondary">
            Edit Website CMS
          </Link>
        </div>
      </div>

      {/* Executive Revenue & Conversion Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {executiveMetrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className={`p-5 rounded-2xl bg-gradient-to-br border ${m.accent} space-y-2`}
            >
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                <span>{m.label}</span>
                <Icon className="w-4 h-4" />
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                {m.value}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">{m.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Operational Module KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              to={s.to}
              className="p-5 rounded-2xl orbitex-card hover:border-[var(--border-accent)] transition-colors space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--text-secondary)] font-medium">{s.label}</span>
                <Icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <div className="font-display text-2xl font-extrabold">{s.value}</div>
              <div className="text-[11px] text-[var(--text-muted)]">{s.sub}</div>
            </Link>
          );
        })}
      </div>

      {/* Visual Pipeline & Sources */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg">Lead Pipeline by Stage</h2>
            <Link to="/admin/leads" className="text-xs orbitex-text-accent hover:underline inline-flex items-center gap-1">
              Open CRM <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {overview.leadsByStatus.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No leads recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {overview.leadsByStatus.map((row) => (
                <div key={row.status} className="space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${STATUS_BADGE[row.status] || ""}`}>
                      {row.status}
                    </span>
                    <span className="font-mono font-bold orbitex-text-accent">{row.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, (row.count / Math.max(1, c.totalLeads)) * 100)}%`,
                        background: "var(--btn-grad)"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <h2 className="font-display font-bold text-lg">Lead Acquisition Sources</h2>
          {overview.leadsBySource.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No lead source activity yet.</p>
          ) : (
            <div className="space-y-3">
              {overview.leadsBySource.map((row) => (
                <div key={row.source} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="font-mono text-[var(--text-secondary)]">{row.source}</span>
                    <span className="font-mono font-bold orbitex-text-warm">{row.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-orange-500 rounded-full"
                      style={{
                        width: `${Math.min(100, (row.count / Math.max(1, c.totalLeads)) * 100)}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Leads & Audit Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg">Latest CRM Leads</h2>
            <Link to="/admin/leads" className="text-xs orbitex-text-accent hover:underline">
              View All
            </Link>
          </div>
          {overview.recentLeads.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">Public inquiries, demo bookings, and audits will appear here.</p>
          ) : (
            <div className="space-y-2.5">
              {overview.recentLeads.map((lead) => (
                <Link
                  key={lead.id}
                  to="/admin/leads"
                  className="p-3 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-center justify-between gap-3 text-xs transition-colors"
                >
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{lead.name}</div>
                    <div className="text-[var(--text-muted)] truncate">
                      {lead.service || lead.source} · {lead.phone || lead.email}
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${STATUS_BADGE[lead.status] || "orbitex-pill-accent"}`}>
                    {lead.status}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg">Security & Admin Audit Trail</h2>
            <Link to="/admin/settings" className="text-xs orbitex-text-accent hover:underline">
              Full Logs
            </Link>
          </div>
          <div className="space-y-2">
            {overview.recentAuditLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-[var(--bg-page)]/60 flex items-center justify-between gap-2 text-xs">
                <div className="truncate">
                  <span className="font-mono orbitex-text-accent">{log.action}</span>{" "}
                  <span className="text-[var(--text-secondary)]">on {log.entity}</span>
                </div>
                <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                  {log.user?.name || "System"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
