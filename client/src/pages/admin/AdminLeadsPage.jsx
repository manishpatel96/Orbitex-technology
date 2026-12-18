import { useEffect, useState, useCallback } from "react";
import { Plus, Search, X, CheckCircle2, Clock, Trash2, Download, LayoutGrid, Table2, Users, IndianRupee, Trophy, Sparkles } from "lucide-react";
import api from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { AdminHeroHeader, AdminMetricStrip } from "../../components/admin/AdminUiKit";

const STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST"];

const STAGE_STYLE = {
  NEW: "border-t-blue-600 text-blue-700 dark:text-sky-400",
  CONTACTED: "border-t-sky-500 text-sky-700 dark:text-sky-400",
  QUALIFIED: "border-t-indigo-600 text-indigo-700 dark:text-indigo-400",
  PROPOSAL: "border-t-orange-500 text-orange-700 dark:text-orange-400",
  WON: "border-t-emerald-600 text-emerald-700 dark:text-emerald-400",
  LOST: "border-t-rose-500 text-rose-600 dark:text-rose-400"
};

export function AdminLeadsPage() {
  const { toast, confirm } = useToast();
  const [leads, setLeads] = useState([]);
  const [assignees, setAssignees] = useState([]);
  const [viewMode, setViewMode] = useState("table");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);

  const [newLead, setNewLead] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    service: "",
    budgetRange: "",
    estimatedValue: "",
    priority: "MEDIUM",
    message: ""
  });

  const [activityForm, setActivityForm] = useState({ type: "NOTE", content: "" });
  const [followUpForm, setFollowUpForm] = useState({ title: "", dueDate: "" });

  const fetchLeads = useCallback(async () => {
    try {
      const effectiveStatus = viewMode === "board" ? "ALL" : statusFilter;
      const { data } = await api.get("/api/admin/leads", {
        params: { status: effectiveStatus, ...(search ? { q: search } : {}) }
      });
      setLeads(data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load leads");
    }
  }, [statusFilter, search, viewMode]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    api.get("/api/admin/users/assignees").then((res) => setAssignees(res.data.data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") {
        setShowNewModal(false);
        setSelectedLead(null);
      }
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  async function openLeadDetail(id) {
    try {
      const { data } = await api.get(`/api/admin/leads/${id}`);
      setSelectedLead(data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load lead details");
    }
  }

  async function updateLeadField(id, patch) {
    try {
      await api.patch(`/api/admin/leads/${id}`, patch);
      toast.success("Lead updated");
      await fetchLeads();
      if (selectedLead?.id === id) {
        await openLeadDetail(id);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update lead");
    }
  }

  async function createLead(e) {
    e.preventDefault();
    try {
      await api.post("/api/admin/leads", {
        ...newLead,
        estimatedValue: newLead.estimatedValue ? Number(newLead.estimatedValue) : null
      });
      toast.success("Lead created in CRM pipeline");
      setShowNewModal(false);
      setNewLead({ name: "", phone: "", email: "", company: "", service: "", budgetRange: "", estimatedValue: "", priority: "MEDIUM", message: "" });
      fetchLeads();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create lead");
    }
  }

  async function addActivity(e) {
    e.preventDefault();
    if (!selectedLead) return;
    try {
      await api.post(`/api/admin/leads/${selectedLead.id}/activities`, activityForm);
      toast.success("Activity logged");
      setActivityForm({ type: "NOTE", content: "" });
      openLeadDetail(selectedLead.id);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add activity");
    }
  }

  async function addFollowUp(e) {
    e.preventDefault();
    if (!selectedLead) return;
    try {
      await api.post(`/api/admin/leads/${selectedLead.id}/follow-ups`, followUpForm);
      toast.success("Follow-up scheduled");
      setFollowUpForm({ title: "", dueDate: "" });
      openLeadDetail(selectedLead.id);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not schedule follow-up");
    }
  }

  async function toggleFollowUp(fu) {
    try {
      await api.patch(`/api/admin/follow-ups/${fu.id}`, { isCompleted: !fu.isCompleted });
      toast.success(fu.isCompleted ? "Follow-up reopened" : "Follow-up marked complete");
      openLeadDetail(selectedLead.id);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update follow-up");
    }
  }

  async function deleteLead(id) {
    const ok = await confirm({
      title: "Delete CRM Lead",
      message: "This will permanently remove the lead along with its activity history and follow-ups.",
      confirmText: "Delete Lead"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/leads/${id}`);
      toast.success("Lead deleted");
      setSelectedLead(null);
      fetchLeads();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete lead");
    }
  }

  function exportCsv() {
    if (leads.length === 0) {
      toast.info("No leads to export");
      return;
    }
    const headers = ["ID", "Name", "Company", "Phone", "Email", "Service", "Source", "Status", "Priority", "EstimatedValue", "CreatedAt"];
    const rows = leads.map((l) => [
      l.id,
      `"${(l.name || "").replace(/"/g, '""')}"`,
      `"${(l.company || "").replace(/"/g, '""')}"`,
      `"${(l.phone || "").replace(/"/g, '""')}"`,
      `"${(l.email || "").replace(/"/g, '""')}"`,
      `"${(l.service || "").replace(/"/g, '""')}"`,
      l.source,
      l.status,
      l.priority,
      l.estimatedValue ?? "",
      l.createdAt
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orbitex-crm-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${leads.length} leads to CSV`);
  }

  const openLeadSum = leads
    .filter((l) => l.status !== "WON" && l.status !== "LOST")
    .reduce((acc, l) => acc + (Number(l.estimatedValue) || 0), 0);
  const wonCount = leads.filter((l) => l.status === "WON").length;
  const highPriorityCount = leads.filter((l) => l.priority === "HIGH").length;

  return (
    <div className="space-y-6">
      <AdminHeroHeader
        eyebrow="Revenue & CRM"
        title="CRM Leads Pipeline"
        subtitle="Track inquiries, software demos, readiness audits, estimated deal values, and scheduled follow-ups."
        icon={Users}
        badge={`${leads.length} Active Records`}
        actions={
          <>
            <div className="inline-flex rounded-xl p-1 bg-white/10 border border-white/15">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === "table" ? "bg-blue-600 text-white shadow-sm" : "text-sky-100 hover:text-white"
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("board")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === "board" ? "bg-blue-600 text-white shadow-sm" : "text-sky-100 hover:text-white"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Board</span>
              </button>
            </div>

            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white backdrop-blur-sm transition-colors"
            >
              <Download className="w-4 h-4 text-sky-300" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNewModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-xs font-semibold text-white shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Lead</span>
            </button>
          </>
        }
      />

      <AdminMetricStrip
        items={[
          { label: "Loaded Leads", value: leads.length, sub: `Filter: ${statusFilter}`, icon: Users, tone: "blue" },
          { label: "Open Pipeline Value", value: `₹${openLeadSum.toLocaleString("en-IN")}`, sub: "Active deal estimates", icon: IndianRupee, tone: "indigo" },
          { label: "Closed Won", value: wonCount, sub: "Converted customers", icon: Trophy, tone: "emerald" },
          { label: "High Priority", value: highPriorityCount, sub: "Needs fast follow-up", icon: Sparkles, tone: "orange" }
        ]}
      />

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-3 justify-between">
        {viewMode === "table" ? (
          <div className="flex flex-wrap gap-1.5">
            {["ALL", ...STATUSES].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  statusFilter === st ? "btn-primary" : "orbitex-card text-[var(--text-secondary)]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        ) : (
          <div className="text-xs text-[var(--text-muted)] self-center">
            Showing all {leads.length} pipeline opportunities organized by stage
          </div>
        )}

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, company..."
            className="w-full pl-9 pr-3 py-2 rounded-xl orbitex-card text-xs focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Pipeline Kanban Board Mode */}
      {viewMode === "board" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 items-start">
          {STATUSES.map((stage) => {
            const stageLeads = leads.filter((l) => l.status === stage);
            const stageSum = stageLeads.reduce((acc, l) => acc + (l.estimatedValue || 0), 0);
            return (
              <div
                key={stage}
                className={`rounded-2xl orbitex-card border-t-2 p-3 space-y-3 min-h-[260px] ${STAGE_STYLE[stage]}`}
              >
                <div className="flex items-center justify-between text-xs pb-2 border-b border-[var(--border-subtle)]">
                  <div>
                    <span className="font-display font-bold text-[var(--text-primary)]">{stage}</span>
                    {stageSum > 0 && (
                      <div className="text-[10px] font-mono text-emerald-400">
                        ₹{stageSum.toLocaleString("en-IN")}
                      </div>
                    )}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] font-mono text-[10px]">
                    {stageLeads.length}
                  </span>
                </div>

                {stageLeads.length === 0 ? (
                  <div className="py-8 text-center text-[11px] text-[var(--text-muted)]">
                    No deals in {stage}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {stageLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className="p-3 rounded-xl bg-[var(--bg-page)]/70 border border-[var(--border-subtle)] hover:border-cyan-500/40 space-y-2 text-xs transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => openLeadDetail(lead.id)}
                          className="w-full text-left space-y-1"
                        >
                          <div className="font-semibold text-[var(--text-primary)] truncate">{lead.name}</div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {lead.company || lead.service || lead.source}
                          </div>
                        </button>
                        <div className="flex items-center justify-between gap-1 pt-1 border-t border-[var(--border-subtle)]">
                          <span className="font-mono text-[10px] text-emerald-400">
                            {lead.estimatedValue ? `₹${lead.estimatedValue.toLocaleString("en-IN")}` : lead.priority}
                          </span>
                          <select
                            aria-label={`Move ${lead.name} stage`}
                            value={lead.status}
                            onChange={(e) => updateLeadField(lead.id, { status: e.target.value })}
                            className="px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[10px]"
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View Mode */
        <div className="rounded-2xl orbitex-card overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] uppercase">
              <tr>
                <th className="px-4 py-3">Prospect</th>
                <th className="px-4 py-3">Service / Source</th>
                <th className="px-4 py-3">Deal Value</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Assigned</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[var(--text-muted)]">
                    No leads matching the current filter.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[var(--bg-subtle)]">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-sm">{lead.name}</div>
                      <div className="text-[var(--text-muted)]">
                        {lead.company ? `${lead.company} · ` : ""}
                        {lead.phone || lead.email}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium">{lead.service || "—"}</div>
                      <div className="font-mono text-[10px] orbitex-text-accent">{lead.source}</div>
                    </td>
                    <td className="px-4 py-3 font-mono text-emerald-700 dark:text-emerald-400">
                      {lead.estimatedValue ? `₹${lead.estimatedValue.toLocaleString("en-IN")}` : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => updateLeadField(lead.id, { status: e.target.value })}
                        className="px-2 py-1 rounded-lg orbitex-input text-xs font-semibold"
                      >
                        {STATUSES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          lead.priority === "HIGH"
                            ? "bg-rose-500/20 text-rose-400"
                            : lead.priority === "MEDIUM"
                              ? "bg-amber-500/20 text-amber-400"
                              : "bg-slate-500/20 text-slate-400"
                        }`}
                      >
                        {lead.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      {lead.assignedTo?.name || "Unassigned"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openLeadDetail(lead.id)}
                        className="px-3 py-1.5 rounded-lg orbitex-pill-accent font-semibold hover:opacity-85"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Lead Modal */}
      {showNewModal && (
        <div
          onClick={() => setShowNewModal(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <form
            onSubmit={createLead}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl orbitex-card p-6 space-y-4 shadow-2xl"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg">Add Manual Lead</h3>
              <button type="button" onClick={() => setShowNewModal(false)} className="p-1 rounded-lg hover:bg-[var(--bg-subtle)]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="Name *" value={newLead.name} onChange={(e) => setNewLead({ ...newLead, name: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-sm" />
              <input placeholder="Phone" value={newLead.phone} onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-sm" />
              <input type="email" placeholder="Email" value={newLead.email} onChange={(e) => setNewLead({ ...newLead, email: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-sm" />
              <input placeholder="Company" value={newLead.company} onChange={(e) => setNewLead({ ...newLead, company: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-sm" />
              <input placeholder="Service / Product" value={newLead.service} onChange={(e) => setNewLead({ ...newLead, service: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-sm" />
              <input type="number" min={0} placeholder="Est. Value (₹)" value={newLead.estimatedValue} onChange={(e) => setNewLead({ ...newLead, estimatedValue: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-sm" />
              <select value={newLead.priority} onChange={(e) => setNewLead({ ...newLead, priority: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-sm sm:col-span-2">
                <option value="LOW">LOW Priority</option>
                <option value="MEDIUM">MEDIUM Priority</option>
                <option value="HIGH">HIGH Priority</option>
              </select>
            </div>
            <textarea rows={3} placeholder="Notes / requirements" value={newLead.message} onChange={(e) => setNewLead({ ...newLead, message: e.target.value })} className="w-full px-3 py-2 rounded-xl orbitex-input text-sm" />
            <button type="submit" className="w-full py-2.5 rounded-xl text-sm font-semibold btn-primary">
              Create Lead
            </button>
          </form>
        </div>
      )}

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <div
          onClick={() => setSelectedLead(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[var(--bg-elevated)] border-l border-[var(--border-subtle)] h-full overflow-y-auto p-6 space-y-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-[11px] font-mono orbitex-text-accent">{selectedLead.source}</span>
                <h2 className="font-display font-bold text-xl">{selectedLead.name}</h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  {selectedLead.company} · {selectedLead.phone} · {selectedLead.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => deleteLead(selectedLead.id)} className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10" title="Delete lead">
                  <Trash2 className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => setSelectedLead(null)} className="p-2 rounded-lg hover:bg-[var(--bg-subtle)]" aria-label="Close drawer">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Stage</label>
                <select
                  value={selectedLead.status}
                  onChange={(e) => updateLeadField(selectedLead.id, { status: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-lg orbitex-input"
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Priority</label>
                <select
                  value={selectedLead.priority}
                  onChange={(e) => updateLeadField(selectedLead.id, { priority: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-lg orbitex-input"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                </select>
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Value (₹)</label>
                <input
                  key={`val-${selectedLead.id}-${selectedLead.estimatedValue ?? "empty"}`}
                  type="number"
                  min={0}
                  defaultValue={selectedLead.estimatedValue ?? ""}
                  onBlur={(e) => {
                    const val = e.target.value ? Number(e.target.value) : null;
                    if (val !== (selectedLead.estimatedValue ?? null)) {
                      updateLeadField(selectedLead.id, { estimatedValue: val });
                    }
                  }}
                  className="w-full px-2.5 py-2 rounded-lg orbitex-input"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Assignee</label>
                <select
                  value={selectedLead.assignedToId || ""}
                  onChange={(e) => updateLeadField(selectedLead.id, { assignedToId: e.target.value ? Number(e.target.value) : null })}
                  className="w-full px-2.5 py-2 rounded-lg orbitex-input"
                >
                  <option value="">Unassigned</option>
                  {assignees.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </div>
            </div>

            {selectedLead.message && (
              <div className="p-4 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] text-xs space-y-1">
                <div className="font-semibold orbitex-text-accent">{selectedLead.service} ({selectedLead.budgetRange || "TBD"})</div>
                <p className="text-[var(--text-secondary)]">{selectedLead.message}</p>
              </div>
            )}

            {/* Follow-up Scheduler */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm">Follow-Up Tasks</h3>
              <form onSubmit={addFollowUp} className="flex gap-2">
                <input required placeholder="Next action (e.g., Send proposal)" value={followUpForm.title} onChange={(e) => setFollowUpForm({ ...followUpForm, title: e.target.value })} className="flex-1 px-3 py-2 rounded-xl orbitex-input text-xs" />
                <input required type="date" value={followUpForm.dueDate} onChange={(e) => setFollowUpForm({ ...followUpForm, dueDate: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-xs" />
                <button type="submit" className="px-3 py-2 rounded-xl text-xs font-semibold btn-primary">Add</button>
              </form>
              <div className="space-y-2">
                {(selectedLead.followUps || []).map((fu) => (
                  <button
                    key={fu.id}
                    type="button"
                    onClick={() => toggleFollowUp(fu)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] flex items-center justify-between text-xs text-left"
                  >
                    <span className={fu.isCompleted ? "line-through text-[var(--text-muted)]" : ""}>
                      {fu.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] orbitex-text-accent">
                      {fu.isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Clock className="w-3.5 h-3.5" />}
                      {new Date(fu.dueDate).toLocaleDateString()}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Activities Log */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm">Activity Timeline</h3>
              <form onSubmit={addActivity} className="flex gap-2">
                <select value={activityForm.type} onChange={(e) => setActivityForm({ ...activityForm, type: e.target.value })} className="px-2.5 py-2 rounded-xl orbitex-input text-xs">
                  <option value="NOTE">NOTE</option>
                  <option value="CALL">CALL</option>
                  <option value="EMAIL">EMAIL</option>
                  <option value="MEETING">MEETING</option>
                </select>
                <input required placeholder="Log call summary or note..." value={activityForm.content} onChange={(e) => setActivityForm({ ...activityForm, content: e.target.value })} className="flex-1 px-3 py-2 rounded-xl orbitex-input text-xs" />
                <button type="submit" className="px-3 py-2 rounded-xl text-xs font-semibold btn-primary">Log</button>
              </form>
              <div className="space-y-2">
                {(selectedLead.activities || []).map((act) => (
                  <div key={act.id} className="p-3 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] text-xs space-y-1">
                    <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                      <span className="font-mono orbitex-text-accent">{act.type}</span>
                      <span>{act.user?.name || "System"} · {new Date(act.createdAt).toLocaleString()}</span>
                    </div>
                    <p>{act.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
