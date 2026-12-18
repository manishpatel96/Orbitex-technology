import { useEffect, useState } from "react";
import { UserCheck, Mail, MonitorPlay, ClipboardCheck, Trophy, Calendar, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import api from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { AdminHeroHeader, AdminMetricStrip, AdminEmptyState, AdminAnimatedCard } from "../../components/admin/AdminUiKit";

export function AdminCustomersPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("inquiries");
  const [inquiries, setInquiries] = useState([]);
  const [demos, setDemos] = useState([]);
  const [audits, setAudits] = useState([]);
  const [customers, setCustomers] = useState([]);

  async function loadAll() {
    try {
      const [inqRes, demoRes, auditRes, custRes] = await Promise.all([
        api.get("/api/admin/inquiries"),
        api.get("/api/admin/demos"),
        api.get("/api/admin/audits"),
        api.get("/api/admin/customers")
      ]);
      setInquiries(inqRes.data.data || []);
      setDemos(demoRes.data.data || []);
      setAudits(auditRes.data.data || []);
      setCustomers(custRes.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load customer records");
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function updateInquiryStatus(id, status) {
    try {
      await api.patch(`/api/admin/inquiries/${id}`, { status });
      toast.success("Inquiry status updated");
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  }

  async function updateDemoStatus(id, status) {
    try {
      await api.patch(`/api/admin/demos/${id}`, { status });
      toast.success("Demo request updated");
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  }

  const metrics = [
    { label: "Contact Inquiries", value: inquiries.length, sub: `${inquiries.filter((i) => i.status === "UNREAD").length} Unread`, icon: Mail, tone: "blue", onClick: () => setTab("inquiries") },
    { label: "Demo Requests", value: demos.length, sub: `${demos.filter((d) => d.status === "PENDING").length} Pending`, icon: MonitorPlay, tone: "orange", onClick: () => setTab("demos") },
    { label: "Business Audits", value: audits.length, sub: "Digital Readiness Checks", icon: ClipboardCheck, tone: "indigo", onClick: () => setTab("audits") },
    { label: "Won Customers", value: customers.length, sub: "Closed CRM Deals", icon: Trophy, tone: "emerald", onClick: () => setTab("customers") }
  ];

  return (
    <div className="space-y-6">
      <AdminHeroHeader
        eyebrow="Revenue & Touchpoints"
        title="Inquiries, Demo Queue, Audits & Won Customers"
        subtitle="Track inbound contact submissions, live SaaS demo bookings, readiness audits, and converted accounts in one place."
        icon={UserCheck}
        badge={`${inquiries.length + demos.length + audits.length} Total Touchpoints`}
      />

      <AdminMetricStrip items={metrics} />

      <div className="flex flex-wrap gap-2">
        {[
          { id: "inquiries", label: `Contact Inquiries (${inquiries.length})`, icon: Mail },
          { id: "demos", label: `Demo Requests (${demos.length})`, icon: MonitorPlay },
          { id: "audits", label: `Business Audits (${audits.length})`, icon: ClipboardCheck },
          { id: "customers", label: `Won Customers (${customers.length})`, icon: Trophy }
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                tab === t.id ? "btn-primary shadow-sm" : "orbitex-card text-[var(--text-secondary)] hover:border-[var(--border-accent)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {tab === "inquiries" && (
          <motion.div
            key="inquiries"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-3"
          >
            {inquiries.length === 0 ? (
              <AdminEmptyState
                icon={Mail}
                title="No Contact Inquiries Yet"
                description="Submissions from your Contact page or Solutions Get-a-Quote forms automatically appear here."
              />
            ) : (
              inquiries.map((inq, idx) => (
                <AdminAnimatedCard key={inq.id} delay={idx * 0.03} tone="blue">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-base">{inq.name}</span>
                        {inq.company && (
                          <span className="px-2 py-0.5 rounded-full text-[10.5px] bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                            {inq.company}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium orbitex-text-accent inline-flex flex-wrap items-center gap-2">
                        <span>{inq.service || "General Inquiry"}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1"><Phone className="w-3 h-3" /> {inq.phone}</span>
                        {inq.email && <span>· {inq.email}</span>}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">{inq.message}</p>
                    </div>
                    <select
                      value={inq.status}
                      onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl orbitex-input text-xs font-semibold self-start"
                    >
                      <option value="UNREAD">UNREAD</option>
                      <option value="READ">READ</option>
                      <option value="REPLIED">REPLIED</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </div>
                </AdminAnimatedCard>
              ))
            )}
          </motion.div>
        )}

        {tab === "demos" && (
          <motion.div
            key="demos"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-3"
          >
            {demos.length === 0 ? (
              <AdminEmptyState
                icon={MonitorPlay}
                title="No Demo Requests Yet"
                description="Visitors booking live demos from 500+ software pages, Products, or Ask Orbitex Assistant appear here."
              />
            ) : (
              demos.map((d, idx) => (
                <AdminAnimatedCard key={d.id} delay={idx * 0.03} tone="orange">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="font-display font-bold text-base">
                        {d.name} — <span className="orbitex-text-accent">{d.businessType || d.product?.nameEn || "SaaS Suite"}</span>
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] flex flex-wrap items-center gap-2">
                        <span>Business: <strong>{d.businessName}</strong></span>
                        <span>· Phone: {d.phone}</span>
                        {d.preferredDate && (
                          <span className="inline-flex items-center gap-1"><Calendar className="w-3 h-3" /> {d.preferredDate}</span>
                        )}
                      </div>
                      {d.notes && <p className="text-xs text-[var(--text-muted)]">{d.notes}</p>}
                    </div>
                    <select
                      value={d.status}
                      onChange={(e) => updateDemoStatus(d.id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl orbitex-input text-xs font-semibold self-start"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="SCHEDULED">SCHEDULED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </div>
                </AdminAnimatedCard>
              ))
            )}
          </motion.div>
        )}

        {tab === "audits" && (
          <motion.div
            key="audits"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="grid md:grid-cols-2 gap-4"
          >
            {audits.length === 0 ? (
              <div className="md:col-span-2">
                <AdminEmptyState
                  icon={ClipboardCheck}
                  title="No Business Audits Completed Yet"
                  description="When prospects complete the 8-point Free Digital Readiness Audit, their scores and gaps display here."
                />
              </div>
            ) : (
              audits.map((a, idx) => (
                <AdminAnimatedCard key={a.id} delay={idx * 0.03} tone="indigo">
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-base">{a.businessName}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold orbitex-pill-accent">
                        Score: {a.score}/100
                      </span>
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {a.contactName} · {a.industry} · {a.phone}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {(a.recommendationsJson || []).length} improvement gaps identified
                    </div>
                  </div>
                </AdminAnimatedCard>
              ))
            )}
          </motion.div>
        )}

        {tab === "customers" && (
          <motion.div
            key="customers"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="space-y-3"
          >
            {customers.length === 0 ? (
              <AdminEmptyState
                icon={Trophy}
                title="No Won Customers Recorded Yet"
                description="Leads moved to the WON stage inside CRM Leads Pipeline automatically show here as active customers."
              />
            ) : (
              customers.map((c, idx) => (
                <AdminAnimatedCard key={c.id} delay={idx * 0.03} tone="emerald">
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-display font-bold text-base">{c.company || c.name}</div>
                      <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {c.name} · {c.service} · {c.phone || c.email}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                      WON
                    </span>
                  </div>
                </AdminAnimatedCard>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
