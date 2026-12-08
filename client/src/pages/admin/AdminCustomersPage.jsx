import { useEffect, useState } from "react";
import api from "../../lib/api";
import { useToast } from "../../context/ToastContext";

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Inquiries, Demo Queue, Audits & Won Customers</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Manage inbound customer touchpoints across contact forms, SaaS demo requests, and audits.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "inquiries", label: `Contact Inquiries (${inquiries.length})` },
          { id: "demos", label: `Demo Requests (${demos.length})` },
          { id: "audits", label: `Business Audits (${audits.length})` },
          { id: "customers", label: `Won Customers (${customers.length})` }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold ${
              tab === t.id ? "btn-primary" : "orbitex-card text-[var(--text-secondary)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "inquiries" && (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <div className="p-8 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">No contact inquiries yet.</div>
          ) : (
            inquiries.map((inq) => (
              <div key={inq.id} className="p-5 rounded-2xl orbitex-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-base">{inq.name}</span>
                    <span className="text-xs text-[var(--text-muted)]">{inq.company}</span>
                  </div>
                  <div className="text-xs orbitex-text-accent">
                    {inq.service} · {inq.phone} {inq.email ? `· ${inq.email}` : ""}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{inq.message}</p>
                </div>
                <select
                  value={inq.status}
                  onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-semibold self-start"
                >
                  <option value="UNREAD">UNREAD</option>
                  <option value="READ">READ</option>
                  <option value="REPLIED">REPLIED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "demos" && (
        <div className="space-y-3">
          {demos.length === 0 ? (
            <div className="p-8 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">No demo requests yet.</div>
          ) : (
            demos.map((d) => (
              <div key={d.id} className="p-5 rounded-2xl orbitex-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-display font-bold text-base">
                    {d.name} — <span className="orbitex-text-accent">{d.product?.nameEn || "SaaS Suite"}</span>
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Business: {d.businessName} · Phone: {d.phone} {d.preferredDate ? `· Preferred: ${d.preferredDate}` : ""}
                  </div>
                  {d.notes && <p className="text-xs text-[var(--text-muted)]">{d.notes}</p>}
                </div>
                <select
                  value={d.status}
                  onChange={(e) => updateDemoStatus(d.id, e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-semibold self-start"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="SCHEDULED">SCHEDULED</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "audits" && (
        <div className="grid md:grid-cols-2 gap-4">
          {audits.length === 0 ? (
            <div className="col-span-2 p-8 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">No business audits completed yet.</div>
          ) : (
            audits.map((a) => (
              <div key={a.id} className="p-5 rounded-2xl orbitex-card space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold">{a.businessName}</span>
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
            ))
          )}
        </div>
      )}

      {tab === "customers" && (
        <div className="space-y-3">
          {customers.length === 0 ? (
            <div className="p-8 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">
              Leads marked as WON in the CRM pipeline appear here as active customers.
            </div>
          ) : (
            customers.map((c) => (
              <div key={c.id} className="p-5 rounded-2xl orbitex-card flex items-center justify-between">
                <div>
                  <div className="font-display font-bold">{c.company || c.name}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {c.name} · {c.service} · {c.phone || c.email}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400">
                  WON
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
