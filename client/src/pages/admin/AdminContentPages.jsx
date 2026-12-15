import { useEffect, useState } from "react";
import { Plus, Trash2, Edit3, X, CheckCircle2, Upload } from "lucide-react";
import api, { resolveUploadUrl } from "../../lib/api";
import { useToast } from "../../context/ToastContext";

// ---------- CMS Pages, Pricing & Team Manager ----------
export function AdminCmsPage() {
  const { toast, confirm } = useToast();
  const [sections, setSections] = useState([]);
  const [plans, setPlans] = useState([]);
  const [team, setTeam] = useState([]);
  const [savedId, setSavedId] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  async function load() {
    try {
      const [secRes, planRes, teamRes] = await Promise.all([
        api.get("/api/admin/cms/sections"),
        api.get("/api/admin/pricing"),
        api.get("/api/admin/team")
      ]);
      setSections(secRes.data.data || []);
      setPlans(planRes.data.data || []);
      setTeam(teamRes.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load CMS data");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function saveSection(sec) {
    try {
      await api.patch(`/api/admin/cms/sections/${sec.id}`, {
        titleEn: sec.titleEn,
        titleHi: sec.titleHi,
        subtitleEn: sec.subtitleEn,
        subtitleHi: sec.subtitleHi,
        bodyEn: sec.bodyEn,
        bodyHi: sec.bodyHi,
        ctaLabelEn: sec.ctaLabelEn,
        ctaLabelHi: sec.ctaLabelHi
      });
      setSavedId(sec.id);
      toast.success(`Updated section ${sec.pageSlug}.${sec.sectionKey}`);
      setTimeout(() => setSavedId(null), 2000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update CMS section");
    }
  }

  async function updatePlanPrice(plan, priceDisplayEn) {
    try {
      await api.patch(`/api/admin/pricing/${plan.id}`, {
        priceDisplayEn,
        priceDisplayHi: priceDisplayEn
      });
      toast.success(`Updated price for ${plan.nameEn}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update price");
    }
  }

  async function handleMemberAvatarUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "team");
      fd.append("altText", editingMember?.name || file.name);
      const res = await api.post("/api/admin/media", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const url = res.data?.data?.url;
      if (url) {
        setEditingMember((prev) => ({ ...prev, avatarUrl: url }));
        toast.success("Member portrait uploaded");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Avatar upload failed");
    } finally {
      setUploadingAvatar(false);
      e.target.value = "";
    }
  }

  async function saveMember(e) {
    e.preventDefault();
    try {
      const payload = {
        name: editingMember.name,
        roleEn: editingMember.roleEn,
        roleHi: editingMember.roleHi,
        bioEn: editingMember.bioEn,
        bioHi: editingMember.bioHi,
        expertise: editingMember.expertise,
        avatarUrl: editingMember.avatarUrl || null,
        linkedinUrl: editingMember.linkedinUrl || null,
        githubUrl: editingMember.githubUrl || null,
        isActive: Boolean(editingMember.isActive)
      };
      if (editingMember.id) {
        await api.patch(`/api/admin/team/${editingMember.id}`, payload);
        toast.success("Team member updated");
      } else {
        await api.post("/api/admin/team", payload);
        toast.success("Team member added");
      }
      setEditingMember(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save team member");
    }
  }

  async function deleteMember(id) {
    const ok = await confirm({
      title: "Remove Team Member",
      message: "Remove this member from the public team directory?",
      confirmText: "Remove"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/team/${id}`);
      toast.success("Team member removed");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not remove member");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold">Pages CMS, Pricing & Team Control</h1>
        <p className="text-xs text-[var(--text-secondary)]">Edit bilingual Hero, Trust & CTA copy, pricing tiers, and team profiles.</p>
      </div>

      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <div key={sec.id} className="p-6 rounded-2xl orbitex-card space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full text-xs font-mono orbitex-pill-accent">
                {sec.pageSlug}.{sec.sectionKey}
              </span>
              <button
                type="button"
                onClick={() => saveSection(sec)}
                className="px-4 py-1.5 rounded-xl text-xs font-semibold btn-primary inline-flex items-center gap-1.5"
              >
                {savedId === sec.id && <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>{savedId === sec.id ? "Saved" : "Save Section"}</span>
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Title (English)</label>
                <input
                  value={sec.titleEn}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, titleEn: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Title (Hindi)</label>
                <input
                  value={sec.titleHi}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, titleHi: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Subtitle (English)</label>
                <textarea
                  rows={2}
                  value={sec.subtitleEn || ""}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, subtitleEn: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Subtitle (Hindi)</label>
                <textarea
                  rows={2}
                  value={sec.subtitleHi || ""}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, subtitleHi: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Body Copy (English)</label>
                <textarea
                  rows={2}
                  value={sec.bodyEn || ""}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, bodyEn: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">Body Copy (Hindi)</label>
                <textarea
                  rows={2}
                  value={sec.bodyHi || ""}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, bodyHi: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">CTA Button Label (English)</label>
                <input
                  value={sec.ctaLabelEn || ""}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, ctaLabelEn: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <label className="text-[var(--text-muted)] block mb-1">CTA Button Label (Hindi)</label>
                <input
                  value={sec.ctaLabelHi || ""}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, ctaLabelHi: e.target.value };
                    setSections(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Quick Editor */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-lg">Pricing Plans Quick Editor</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((p) => (
            <div key={p.id} className="p-4 rounded-2xl orbitex-card space-y-2 text-xs">
              <div className="font-display font-bold text-sm">{p.nameEn}</div>
              <div className="text-[var(--text-muted)]">{p.billingCycle}</div>
              <input
                key={`price-${p.id}-${p.priceDisplayEn}`}
                defaultValue={p.priceDisplayEn}
                onBlur={(e) => {
                  if (e.target.value !== p.priceDisplayEn) {
                    updatePlanPrice(p, e.target.value);
                  }
                }}
                className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] font-bold orbitex-text-accent"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Team Directory Manager */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg">Team Directory</h2>
          <button
            type="button"
            onClick={() =>
              setEditingMember({
                name: "",
                roleEn: "",
                roleHi: "",
                bioEn: "",
                bioHi: "",
                expertise: "",
                avatarUrl: "",
                linkedinUrl: "",
                githubUrl: "",
                isActive: true
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold btn-primary"
          >
            <Plus className="w-3.5 h-3.5" /> Add Team Member
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {team.map((m) => (
            <div key={m.id} className="p-4 rounded-2xl orbitex-card space-y-2 text-xs">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display font-bold text-sm">{m.name}</div>
                  <div className="orbitex-text-accent">{m.roleEn}</div>
                </div>
                <div className="flex gap-1">
                  <button type="button" onClick={() => setEditingMember(m)} className="p-1.5 orbitex-text-accent hover:bg-[var(--bg-subtle)] rounded-lg"><Edit3 className="w-3.5 h-3.5" /></button>
                  <button type="button" onClick={() => deleteMember(m.id)} className="p-1.5 text-rose-400 hover:bg-[var(--bg-subtle)] rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <p className="text-[var(--text-muted)] line-clamp-2">{m.bioEn}</p>
            </div>
          ))}
        </div>
      </div>

      {editingMember && (
        <div
          onClick={() => setEditingMember(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <form onSubmit={saveMember} onClick={(e) => e.stopPropagation()} className="w-full max-w-xl rounded-2xl orbitex-card p-6 space-y-3 my-8 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg">{editingMember.id ? "Edit Team Member" : "Add Team Member"}</h3>
              <button type="button" onClick={() => setEditingMember(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <input required placeholder="Name" value={editingMember.name} onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Expertise tags" value={editingMember.expertise} onChange={(e) => setEditingMember({ ...editingMember, expertise: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Role (EN)" value={editingMember.roleEn} onChange={(e) => setEditingMember({ ...editingMember, roleEn: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Role (HI)" value={editingMember.roleHi} onChange={(e) => setEditingMember({ ...editingMember, roleHi: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="LinkedIn URL (optional)" value={editingMember.linkedinUrl || ""} onChange={(e) => setEditingMember({ ...editingMember, linkedinUrl: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="GitHub URL (optional)" value={editingMember.githubUrl || ""} onChange={(e) => setEditingMember({ ...editingMember, githubUrl: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {editingMember.avatarUrl && (
                    <img
                      src={resolveUploadUrl(editingMember.avatarUrl)}
                      alt={editingMember.name}
                      className="w-10 h-10 rounded-lg object-cover object-top border border-[var(--border-accent)]"
                    />
                  )}
                  <span className="font-semibold">Member / Founder Photo URL</span>
                </div>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-secondary cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingAvatar ? "Uploading..." : "Upload Photo"}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleMemberAvatarUpload} />
                </label>
              </div>
              <input
                placeholder="/images/founder-manish-patel.jpg"
                value={editingMember.avatarUrl || ""}
                onChange={(e) => setEditingMember({ ...editingMember, avatarUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]"
              />
            </div>
            <textarea required rows={2} placeholder="Bio (EN)" value={editingMember.bioEn} onChange={(e) => setEditingMember({ ...editingMember, bioEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Bio (HI)" value={editingMember.bioHi} onChange={(e) => setEditingMember({ ...editingMember, bioHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" checked={Boolean(editingMember.isActive)} onChange={(e) => setEditingMember({ ...editingMember, isActive: e.target.checked })} /> Active on Team Page
            </label>
            <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-semibold btn-primary">Save Team Member</button>
          </form>
        </div>
      )}
    </div>
  );
}

// ---------- Blog Manager ----------
export function AdminBlogPage() {
  const { toast, confirm } = useToast();
  const [data, setData] = useState({ categories: [], posts: [] });
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      const res = await api.get("/api/admin/blog");
      setData(res.data.data || { categories: [], posts: [] });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load blog posts");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function save(e) {
    e.preventDefault();
    try {
      const payload = {
        slug: editing.slug,
        categoryId: Number(editing.categoryId),
        titleEn: editing.titleEn,
        titleHi: editing.titleHi,
        excerptEn: editing.excerptEn,
        excerptHi: editing.excerptHi,
        contentEn: editing.contentEn,
        contentHi: editing.contentHi,
        authorName: editing.authorName || "Orbitex Editorial",
        readMinutes: Number(editing.readMinutes) || 5,
        seoTitle: editing.seoTitle || "",
        seoDescription: editing.seoDescription || "",
        isPublished: Boolean(editing.isPublished)
      };
      if (editing.id) {
        await api.patch(`/api/admin/blog/${editing.id}`, payload);
        toast.success("Article updated");
      } else {
        await api.post("/api/admin/blog", payload);
        toast.success("Article published");
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save article");
    }
  }

  async function remove(id) {
    const ok = await confirm({
      title: "Delete Article",
      message: "Permanently delete this blog post?",
      confirmText: "Delete"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/blog/${id}`);
      toast.success("Blog post deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete blog post");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Blog & SEO Manager</h1>
          <p className="text-xs text-[var(--text-secondary)]">Publish bilingual articles to drive organic search discovery.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              slug: "",
              categoryId: data.categories[0]?.id || 1,
              titleEn: "",
              titleHi: "",
              excerptEn: "",
              excerptHi: "",
              contentEn: "",
              contentHi: "",
              authorName: "Orbitex Editorial",
              readMinutes: 5,
              isPublished: true
            })
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-primary"
        >
          <Plus className="w-4 h-4" /> Write Article
        </button>
      </div>

      <div className="space-y-3">
        {data.posts.map((post) => (
          <div key={post.id} className="p-5 rounded-2xl orbitex-card flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-full orbitex-pill-accent font-semibold">
                  {post.category?.nameEn}
                </span>
                <span className={post.isPublished ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}>
                  {post.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <h2 className="font-display font-bold text-lg">{post.titleEn}</h2>
              <p className="text-xs text-[var(--text-secondary)]">{post.excerptEn}</p>
            </div>
            <div className="flex gap-1 shrink-0">
              <button type="button" onClick={() => setEditing(post)} className="p-2 rounded-lg orbitex-text-accent hover:bg-[var(--bg-subtle)]"><Edit3 className="w-4 h-4" /></button>
              <button type="button" onClick={() => remove(post.id)} className="p-2 rounded-lg text-rose-400 hover:bg-[var(--bg-subtle)]"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl orbitex-card p-6 space-y-3 my-8 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg">{editing.id ? "Edit Post" : "New Blog Post"}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <input required placeholder="Slug" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <select value={editing.categoryId} onChange={(e) => setEditing({ ...editing, categoryId: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]">
                {data.categories.map((c) => <option key={c.id} value={c.id}>{c.nameEn}</option>)}
              </select>
              <input required placeholder="Title (EN)" value={editing.titleEn} onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input required placeholder="Title (HI)" value={editing.titleHi} onChange={(e) => setEditing({ ...editing, titleHi: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input placeholder="Author Name" value={editing.authorName || ""} onChange={(e) => setEditing({ ...editing, authorName: e.target.value })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
              <input type="number" min={1} placeholder="Read Minutes" value={editing.readMinutes || 5} onChange={(e) => setEditing({ ...editing, readMinutes: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)]" />
            </div>
            <textarea required rows={2} placeholder="Excerpt (EN)" value={editing.excerptEn} onChange={(e) => setEditing({ ...editing, excerptEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={2} placeholder="Excerpt (HI)" value={editing.excerptHi} onChange={(e) => setEditing({ ...editing, excerptHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={4} placeholder="Content (EN)" value={editing.contentEn} onChange={(e) => setEditing({ ...editing, contentEn: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <textarea required rows={4} placeholder="Content (HI)" value={editing.contentHi} onChange={(e) => setEditing({ ...editing, contentHi: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs" />
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" checked={Boolean(editing.isPublished)} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} /> Published
            </label>
            <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-semibold btn-primary">Save Article</button>
          </form>
        </div>
      )}
    </div>
  );
}

// ---------- Internships Manager ----------
export function AdminInternshipsPage() {
  const { toast } = useToast();
  const [programs, setPrograms] = useState([]);
  const [applications, setApplications] = useState([]);

  async function load() {
    try {
      const [pRes, aRes] = await Promise.all([
        api.get("/api/admin/internships/programs"),
        api.get("/api/admin/internships/applications")
      ]);
      setPrograms(pRes.data.data || []);
      setApplications(aRes.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load internships");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function toggleProgram(p) {
    try {
      await api.patch(`/api/admin/internships/programs/${p.id}`, { isOpen: !p.isOpen });
      toast.success(`Cohort ${!p.isOpen ? "opened" : "closed"}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not toggle cohort");
    }
  }

  async function updateApp(id, patch) {
    try {
      await api.patch(`/api/admin/internships/applications/${id}`, patch);
      toast.success("Application evaluation saved");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update evaluation");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold">Internship Cohorts & Applications</h1>
        <p className="text-xs text-[var(--text-secondary)]">Evaluate candidate applications transparently and manage open tracks.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {programs.map((p) => (
          <div key={p.id} className="p-5 rounded-2xl orbitex-card flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base">{p.titleEn}</h2>
              <p className="text-xs text-[var(--text-muted)]">
                {p.duration} · {p._count?.applications || 0} applications
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleProgram(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                p.isOpen ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
              }`}
            >
              {p.isOpen ? "Open" : "Closed"}
            </button>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="font-display font-bold text-lg">Candidate Applications ({applications.length})</h2>
        {applications.length === 0 ? (
          <div className="p-8 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">
            No internship applications submitted yet.
          </div>
        ) : (
          applications.map((app) => (
            <div key={app.id} className="p-5 rounded-2xl orbitex-card space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-display font-bold text-base">{app.fullName}</div>
                  <div className="text-xs orbitex-text-accent">
                    {app.program?.titleEn} · {app.college} ({app.degree}, {app.graduationYear})
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {app.email} · {app.phone}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    key={`score-${app.id}-${app.score ?? "none"}`}
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Score"
                    defaultValue={app.score ?? ""}
                    onBlur={(e) => {
                      if (e.target.value !== "") {
                        updateApp(app.id, { score: Number(e.target.value) });
                      }
                    }}
                    className="w-20 px-2.5 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs"
                  />
                  <select
                    value={app.status}
                    onChange={(e) => updateApp(app.id, { status: e.target.value })}
                    className="px-3 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-semibold"
                  >
                    <option value="APPLIED">APPLIED</option>
                    <option value="SHORTLISTED">SHORTLISTED</option>
                    <option value="INTERVIEW">INTERVIEW</option>
                    <option value="SELECTED">SELECTED</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                </div>
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                <strong>Skills:</strong> {app.skills}
              </div>
              <p className="text-xs text-[var(--text-muted)]">{app.statement}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ---------- Testimonials Moderation ----------
export function AdminTestimonialsPage() {
  const { toast, confirm } = useToast();
  const [items, setItems] = useState([]);

  async function load() {
    try {
      const res = await api.get("/api/admin/testimonials");
      setItems(res.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load testimonials");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function toggleApprove(t) {
    try {
      await api.patch(`/api/admin/testimonials/${t.id}`, { isApproved: !t.isApproved });
      toast.success(t.isApproved ? "Moved to pending" : "Approved & published live");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  }

  async function remove(id) {
    const ok = await confirm({
      title: "Delete Testimonial",
      message: "Remove this feedback permanently?",
      confirmText: "Delete"
    });
    if (!ok) return;
    try {
      await api.delete(`/api/admin/testimonials/${id}`);
      toast.success("Testimonial removed");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not remove testimonial");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Verified Client Testimonials</h1>
        <p className="text-xs text-[var(--text-secondary)]">Approve genuine client submissions before displaying them publicly.</p>
      </div>
      {items.length === 0 ? (
        <div className="p-8 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">
          No testimonial submissions yet. Genuine reviews submitted via Contact → Feedback appear here for verification.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((t) => (
            <div key={t.id} className="p-5 rounded-2xl orbitex-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="font-display font-bold">{t.authorName} · <span className="text-xs orbitex-text-accent">{t.roleOrCompany}</span></div>
                <p className="text-xs text-[var(--text-secondary)]">"{t.quoteEn}"</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleApprove(t)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    t.isApproved ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                  }`}
                >
                  {t.isApproved ? "Approved (Live)" : "Pending Approval"}
                </button>
                <button type="button" onClick={() => remove(t.id)} className="p-2 rounded-lg text-rose-400 hover:bg-[var(--bg-subtle)]">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
