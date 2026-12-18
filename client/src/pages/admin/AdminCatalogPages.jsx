import { useEffect, useState } from "react";
import { Plus, Trash2, Edit3, X, Briefcase, Box, FolderKanban, CheckCircle2, Sparkles, MonitorPlay } from "lucide-react";
import api from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { AdminHeroHeader, AdminMetricStrip, AdminAnimatedCard } from "../../components/admin/AdminUiKit";

// ---------- Services Manager ----------
export function AdminServicesPage() {
  const { toast, confirm } = useToast();
  const [data, setData] = useState({ categories: [], services: [] });
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      const res = await api.get("/api/admin/services");
      setData(res.data.data || { categories: [], services: [] });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load services");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function save(e) {
    e.preventDefault();
    try {
      const normalizedSlug = editing.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
      const payload = {
        slug: normalizedSlug,
        categoryId: Number(editing.categoryId),
        titleEn: editing.titleEn,
        titleHi: editing.titleHi,
        summaryEn: editing.summaryEn,
        summaryHi: editing.summaryHi,
        descriptionEn: editing.descriptionEn,
        descriptionHi: editing.descriptionHi,
        icon: editing.icon || "Code2",
        startingPrice: editing.startingPrice || "",
        timelineText: editing.timelineText || "",
        isFeatured: Boolean(editing.isFeatured),
        isActive: Boolean(editing.isActive)
      };
      if (editing.id) {
        await api.patch(`/api/admin/services/${editing.id}`, payload);
        toast.success("Service updated");
      } else {
        await api.post("/api/admin/services", payload);
        toast.success("Service created");
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save service");
    }
  }

  async function remove(id) {
    const ok = await confirm({
      title: "Delete Service",
      message: "Remove this service from the public catalog?",
      confirmText: "Delete"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/services/${id}`);
      toast.success("Service deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete service");
    }
  }

  return (
    <div className="space-y-6">
      <AdminHeroHeader
        eyebrow="Digital Catalog"
        title="Services Catalog"
        subtitle="Manage bilingual engineering services, starting prices, timelines, and featured home visibility."
        icon={Briefcase}
        badge={`${data.services.length} Services · ${data.categories.length} Pillars`}
        actions={
          <button
            type="button"
            onClick={() =>
              setEditing({
                slug: "",
                categoryId: data.categories[0]?.id || 1,
                titleEn: "",
                titleHi: "",
                summaryEn: "",
                summaryHi: "",
                descriptionEn: "",
                descriptionHi: "",
                icon: "Globe",
                startingPrice: "",
                timelineText: "",
                isFeatured: true,
                isActive: true
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-xs font-semibold text-white shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" /> New Service
          </button>
        }
      />

      <AdminMetricStrip
        colsClass="grid-cols-2 sm:grid-cols-3"
        items={[
          { label: "Total Services", value: data.services.length, sub: `${data.categories.length} engineering pillars`, icon: Briefcase, tone: "blue" },
          { label: "Active Publicly", value: data.services.filter((s) => s.isActive).length, sub: "Visible on /services", icon: CheckCircle2, tone: "emerald" },
          { label: "Featured Picks", value: data.services.filter((s) => s.isFeatured).length, sub: "Highlighted capabilities", icon: Sparkles, tone: "orange" }
        ]}
      />

      <div className="grid md:grid-cols-2 gap-4">
        {data.services.map((srv, idx) => (
          <AdminAnimatedCard key={srv.id} delay={idx * 0.03} tone={srv.isActive ? "blue" : "rose"}>
            <div className="p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono orbitex-text-accent">{srv.category?.nameEn}</span>
                  <h2 className="font-display font-bold text-lg">{srv.titleEn}</h2>
                  <div className="text-xs text-[var(--text-muted)]">{srv.titleHi}</div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button type="button" onClick={() => setEditing(srv)} className="p-2 rounded-lg hover:bg-[var(--bg-subtle)] orbitex-text-accent">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => remove(srv.id)} className="p-2 rounded-lg hover:bg-rose-500/10 text-rose-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{srv.summaryEn}</p>
              <div className="flex items-center justify-between text-[11px] pt-2.5 border-t border-[var(--border-subtle)]">
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{srv.startingPrice || "Custom"}</span>
                <span className={`px-2 py-0.5 rounded-full font-semibold ${srv.isActive ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-rose-500/15 text-rose-600 dark:text-rose-400"}`}>
                  {srv.isActive ? "Active" : "Hidden"}
                </span>
              </div>
            </div>
          </AdminAnimatedCard>
        ))}
      </div>

      {editing && (
        <div
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl orbitex-card p-6 space-y-3 my-8 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg">{editing.id ? "Edit Service" : "Create Service"}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <input required placeholder="Slug (e.g., ecommerce-apps)" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <select value={editing.categoryId} onChange={(e) => setEditing({ ...editing, categoryId: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]">
                {data.categories.map((c) => <option key={c.id} value={c.id}>{c.nameEn}</option>)}
              </select>
              <input required placeholder="Title (English)" value={editing.titleEn} onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Title (Hindi)" value={editing.titleHi} onChange={(e) => setEditing({ ...editing, titleHi: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="Starting Price" value={editing.startingPrice || ""} onChange={(e) => setEditing({ ...editing, startingPrice: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="Timeline (e.g., 2–4 Weeks)" value={editing.timelineText || ""} onChange={(e) => setEditing({ ...editing, timelineText: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
            </div>
            <textarea required rows={2} placeholder="Summary (English)" value={editing.summaryEn} onChange={(e) => setEditing({ ...editing, summaryEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Summary (Hindi)" value={editing.summaryHi} onChange={(e) => setEditing({ ...editing, summaryHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={3} placeholder="Description (English)" value={editing.descriptionEn} onChange={(e) => setEditing({ ...editing, descriptionEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={3} placeholder="Description (Hindi)" value={editing.descriptionHi} onChange={(e) => setEditing({ ...editing, descriptionHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <div className="flex items-center gap-4 text-xs">
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={Boolean(editing.isActive)} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} /> Active
              </label>
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={Boolean(editing.isFeatured)} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} /> Featured on Home
              </label>
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-semibold btn-primary">Save Service</button>
          </form>
        </div>
      )}
    </div>
  );
}

// ---------- Products Manager ----------
export function AdminProductsPage() {
  const { toast, confirm } = useToast();
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      const res = await api.get("/api/admin/products");
      setProducts(res.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load products");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function save(e) {
    e.preventDefault();
    try {
      const normalizedSlug = editing.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
      const payload = {
        slug: normalizedSlug,
        nameEn: editing.nameEn,
        nameHi: editing.nameHi,
        taglineEn: editing.taglineEn,
        taglineHi: editing.taglineHi,
        descriptionEn: editing.descriptionEn,
        descriptionHi: editing.descriptionHi,
        category: editing.category,
        statusLabel: editing.statusLabel,
        pricingSummary: editing.pricingSummary || "",
        icon: editing.icon || "Box",
        isActive: Boolean(editing.isActive),
        isFeatured: Boolean(editing.isFeatured)
      };
      if (editing.id) {
        await api.patch(`/api/admin/products/${editing.id}`, payload);
        toast.success("Product updated");
      } else {
        await api.post("/api/admin/products", payload);
        toast.success("Product added");
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save product");
    }
  }

  async function remove(id) {
    const ok = await confirm({
      title: "Delete SaaS Product",
      message: "Remove this product from the public showcase?",
      confirmText: "Delete"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/products/${id}`);
      toast.success("Product deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete product");
    }
  }

  const totalProductDemos = products.reduce((sum, pr) => sum + (pr._count?.demoRequests || 0), 0);

  return (
    <div className="space-y-6">
      <AdminHeroHeader
        eyebrow="Flagship Suites"
        title="SaaS Products & Demo Suites"
        subtitle="Manage RestaurantOS, SalonOS, Garage Pro, CoachingOS, interactive product demos, and licensing pricing."
        icon={Box}
        badge={`${products.length} Active Platforms`}
        actions={
          <button
            type="button"
            onClick={() =>
              setEditing({
                slug: "",
                nameEn: "",
                nameHi: "",
                taglineEn: "",
                taglineHi: "",
                descriptionEn: "",
                descriptionHi: "",
                category: "Business SaaS",
                statusLabel: "Interactive Demo Ready",
                pricingSummary: "",
                icon: "Box",
                isActive: true,
                isFeatured: true
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-xs font-semibold text-white shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        }
      />

      <AdminMetricStrip
        colsClass="grid-cols-2 sm:grid-cols-3"
        items={[
          { label: "Flagship SaaS Suites", value: products.length, sub: "Ready-to-deploy systems", icon: Box, tone: "blue" },
          { label: "Total Demo Bookings", value: totalProductDemos, sub: "Tracked across suites", icon: MonitorPlay, tone: "orange" },
          { label: "Featured on Home", value: products.filter((p) => p.isFeatured).length, sub: "Active showcase picks", icon: Sparkles, tone: "emerald" }
        ]}
      />

      <div className="grid md:grid-cols-2 gap-4">
        {products.map((prod, idx) => (
          <AdminAnimatedCard key={prod.id} delay={idx * 0.04} tone="indigo">
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono orbitex-text-warm">{prod.category}</span>
                  <h2 className="font-display font-bold text-lg">{prod.nameEn}</h2>
                  <div className="text-xs text-[var(--text-muted)]">{prod.taglineEn}</div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button type="button" onClick={() => setEditing(prod)} className="p-2 rounded-lg orbitex-text-accent hover:bg-[var(--bg-subtle)]"><Edit3 className="w-4 h-4" /></button>
                  <button type="button" onClick={() => remove(prod.id)} className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="flex justify-between items-center text-[11px] pt-2.5 border-t border-[var(--border-subtle)]">
                <span className="px-2 py-0.5 rounded-full orbitex-pill-accent font-semibold">{prod._count?.demoRequests || 0} Demo Requests</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{prod.pricingSummary}</span>
              </div>
            </div>
          </AdminAnimatedCard>
        ))}
      </div>

      {editing && (
        <div
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl orbitex-card p-6 space-y-3 my-8 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg">{editing.id ? "Edit Product" : "Add Product"}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <input required placeholder="Slug" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Category" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Name (EN)" value={editing.nameEn} onChange={(e) => setEditing({ ...editing, nameEn: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Name (HI)" value={editing.nameHi} onChange={(e) => setEditing({ ...editing, nameHi: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Tagline (EN)" value={editing.taglineEn} onChange={(e) => setEditing({ ...editing, taglineEn: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Tagline (HI)" value={editing.taglineHi} onChange={(e) => setEditing({ ...editing, taglineHi: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="Status Label" value={editing.statusLabel} onChange={(e) => setEditing({ ...editing, statusLabel: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="Pricing Summary" value={editing.pricingSummary || ""} onChange={(e) => setEditing({ ...editing, pricingSummary: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
            </div>
            <textarea required rows={3} placeholder="Description (EN)" value={editing.descriptionEn} onChange={(e) => setEditing({ ...editing, descriptionEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={3} placeholder="Description (HI)" value={editing.descriptionHi} onChange={(e) => setEditing({ ...editing, descriptionHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <div className="flex items-center gap-4 text-xs">
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={Boolean(editing.isActive)} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} /> Active
              </label>
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={Boolean(editing.isFeatured)} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} /> Featured on Home
              </label>
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-semibold btn-primary">Save Product</button>
          </form>
        </div>
      )}
    </div>
  );
}

// ---------- Portfolio Manager ----------
export function AdminPortfolioPage() {
  const { toast, confirm } = useToast();
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      const res = await api.get("/api/admin/projects");
      setProjects(res.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load portfolio");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function save(e) {
    e.preventDefault();
    try {
      const techArray =
        typeof editing.techStackText === "string"
          ? editing.techStackText.split(",").map((s) => s.trim()).filter(Boolean)
          : editing.techStackJson || [];
      const normalizedSlug = editing.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
      const payload = {
        slug: normalizedSlug,
        titleEn: editing.titleEn,
        titleHi: editing.titleHi,
        category: editing.category,
        clientType: editing.clientType,
        summaryEn: editing.summaryEn,
        summaryHi: editing.summaryHi,
        challengeEn: editing.challengeEn,
        challengeHi: editing.challengeHi,
        solutionEn: editing.solutionEn,
        solutionHi: editing.solutionHi,
        techStackJson: techArray,
        liveDemoUrl: editing.liveDemoUrl || "",
        isPublished: Boolean(editing.isPublished),
        isFeatured: Boolean(editing.isFeatured)
      };
      if (editing.id) {
        await api.patch(`/api/admin/projects/${editing.id}`, payload);
        toast.success("Case study updated");
      } else {
        await api.post("/api/admin/projects", payload);
        toast.success("Case study added");
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save case study");
    }
  }

  async function remove(id) {
    const ok = await confirm({
      title: "Delete Case Study",
      message: "Remove this project from the public portfolio?",
      confirmText: "Delete"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/projects/${id}`);
      toast.success("Case study deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete case study");
    }
  }

  return (
    <div className="space-y-6">
      <AdminHeroHeader
        eyebrow="Engineering Showcase"
        title="Portfolio & Case Studies"
        subtitle="Publish verified architectural case studies, technology stacks, and interactive implementation blueprints."
        icon={FolderKanban}
        badge={`${projects.length} Published`}
        actions={
          <button
            type="button"
            onClick={() =>
              setEditing({
                slug: "",
                titleEn: "",
                titleHi: "",
                category: "Web + CRM",
                clientType: "SMB Implementation",
                summaryEn: "",
                summaryHi: "",
                challengeEn: "",
                challengeHi: "",
                solutionEn: "",
                solutionHi: "",
                techStackText: "React, Node.js, MySQL",
                liveDemoUrl: "",
                isPublished: true,
                isFeatured: true
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 hover:brightness-110 text-xs font-semibold text-white shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" /> Add Case Study
          </button>
        }
      />

      <AdminMetricStrip
        colsClass="grid-cols-2 sm:grid-cols-3"
        items={[
          { label: "Total Case Studies", value: projects.length, sub: "Architecture breakdowns", icon: FolderKanban, tone: "blue" },
          { label: "Published Live", value: projects.filter((p) => p.isPublished).length, sub: "Visible on /portfolio", icon: CheckCircle2, tone: "emerald" },
          { label: "Featured Picks", value: projects.filter((p) => p.isFeatured).length, sub: "Pinned on homepage", icon: Sparkles, tone: "orange" }
        ]}
      />

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p, idx) => (
          <AdminAnimatedCard key={p.id} delay={idx * 0.04} tone="blue">
            <div className="p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono orbitex-text-accent">{p.category}</span>
                  <h2 className="font-display font-bold text-lg">{p.titleEn}</h2>
                  <div className="text-xs text-[var(--text-muted)]">{p.clientType}</div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...p,
                        techStackText: (p.techStackJson || []).join(", ")
                      })
                    }
                    className="p-2 rounded-lg orbitex-text-accent hover:bg-[var(--bg-subtle)]"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => remove(p.id)} className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{p.summaryEn}</p>
            </div>
          </AdminAnimatedCard>
        ))}
      </div>

      {editing && (
        <div
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl orbitex-card p-6 space-y-3 my-8 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg">{editing.id ? "Edit Case Study" : "New Case Study"}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <input required placeholder="Slug" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Category" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Title (EN)" value={editing.titleEn} onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Title (HI)" value={editing.titleHi} onChange={(e) => setEditing({ ...editing, titleHi: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Client Type" value={editing.clientType} onChange={(e) => setEditing({ ...editing, clientType: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="Tech Stack (comma separated)" value={editing.techStackText || ""} onChange={(e) => setEditing({ ...editing, techStackText: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
            </div>
            <textarea required rows={2} placeholder="Summary (EN)" value={editing.summaryEn} onChange={(e) => setEditing({ ...editing, summaryEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Summary (HI)" value={editing.summaryHi} onChange={(e) => setEditing({ ...editing, summaryHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Challenge (EN)" value={editing.challengeEn} onChange={(e) => setEditing({ ...editing, challengeEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Challenge (HI)" value={editing.challengeHi} onChange={(e) => setEditing({ ...editing, challengeHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Solution (EN)" value={editing.solutionEn} onChange={(e) => setEditing({ ...editing, solutionEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Solution (HI)" value={editing.solutionHi} onChange={(e) => setEditing({ ...editing, solutionHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <div className="flex items-center gap-4 text-xs">
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={Boolean(editing.isPublished)} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} /> Published
              </label>
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={Boolean(editing.isFeatured)} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} /> Featured on Home
              </label>
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-semibold btn-primary">Save Project</button>
          </form>
        </div>
      )}
    </div>
  );
}
