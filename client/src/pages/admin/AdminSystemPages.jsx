import { useEffect, useState } from "react";
import { Upload, Trash2, Copy, Check, Plus, Shield, KeyRound, Download } from "lucide-react";
import api, { resolveUploadUrl } from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../context/ToastContext";

// ---------- Media Library ----------
export function AdminMediaPage() {
  const { toast, confirm } = useToast();
  const [assets, setAssets] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  async function load() {
    try {
      const res = await api.get("/api/admin/media");
      setAssets(res.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load media library");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      await api.post("/api/admin/media", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      toast.success("Image uploaded to library");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function remove(id) {
    const ok = await confirm({
      title: "Delete Media Asset",
      message: "Delete this uploaded file from server storage?",
      confirmText: "Delete"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/media/${id}`);
      toast.success("Media asset deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete asset");
    }
  }

  function copyUrl(asset) {
    navigator.clipboard?.writeText(asset.url);
    setCopiedId(asset.id);
    toast.info("Copied asset URL");
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Media Library</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Upload safe raster images (JPEG, PNG, WebP up to 5MB) for portfolio & blog posts.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold btn-primary cursor-pointer shrink-0">
          <Upload className="w-4 h-4" />
          <span>{uploading ? "Uploading..." : "Upload Image"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {assets.length === 0 ? (
        <div className="p-10 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">
          No uploaded media assets yet. Upload JPEG, PNG, or WebP assets above.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {assets.map((a) => (
            <div key={a.id} className="p-3 rounded-2xl orbitex-card space-y-2">
              <div className="h-32 rounded-xl overflow-hidden bg-[var(--bg-page)] flex items-center justify-center">
                <img src={resolveUploadUrl(a.url)} alt={a.altText || a.originalName} className="w-full h-full object-cover" />
              </div>
              <div className="text-xs truncate font-medium">{a.originalName}</div>
              <div className="flex items-center justify-between">
                <button type="button" onClick={() => copyUrl(a)} className="text-[11px] orbitex-text-accent inline-flex items-center gap-1">
                  {copiedId === a.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedId === a.id ? "Copied" : "Copy URL"}
                </button>
                <button type="button" onClick={() => remove(a.id)} className="text-rose-400" aria-label="Delete asset">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Users & RBAC Manager ----------
export function AdminUsersPage() {
  const { toast } = useToast();
  const [data, setData] = useState({ users: [], roles: [] });
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", roleId: "" });

  async function load() {
    try {
      const res = await api.get("/api/admin/users");
      setData(res.data.data || { users: [], roles: [] });
      if (!form.roleId && res.data.data?.roles?.[0]) {
        setForm((p) => ({ ...p, roleId: String(res.data.data.roles[0].id) }));
      }
    } catch (err) {
      setError(err.response?.data?.message || "Only Super Admins can view and manage user accounts.");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function createUser(e) {
    e.preventDefault();
    try {
      await api.post("/api/admin/users", { ...form, roleId: Number(form.roleId) });
      toast.success("Staff account created");
      setForm({ name: "", email: "", password: "", roleId: String(data.roles[0]?.id || "") });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create user");
    }
  }

  async function toggleStatus(u) {
    try {
      const next = u.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
      await api.patch(`/api/admin/users/${u.id}`, { status: next });
      toast.success(`Account set to ${next}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update account");
    }
  }

  if (error) {
    return (
      <div className="p-6 rounded-2xl orbitex-card text-sm text-amber-400">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold">Admin Users & RBAC Roles</h1>
        <p className="text-xs text-[var(--text-secondary)]">Role-based permissions across Super Admin, Admin, Sales Manager, and Content Manager.</p>
      </div>

      <form onSubmit={createUser} className="p-5 rounded-2xl orbitex-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-xs" />
        <input required type="email" placeholder="Work Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-xs" />
        <input required type="password" minLength={8} placeholder="Password (min 8)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-xs" />
        <select value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })} className="px-3 py-2 rounded-xl orbitex-input text-xs">
          {data.roles.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
        <button type="submit" className="py-2 rounded-xl text-xs font-semibold btn-primary inline-flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Staff
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {data.users.map((u) => (
          <div key={u.id} className="p-4 rounded-2xl orbitex-card flex items-center justify-between gap-3">
            <div>
              <div className="font-display font-bold text-sm">{u.name}</div>
              <div className="text-xs text-[var(--text-muted)]">{u.email}</div>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold orbitex-pill-accent">
                {u.role?.label}
              </span>
            </div>
            <button
              type="button"
              onClick={() => toggleStatus(u)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                u.status === "ACTIVE" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
              }`}
            >
              {u.status}
            </button>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.roles.map((r) => (
          <div key={r.id} className="p-4 rounded-2xl orbitex-card space-y-2 text-xs">
            <div className="flex items-center gap-1.5 font-display font-bold text-sm">
              <Shield className="w-4 h-4 orbitex-text-accent" />
              <span>{r.label}</span>
            </div>
            <p className="text-[var(--text-muted)]">{r.description}</p>
            <div className="flex flex-wrap gap-1 pt-1">
              {r.permissions.map((rp) => (
                <span key={rp.permissionId} className="px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] font-mono text-[10px]">
                  {rp.permission.key}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Analytics & Newsletter ----------
export function AdminAnalyticsPage() {
  const { toast, confirm } = useToast();
  const [overview, setOverview] = useState(null);
  const [subscribers, setSubscribers] = useState([]);
  const [error, setError] = useState("");

  async function loadAll() {
    try {
      const [ovRes, subRes] = await Promise.all([
        api.get("/api/admin/analytics/overview").catch((err) => {
          if (err.response?.status === 403) return { data: { data: null } };
          throw err;
        }),
        api.get("/api/admin/newsletter").catch(() => ({ data: { data: [] } }))
      ]);
      setOverview(ovRes.data.data);
      setSubscribers(subRes.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load analytics");
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function exportSubscribersCsv() {
    if (subscribers.length === 0) {
      toast.info("No subscribers to export");
      return;
    }
    const headers = ["ID", "Email", "Name", "Locale", "Active", "SubscribedAt"];
    const rows = subscribers.map((s) => [
      s.id,
      `"${(s.email || "").replace(/"/g, '""')}"`,
      `"${(s.name || "").replace(/"/g, '""')}"`,
      s.locale,
      s.isActive,
      s.createdAt
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orbitex-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${subscribers.length} subscribers`);
  }

  async function removeSubscriber(id) {
    const ok = await confirm({
      title: "Remove Subscriber",
      message: "Remove this email from the newsletter list?",
      confirmText: "Remove"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/newsletter/${id}`);
      toast.success("Subscriber removed");
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove subscriber");
    }
  }

  if (error) {
    return <div className="p-6 rounded-2xl orbitex-card text-sm text-amber-400">{error}</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Growth, Conversion & Audience</h1>
          <p className="text-xs text-[var(--text-secondary)]">Stage distribution telemetry and newsletter subscriber directory.</p>
        </div>
        <button
          type="button"
          onClick={exportSubscribersCsv}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-secondary self-start"
        >
          <Download className="w-4 h-4 orbitex-text-accent" />
          <span>Export Subscribers CSV</span>
        </button>
      </div>

      {overview && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl orbitex-card">
            <div className="text-xs text-[var(--text-muted)]">Open Pipeline</div>
            <div className="font-display text-2xl font-bold orbitex-text-accent mt-1">
              ₹{(overview.counts.openPipelineValue || 0).toLocaleString("en-IN")}
            </div>
          </div>
          <div className="p-4 rounded-2xl orbitex-card">
            <div className="text-xs text-[var(--text-muted)]">Won Value</div>
            <div className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">
              ₹{(overview.counts.wonPipelineValue || 0).toLocaleString("en-IN")}
            </div>
          </div>
          <div className="p-4 rounded-2xl orbitex-card">
            <div className="text-xs text-[var(--text-muted)]">Conversion Rate</div>
            <div className="font-display text-2xl font-bold orbitex-text-warm mt-1">
              {overview.counts.conversionRate || 0}%
            </div>
          </div>
          <div className="p-4 rounded-2xl orbitex-card">
            <div className="text-xs text-[var(--text-muted)]">Newsletter Audience</div>
            <div className="font-display text-2xl font-bold mt-1">{subscribers.length}</div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <h2 className="font-display font-bold text-lg">Lead Funnel Breakdown</h2>
          {!overview || overview.leadsByStatus.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No funnel records yet.</p>
          ) : (
            <div className="space-y-3">
              {overview.leadsByStatus.map((row) => {
                const pct = Math.round((row.count / Math.max(1, overview.counts.totalLeads)) * 100);
                return (
                  <div key={row.status} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="font-semibold">{row.status}</span>
                      <span className="font-mono font-bold orbitex-text-accent">
                        {row.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min(100, pct)}%`,
                          background: "var(--btn-grad)"
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl orbitex-card space-y-4">
          <h2 className="font-display font-bold text-lg">Newsletter Subscribers ({subscribers.length})</h2>
          {subscribers.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No newsletter subscribers yet.</p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {subscribers.map((s) => (
                <div key={s.id} className="p-2.5 rounded-xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0 truncate">
                    <span className="font-medium">{s.email}</span>
                    <span className="ml-2 font-mono uppercase text-[10px] orbitex-text-accent">{s.locale}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSubscriber(s.id)}
                    className="p-1 text-rose-400 hover:bg-rose-500/10 rounded"
                    aria-label="Remove subscriber"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Settings, Password & Audit Logs ----------
export function AdminSettingsPage() {
  const { refreshBootstrap } = useApp();
  const { toast } = useToast();
  const [settings, setSettings] = useState([]);
  const [logs, setLogs] = useState([]);
  const [logSearch, setLogSearch] = useState("");
  const [pwd, setPwd] = useState({ currentPassword: "", newPassword: "" });

  useEffect(() => {
    api.get("/api/admin/cms/settings").then((res) => setSettings(res.data.data || [])).catch(() => {});
    api.get("/api/admin/audit-logs").then((res) => setLogs(res.data.data || [])).catch(() => {});
  }, []);

  async function saveSettings(e) {
    e.preventDefault();
    try {
      await api.put("/api/admin/cms/settings", {
        settings: settings.map((s) => ({ key: s.key, value: s.value, group: s.group }))
      });
      await refreshBootstrap();
      toast.success("Site settings saved & refreshed");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save settings");
    }
  }

  async function changePassword(e) {
    e.preventDefault();
    try {
      const { data } = await api.post("/api/auth/change-password", pwd);
      toast.success(data.message);
      setPwd({ currentPassword: "", newPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Password change failed");
    }
  }

  const grouped = settings.reduce((acc, s, idx) => {
    const grp = s.group || "general";
    if (!acc[grp]) acc[grp] = [];
    acc[grp].push({ ...s, idx });
    return acc;
  }, {});

  const filteredLogs = logSearch.trim()
    ? logs.filter(
        (l) =>
          l.action.toLowerCase().includes(logSearch.toLowerCase()) ||
          l.entity.toLowerCase().includes(logSearch.toLowerCase()) ||
          (l.user?.name || "").toLowerCase().includes(logSearch.toLowerCase())
      )
    : logs;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold">Site Settings, Security & Audit Trail</h1>
        <p className="text-xs text-[var(--text-secondary)]">Grouped platform settings, personal credential controls, and immutable admin action logs.</p>
      </div>

      <form onSubmit={saveSettings} className="space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          {Object.entries(grouped).map(([groupName, rows]) => (
            <div key={groupName} className="p-5 rounded-2xl orbitex-card space-y-3.5">
              <div className="text-xs font-mono uppercase tracking-widest orbitex-text-accent border-b border-[var(--border-subtle)] pb-2">
                {groupName} configuration
              </div>
              {rows.map((item) => (
                <div key={item.key} className="text-xs">
                  <label className="block font-mono text-[11px] text-[var(--text-muted)] mb-1">
                    {item.key}
                  </label>
                  <input
                    value={item.value}
                    onChange={(e) => {
                      const next = [...settings];
                      next[item.idx] = { ...next[item.idx], value: e.target.value };
                      setSettings(next);
                    }}
                    className="w-full px-3 py-2 rounded-xl orbitex-input"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
        {settings.length > 0 && (
          <button type="submit" className="px-6 py-2.5 rounded-xl text-xs font-semibold btn-primary">
            Save All Configuration Changes
          </button>
        )}
      </form>

      <form onSubmit={changePassword} className="p-6 rounded-2xl orbitex-card space-y-4 max-w-xl">
        <div className="flex items-center gap-2 font-display font-bold text-base">
          <KeyRound className="w-4 h-4 orbitex-text-accent" />
          <span>Update Your Account Password</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <input
            required
            type="password"
            placeholder="Current password"
            value={pwd.currentPassword}
            onChange={(e) => setPwd({ ...pwd, currentPassword: e.target.value })}
            className="px-3 py-2.5 rounded-xl orbitex-input"
          />
          <input
            required
            type="password"
            minLength={8}
            placeholder="New password (min 8 chars)"
            value={pwd.newPassword}
            onChange={(e) => setPwd({ ...pwd, newPassword: e.target.value })}
            className="px-3 py-2.5 rounded-xl orbitex-input"
          />
        </div>
        <button type="submit" className="px-5 py-2 rounded-xl text-xs font-semibold btn-secondary">
          Change Password
        </button>
      </form>

      <div className="p-6 rounded-2xl orbitex-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display font-bold text-lg">Security & Admin Audit Logs ({filteredLogs.length})</h2>
          <input
            value={logSearch}
            onChange={(e) => setLogSearch(e.target.value)}
            placeholder="Filter by action, entity, or staff..."
            className="px-3 py-1.5 rounded-xl orbitex-input text-xs sm:w-64"
          />
        </div>
        <div className="space-y-2 max-h-80 overflow-y-auto text-xs">
          {filteredLogs.length === 0 ? (
            <p className="text-[var(--text-muted)] py-4 text-center">No matching audit entries.</p>
          ) : (
            filteredLogs.map((l) => (
              <div key={l.id} className="p-3 rounded-xl bg-[var(--bg-page)]/60 flex flex-wrap justify-between gap-2">
                <div>
                  <span className="font-mono font-semibold orbitex-text-accent">{l.action}</span> · {l.entity}
                  {l.entityId ? ` #${l.entityId}` : ""}
                </div>
                <div className="text-[var(--text-muted)]">
                  {l.user?.name || "System"} · {new Date(l.createdAt).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
