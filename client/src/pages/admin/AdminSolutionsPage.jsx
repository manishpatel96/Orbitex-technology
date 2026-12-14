import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Edit3,
  Trash2,
  X,
  Search,
  Star,
  Sparkles,
  Upload,
  ExternalLink,
  Layers,
  Box,
  Users,
  MonitorPlay,
  Check,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import api, { resolveUploadUrl } from "../../lib/api";
import { useToast } from "../../context/ToastContext";

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function emptySolutionForm(categories) {
  return {
    id: null,
    nameEn: "",
    nameHi: "",
    slug: "",
    categoryId: categories[0]?.id || "",
    taglineEn: "",
    taglineHi: "",
    summaryEn: "",
    summaryHi: "",
    overviewEn: "",
    overviewHi: "",
    heroImage: "/images/product-restaurantos.jpg",
    galleryUrlsText: "",
    featuresText: "Smart Dashboard & Role Access\nAutomated GST Billing & Reports\nWhatsApp & Email Notifications\nReal-time Analytics & Exports",
    modulesJsonText: JSON.stringify(
      [
        { titleEn: "Core Operations", titleHi: "मुख्य संचालन", descEn: "Central workflow console for staff and managers.", descHi: "दैनिक कार्य और संचालन नियंत्रण।" },
        { titleEn: "Billing & CRM", titleHi: "बिलिंग व CRM", descEn: "GST receipts, reminders, and customer logs.", descHi: "GST बिलिंग और ग्राहक फॉलो-अप।" }
      ],
      null,
      2
    ),
    benefitsText: "Eliminate manual spreadsheet errors\nSave 10+ hours every week on reporting\nAccept digital payments & send instant receipts",
    plansJsonText: JSON.stringify(
      [
        {
          code: "starter",
          nameEn: "Starter Launch",
          nameHi: "स्टार्टर लॉन्च",
          setupFee: "₹14,999 Setup",
          monthlyFee: "₹1,499 / month",
          maintenance: "Cloud Hosting + Standard Support",
          highlight: false,
          pointsEn: ["Single branch rollout", "Bilingual EN/HI interface", "WhatsApp & email alerts"],
          pointsHi: ["सिंगल ब्रांच सेटअप", "द्विभाषी इंटरफ़ेस", "WhatsApp अलर्ट"]
        },
        {
          code: "growth",
          nameEn: "Growth Business Pro",
          nameHi: "ग्रोथ बिज़नेस प्रो",
          setupFee: "₹29,999 Setup",
          monthlyFee: "₹2,999 / month",
          maintenance: "Priority SLA + Daily Backups + Updates",
          highlight: true,
          pointsEn: ["Multi-role RBAC permissions", "Custom domain + GST invoicing", "Dedicated onboarding support"],
          pointsHi: ["मल्टी-स्टाफ RBAC नियंत्रण", "कस्टम ब्रांडिंग + GST बिलिंग", "समर्पित सपोर्ट"]
        }
      ],
      null,
      2
    ),
    relatedProductSlug: "",
    priorityRank: "",
    isFeatured: false,
    isActive: true,
    sortOrder: 501
  };
}

function emptyCategoryForm(categories) {
  return {
    id: null,
    orderNo: (categories.length || 0) + 1,
    nameEn: "",
    nameHi: "",
    slug: "",
    descriptionEn: "",
    descriptionHi: "",
    icon: "Layers",
    tone: "blue",
    isFeatured: false,
    isActive: true
  };
}

export function AdminSolutionsPage() {
  const { toast, confirm } = useToast();
  const [tab, setTab] = useState("items"); // items | categories
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ totalItems: 0, activeItems: 0, featuredItems: 0, priorityItems: 0, categoryCount: 0 });
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [onlyPriority, setOnlyPriority] = useState(false);

  const [editingItem, setEditingItem] = useState(null);
  const [itemSaving, setItemSaving] = useState(false);
  const [uploadingShot, setUploadingShot] = useState(false);

  const [editingCategory, setEditingCategory] = useState(null);
  const [catSaving, setCatSaving] = useState(false);

  async function loadCategories() {
    const res = await api.get("/api/admin/solutions/categories");
    const list = res.data?.data || [];
    setCategories(list);
    return list;
  }

  async function loadItems(targetPage = page) {
    setLoading(true);
    try {
      const params = { page: targetPage, limit: 30 };
      if (q.trim()) params.q = q.trim();
      if (categoryId) params.categoryId = categoryId;
      if (onlyFeatured) params.featured = "true";
      if (onlyPriority) params.priority = "true";

      const [cats, res] = await Promise.all([
        categories.length ? Promise.resolve(categories) : loadCategories(),
        api.get("/api/admin/solutions/items", { params })
      ]);
      if (!categories.length) setCategories(cats);
      const d = res.data?.data || {};
      setItems(d.items || []);
      setTotal(d.total || 0);
      setTotalPages(d.totalPages || 1);
      if (d.stats) setStats(d.stats);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load 500-solutions catalogue");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      loadItems(page);
    }, 180);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, q, categoryId, onlyFeatured, onlyPriority]);

  async function openEditModal(item) {
    try {
      const res = await api.get(`/api/admin/solutions/items/${item.id}`);
      const full = res.data?.data || item;
      const feats = Array.isArray(full.featuresJson)
        ? full.featuresJson.map((f) => (typeof f === "string" ? f : f?.en || "")).filter(Boolean).join("\n")
        : "";
      const bens = Array.isArray(full.benefitsJson)
        ? full.benefitsJson.map((b) => (typeof b === "string" ? b : b?.en || "")).filter(Boolean).join("\n")
        : "";
      const shots = Array.isArray(full.galleryJson) ? full.galleryJson.join("\n") : "";

      setEditingItem({
        id: full.id,
        nameEn: full.nameEn || "",
        nameHi: full.nameHi || "",
        slug: full.slug || "",
        categoryId: full.categoryId || categories[0]?.id || "",
        taglineEn: full.taglineEn || "",
        taglineHi: full.taglineHi || "",
        summaryEn: full.summaryEn || "",
        summaryHi: full.summaryHi || "",
        overviewEn: full.overviewEn || "",
        overviewHi: full.overviewHi || "",
        heroImage: full.heroImage || "",
        galleryUrlsText: shots,
        featuresText: feats,
        modulesJsonText: JSON.stringify(full.modulesJson || [], null, 2),
        benefitsText: bens,
        plansJsonText: JSON.stringify(full.plansJson || [], null, 2),
        relatedProductSlug: full.relatedProductSlug || "",
        priorityRank: full.priorityRank || "",
        isFeatured: Boolean(full.isFeatured),
        isActive: Boolean(full.isActive),
        sortOrder: full.sortOrder || 0
      });
    } catch {
      toast.error("Failed to load software details");
    }
  }

  async function handleImageUpload(e, mode = "hero") {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingShot(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "solutions");
      fd.append("altText", editingItem?.nameEn || file.name);
      const res = await api.post("/api/admin/media", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const url = res.data?.data?.url;
      if (url) {
        if (mode === "hero") {
          setEditingItem((prev) => ({ ...prev, heroImage: url }));
        } else {
          setEditingItem((prev) => ({
            ...prev,
            galleryUrlsText: prev.galleryUrlsText ? `${prev.galleryUrlsText.trim()}\n${url}` : url
          }));
        }
        toast.success("Screenshot uploaded & attached");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Media upload failed");
    } finally {
      setUploadingShot(false);
      e.target.value = "";
    }
  }

  async function saveSolution(e) {
    e.preventDefault();
    if (!editingItem) return;

    let parsedModules = [];
    let parsedPlans = [];
    try {
      parsedModules = editingItem.modulesJsonText.trim() ? JSON.parse(editingItem.modulesJsonText) : [];
      parsedPlans = editingItem.plansJsonText.trim() ? JSON.parse(editingItem.plansJsonText) : [];
    } catch {
      toast.error("Modules JSON or Plans JSON has invalid JSON formatting");
      return;
    }

    const payload = {
      nameEn: editingItem.nameEn.trim(),
      nameHi: (editingItem.nameHi || editingItem.nameEn).trim(),
      slug: (editingItem.slug || slugify(editingItem.nameEn)).trim(),
      categoryId: Number(editingItem.categoryId),
      taglineEn: editingItem.taglineEn.trim(),
      taglineHi: (editingItem.taglineHi || editingItem.taglineEn).trim(),
      summaryEn: editingItem.summaryEn.trim(),
      summaryHi: (editingItem.summaryHi || editingItem.summaryEn).trim(),
      overviewEn: editingItem.overviewEn.trim(),
      overviewHi: (editingItem.overviewHi || editingItem.overviewEn).trim(),
      heroImage: editingItem.heroImage?.trim() || null,
      galleryJson: editingItem.galleryUrlsText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      featuresJson: editingItem.featuresText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((line) => ({ en: line, hi: line })),
      modulesJson: parsedModules,
      benefitsJson: editingItem.benefitsText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((line) => ({ en: line, hi: line })),
      plansJson: parsedPlans,
      relatedProductSlug: editingItem.relatedProductSlug?.trim() || null,
      priorityRank: editingItem.priorityRank ? Number(editingItem.priorityRank) : null,
      isFeatured: Boolean(editingItem.isFeatured),
      isActive: Boolean(editingItem.isActive),
      sortOrder: Number(editingItem.sortOrder) || 0
    };

    setItemSaving(true);
    try {
      if (editingItem.id) {
        await api.patch(`/api/admin/solutions/items/${editingItem.id}`, payload);
        toast.success("Software solution updated");
      } else {
        await api.post("/api/admin/solutions/items", payload);
        toast.success("New software solution added");
      }
      setEditingItem(null);
      loadItems(page);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save solution");
    } finally {
      setItemSaving(false);
    }
  }

  async function toggleQuickFlag(item, patch) {
    try {
      await api.patch(`/api/admin/solutions/items/${item.id}`, patch);
      setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, ...patch } : it)));
      toast.success("Updated status");
      loadItems(page);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  }

  async function deleteSolution(item) {
    const ok = await confirm({
      title: "Delete Software Solution",
      message: `Permanently delete "${item.nameEn}" (/solutions/${item.slug})?`,
      confirmText: "Delete"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/solutions/items/${item.id}`);
      toast.success("Software removed");
      loadItems(page);
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  }

  async function saveCategory(e) {
    e.preventDefault();
    if (!editingCategory) return;
    setCatSaving(true);
    try {
      const payload = {
        orderNo: Number(editingCategory.orderNo) || 1,
        nameEn: editingCategory.nameEn.trim(),
        nameHi: (editingCategory.nameHi || editingCategory.nameEn).trim(),
        slug: (editingCategory.slug || slugify(editingCategory.nameEn)).trim(),
        descriptionEn: editingCategory.descriptionEn?.trim() || null,
        descriptionHi: editingCategory.descriptionHi?.trim() || null,
        icon: editingCategory.icon?.trim() || "Layers",
        tone: editingCategory.tone?.trim() || "blue",
        isFeatured: Boolean(editingCategory.isFeatured),
        isActive: Boolean(editingCategory.isActive)
      };
      if (editingCategory.id) {
        await api.patch(`/api/admin/solutions/categories/${editingCategory.id}`, payload);
        toast.success("Category updated");
      } else {
        await api.post("/api/admin/solutions/categories", payload);
        toast.success("Category added");
      }
      setEditingCategory(null);
      await loadCategories();
      loadItems(page);
    } catch (err) {
      toast.error(err.response?.data?.message || "Category save failed");
    } finally {
      setCatSaving(false);
    }
  }

  async function deleteCategory(cat) {
    const ok = await confirm({
      title: "Delete Category & Its Solutions",
      message: `Delete "${cat.nameEn}" and its ${cat._count?.solutions || 0} software entries?`,
      confirmText: "Delete Category"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/solutions/categories/${cat.id}`);
      toast.success("Category deleted");
      await loadCategories();
      loadItems(1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete category");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header + Quick Links to Customer Enquiries & Demo Requests */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">500+ Software Solutions & Categories Manager</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Add/edit/delete 500+ software items, manage 50 categories, upload screenshots, set pricing plans, and toggle featured priorities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/customers"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold btn-secondary"
          >
            <MonitorPlay className="w-3.5 h-3.5 text-orange-400" />
            <span>Demo Requests</span>
          </Link>
          <Link
            to="/admin/leads"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold btn-secondary"
          >
            <Users className="w-3.5 h-3.5 orbitex-text-accent" />
            <span>Customer Enquiries</span>
          </Link>
          <button
            type="button"
            onClick={() =>
              tab === "categories"
                ? setEditingCategory(emptyCategoryForm(categories))
                : setEditingItem(emptySolutionForm(categories))
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-primary"
          >
            <Plus className="w-4 h-4" />
            <span>{tab === "categories" ? "Add Category" : "Add Software"}</span>
          </button>
        </div>
      </div>

      {/* Live Catalogue KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: "Total Software", val: stats.totalItems, icon: Box },
          { label: "Categories", val: stats.categoryCount, icon: Layers },
          { label: "Active Public", val: stats.activeItems, icon: Check },
          { label: "Featured Picks", val: stats.featuredItems, icon: Sparkles },
          { label: "Top Priorities", val: stats.priorityItems, icon: Star }
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="p-4 rounded-2xl orbitex-card flex items-center justify-between">
              <div>
                <div className="text-[11px] text-[var(--text-muted)]">{k.label}</div>
                <div className="font-display text-xl font-bold mt-0.5">{k.val}</div>
              </div>
              <Icon className="w-4 h-4 orbitex-text-accent" />
            </div>
          );
        })}
      </div>

      {/* Tabs: Software Items (500) vs Categories (50) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div className="inline-flex gap-1.5 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => setTab("items")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === "items" ? "btn-primary" : "text-[var(--text-secondary)]"
            }`}
          >
            All Software ({stats.totalItems})
          </button>
          <button
            type="button"
            onClick={() => setTab("categories")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === "categories" ? "btn-primary" : "text-[var(--text-secondary)]"
            }`}
          >
            Categories ({categories.length})
          </button>
        </div>

        <Link
          to="/solutions"
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-semibold orbitex-text-accent hover:underline"
        >
          <span>View Live /solutions Directory</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* TAB 1: 500 SOFTWARE ITEMS TABLE */}
      {tab === "items" && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder="Search software name or slug..."
                className="w-full pl-9 pr-3 py-2 rounded-xl orbitex-input text-xs"
              />
            </div>

            <select
              value={categoryId}
              onChange={(e) => {
                setCategoryId(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 rounded-xl orbitex-input text-xs"
            >
              <option value="">All Categories ({categories.length})</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  #{String(c.orderNo).padStart(2, "0")} {c.nameEn}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setOnlyFeatured((v) => !v);
                setPage(1);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                onlyFeatured ? "btn-primary border-transparent" : "orbitex-card text-[var(--text-secondary)]"
              }`}
            >
              Featured Products Only
            </button>

            <button
              type="button"
              onClick={() => {
                setOnlyPriority((v) => !v);
                setPage(1);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                onlyPriority ? "btn-primary border-transparent" : "orbitex-card text-[var(--text-secondary)]"
              }`}
            >
              Top Priority Only
            </button>
          </div>

          <div className="orbitex-card rounded-2xl overflow-hidden border border-[var(--border-subtle)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] uppercase font-mono text-[10px] border-b border-[var(--border-subtle)]">
                  <tr>
                    <th className="px-4 py-3">Software</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Featured / Priority</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-[var(--text-muted)]">
                        Loading catalogue entries...
                      </td>
                    </tr>
                  ) : items.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-[var(--text-muted)]">
                        No software entries match this filter.
                      </td>
                    </tr>
                  ) : (
                    items.map((item) => (
                      <tr key={item.id} className="hover:bg-[var(--bg-subtle)]/40 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={resolveUploadUrl(item.heroImage) || "/images/product-restaurantos.jpg"}
                              alt={item.nameEn}
                              className="w-10 h-8 rounded-lg object-cover bg-slate-900 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-display font-bold text-sm text-[var(--text-primary)] truncate">
                                {item.nameEn}
                              </div>
                              <div className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                                /solutions/{item.slug}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[var(--text-secondary)]">
                          {item.category ? `#${String(item.category.orderNo).padStart(2, "0")} ${item.category.nameEn}` : "-"}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleQuickFlag(item, { isFeatured: !item.isFeatured })}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                                item.isFeatured
                                  ? "bg-amber-500/15 text-amber-500 border-amber-500/30"
                                  : "bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-subtle)]"
                              }`}
                            >
                              {item.isFeatured ? "Featured ★" : "Set Featured"}
                            </button>
                            {item.priorityRank && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/15 text-orange-500">
                                Priority #{item.priorityRank}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => toggleQuickFlag(item, { isActive: !item.isActive })}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                              item.isActive
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-rose-500/15 text-rose-500"
                            }`}
                          >
                            {item.isActive ? "Active" : "Hidden"}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              to={`/solutions/${item.slug}`}
                              target="_blank"
                              className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                              title="Open public detail page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)] orbitex-text-accent"
                              title="Edit software"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteSolution(item)}
                              className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                              title="Delete software"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-4 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[var(--text-muted)]">
                Showing page {page} of {totalPages} ({total} matching solutions)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 50 CATEGORIES MANAGER */}
      {tab === "categories" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="p-4 rounded-2xl orbitex-card flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold orbitex-pill-accent">
                    #{String(cat.orderNo).padStart(2, "0")} · {cat._count?.solutions || 0} Apps
                  </span>
                  <span className={`text-[10px] font-semibold ${cat.isActive ? "text-emerald-500" : "text-rose-500"}`}>
                    {cat.isActive ? "Active" : "Hidden"}
                  </span>
                </div>
                <div className="font-display font-bold text-base">{cat.nameEn}</div>
                <div className="text-xs text-[var(--text-muted)] font-mono">/solutions/{cat.slug}</div>
                {cat.descriptionEn && <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{cat.descriptionEn}</p>}
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setCategoryId(String(cat.id));
                    setTab("items");
                    setPage(1);
                  }}
                  className="font-semibold orbitex-text-accent hover:underline"
                >
                  View Apps ({cat._count?.solutions || 0})
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setEditingCategory({ ...cat })}
                    className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)] orbitex-text-accent"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat)}
                    className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SOFTWARE ITEM EDITOR MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <form
            onSubmit={saveSolution}
            className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-2xl orbitex-card p-6 space-y-4 my-auto"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <h2 className="font-display font-bold text-lg">
                {editingItem.id ? `Edit Software: ${editingItem.nameEn}` : "Add New Software Solution"}
              </h2>
              <button type="button" onClick={() => setEditingItem(null)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Software Name (EN) *</label>
                <input
                  required
                  value={editingItem.nameEn}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      nameEn: e.target.value,
                      slug: editingItem.id ? editingItem.slug : slugify(e.target.value)
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Software Name (HI)</label>
                <input
                  value={editingItem.nameHi}
                  onChange={(e) => setEditingItem({ ...editingItem, nameHi: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">URL Slug *</label>
                <input
                  required
                  value={editingItem.slug}
                  onChange={(e) => setEditingItem({ ...editingItem, slug: slugify(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input font-mono"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Category (1–50) *</label>
                <select
                  required
                  value={editingItem.categoryId}
                  onChange={(e) => setEditingItem({ ...editingItem, categoryId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      #{String(c.orderNo).padStart(2, "0")} {c.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Tagline (EN) *</label>
                <input
                  required
                  value={editingItem.taglineEn}
                  onChange={(e) => setEditingItem({ ...editingItem, taglineEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Tagline (HI)</label>
                <input
                  value={editingItem.taglineHi}
                  onChange={(e) => setEditingItem({ ...editingItem, taglineHi: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Short Summary (EN) *</label>
                <textarea
                  required
                  rows={2}
                  value={editingItem.summaryEn}
                  onChange={(e) => setEditingItem({ ...editingItem, summaryEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Detailed Overview (EN) *</label>
                <textarea
                  required
                  rows={2}
                  value={editingItem.overviewEn}
                  onChange={(e) => setEditingItem({ ...editingItem, overviewEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
            </div>

            {/* Hero Image + Upload Screenshot */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">Software Cover Image & Screenshots</span>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-secondary cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingShot ? "Uploading..." : "Upload Hero"}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "hero")} />
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-secondary cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Add Gallery Shot</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "gallery")} />
                  </label>
                </div>
              </div>
              <input
                value={editingItem.heroImage}
                onChange={(e) => setEditingItem({ ...editingItem, heroImage: e.target.value })}
                placeholder="/images/product-restaurantos.jpg"
                className="w-full px-3 py-2 rounded-xl orbitex-input"
              />
              <textarea
                rows={2}
                value={editingItem.galleryUrlsText}
                onChange={(e) => setEditingItem({ ...editingItem, galleryUrlsText: e.target.value })}
                placeholder="Additional screenshot URLs (one per line)"
                className="w-full px-3 py-2 rounded-xl orbitex-input font-mono text-[11px]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Features (one per line)</label>
                <textarea
                  rows={4}
                  value={editingItem.featuresText}
                  onChange={(e) => setEditingItem({ ...editingItem, featuresText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Benefits (one per line)</label>
                <textarea
                  rows={4}
                  value={editingItem.benefitsText}
                  onChange={(e) => setEditingItem({ ...editingItem, benefitsText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Modules JSON</label>
                <textarea
                  rows={4}
                  value={editingItem.modulesJsonText}
                  onChange={(e) => setEditingItem({ ...editingItem, modulesJsonText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input font-mono text-[11px]"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Plans & Pricing JSON</label>
                <textarea
                  rows={4}
                  value={editingItem.plansJsonText}
                  onChange={(e) => setEditingItem({ ...editingItem, plansJsonText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input font-mono text-[11px]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-4 gap-3 text-xs items-center">
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Priority Rank (1–10)</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={editingItem.priorityRank}
                  onChange={(e) => setEditingItem({ ...editingItem, priorityRank: e.target.value })}
                  placeholder="Optional"
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[var(--text-secondary)]">Live SaaS Link Slug</label>
                <input
                  value={editingItem.relatedProductSlug}
                  onChange={(e) => setEditingItem({ ...editingItem, relatedProductSlug: e.target.value })}
                  placeholder="e.g. restaurantos"
                  className="w-full px-3 py-2 rounded-xl orbitex-input font-mono"
                />
              </div>
              <label className="inline-flex items-center gap-2 cursor-pointer pt-4">
                <input
                  type="checkbox"
                  checked={editingItem.isFeatured}
                  onChange={(e) => setEditingItem({ ...editingItem, isFeatured: e.target.checked })}
                />
                <span>Featured Product</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer pt-4">
                <input
                  type="checkbox"
                  checked={editingItem.isActive}
                  onChange={(e) => setEditingItem({ ...editingItem, isActive: e.target.checked })}
                />
                <span>Active Publicly</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button type="button" onClick={() => setEditingItem(null)} className="px-4 py-2 rounded-xl text-xs btn-secondary">
                Cancel
              </button>
              <button type="submit" disabled={itemSaving} className="px-5 py-2 rounded-xl text-xs font-semibold btn-primary disabled:opacity-50">
                {itemSaving ? "Saving..." : "Save Software Solution"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CATEGORY EDITOR MODAL */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={saveCategory}
            className="w-full max-w-lg rounded-2xl orbitex-card p-6 space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
              <h2 className="font-display font-bold text-base">
                {editingCategory.id ? `Edit Category #${editingCategory.orderNo}` : "Add New Category"}
              </h2>
              <button type="button" onClick={() => setEditingCategory(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1">Order No *</label>
                <input
                  required
                  type="number"
                  min="1"
                  value={editingCategory.orderNo}
                  onChange={(e) => setEditingCategory({ ...editingCategory, orderNo: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1">Slug *</label>
                <input
                  required
                  value={editingCategory.slug}
                  onChange={(e) => setEditingCategory({ ...editingCategory, slug: slugify(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input font-mono"
                />
              </div>
              <div className="col-span-2">
                <label className="block mb-1">Category Name (EN) *</label>
                <input
                  required
                  value={editingCategory.nameEn}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      nameEn: e.target.value,
                      slug: editingCategory.id ? editingCategory.slug : slugify(e.target.value)
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div className="col-span-2">
                <label className="block mb-1">Category Name (HI)</label>
                <input
                  value={editingCategory.nameHi}
                  onChange={(e) => setEditingCategory({ ...editingCategory, nameHi: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div className="col-span-2">
                <label className="block mb-1">Description (EN)</label>
                <textarea
                  rows={2}
                  value={editingCategory.descriptionEn || ""}
                  onChange={(e) => setEditingCategory({ ...editingCategory, descriptionEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1">Lucide Icon Name</label>
                <input
                  value={editingCategory.icon}
                  onChange={(e) => setEditingCategory({ ...editingCategory, icon: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                />
              </div>
              <div>
                <label className="block mb-1">Accent Tone</label>
                <select
                  value={editingCategory.tone}
                  onChange={(e) => setEditingCategory({ ...editingCategory, tone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl orbitex-input"
                >
                  {["blue", "emerald", "violet", "amber", "rose", "indigo", "cyan", "slate"].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingCategory.isActive}
                  onChange={(e) => setEditingCategory({ ...editingCategory, isActive: e.target.checked })}
                />
                <span>Active</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingCategory.isFeatured}
                  onChange={(e) => setEditingCategory({ ...editingCategory, isFeatured: e.target.checked })}
                />
                <span>Featured Category</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button type="button" onClick={() => setEditingCategory(null)} className="px-4 py-2 rounded-xl btn-secondary">
                Cancel
              </button>
              <button type="submit" disabled={catSaving} className="px-5 py-2 rounded-xl font-semibold btn-primary disabled:opacity-50">
                {catSaving ? "Saving..." : "Save Category"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
