import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Grid3X3,
  Layers,
  LayoutList,
  MonitorPlay,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  X
} from "lucide-react";
import api, { resolveUploadUrl } from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang } from "../../i18n";
import { DynamicIcon } from "../common/IconMap";
import { PageHeroBanner } from "../common/PageHeroBanner";
import { SpotlightCard, StaggerGrid, StaggerItem } from "../common/MotionPrimitives";
import { INDUSTRIES_MEGA_GRID, STEPS_TO_ENGAGE, TONE_CLASSES } from "../../data/megaMenuData";
import { INDUSTRY_IMAGES } from "../../data/industryCatalog";

const ITEMS_PER_PAGE = 48;

export function SolutionsDirectoryHub() {
  const { lang, openDemoModal, bootstrap } = useApp();
  const isHi = lang === "hi";
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get("category") || "all";
  const initialQ = searchParams.get("q") || "";
  const initialView = initialQ ? "grid" : searchParams.get("view") || "categories";

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchTerm, setSearchTerm] = useState(initialQ);
  const [viewMode, setViewMode] = useState(initialView); // categories | grid | playbooks
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const [catalogData, setCatalogData] = useState(() => ({
    categories: bootstrap.solutionCategories || [],
    items: [],
    priorityItems: bootstrap.prioritySolutions || [],
    totalCount: bootstrap.solutionStats?.solutions || 500
  }));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    const qParam = searchParams.get("q") || "";
    setSearchTerm(qParam);
    if (qParam) setViewMode("grid");
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get("/api/public/solutions", { params: { limit: 500 } })
      .then((res) => {
        if (!active) return;
        const d = res.data?.data;
        if (d) {
          setCatalogData({
            categories: d.categories || [],
            items: d.items || [],
            priorityItems: d.priorityItems || [],
            totalCount: d.totalCount || (d.items || []).length
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function updateCategoryFilter(catSlug) {
    setSelectedCategory(catSlug);
    setVisibleCount(ITEMS_PER_PAGE);
    const next = new URLSearchParams(searchParams);
    if (catSlug === "all") next.delete("category");
    else next.set("category", catSlug);
    setSearchParams(next, { replace: true });
    if (catSlug !== "all" && viewMode === "playbooks") {
      setViewMode("categories");
    }
  }

  function handleSearchChange(val) {
    setSearchTerm(val);
    setVisibleCount(ITEMS_PER_PAGE);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) next.set("q", val.trim());
    else next.delete("q");
    setSearchParams(next, { replace: true });
  }

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const itemsByCategory = useMemo(() => {
    const map = new Map();
    for (const item of catalogData.items) {
      const catSlug = item.category?.slug || "other";
      if (!map.has(catSlug)) map.set(catSlug, []);
      map.get(catSlug).push(item);
    }
    return map;
  }, [catalogData.items]);

  const filteredItems = useMemo(() => {
    return catalogData.items.filter((item) => {
      if (selectedCategory !== "all" && item.category?.slug !== selectedCategory) return false;
      if (!normalizedQuery) return true;
      const hay = `${item.nameEn} ${item.nameHi} ${item.taglineEn} ${item.summaryEn} ${item.slug} ${item.category?.nameEn || ""}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [catalogData.items, selectedCategory, normalizedQuery]);

  const filteredCategories = useMemo(() => {
    return catalogData.categories
      .map((cat) => {
        const allCatItems = itemsByCategory.get(cat.slug) || [];
        const catMatchesQuery =
          !normalizedQuery ||
          `${cat.nameEn} ${cat.nameHi} ${cat.descriptionEn || ""}`.toLowerCase().includes(normalizedQuery);
        const matchingItems = normalizedQuery
          ? allCatItems.filter((it) =>
              `${it.nameEn} ${it.nameHi} ${it.taglineEn} ${it.slug}`.toLowerCase().includes(normalizedQuery)
            )
          : allCatItems;
        return {
          ...cat,
          displayItems: normalizedQuery && !catMatchesQuery ? matchingItems : allCatItems,
          matchesFilter:
            (selectedCategory === "all" || cat.slug === selectedCategory) &&
            (!normalizedQuery || catMatchesQuery || matchingItems.length > 0)
        };
      })
      .filter((cat) => cat.matchesFilter);
  }, [catalogData.categories, itemsByCategory, selectedCategory, normalizedQuery]);

  function openDemoForCatalogItem(item) {
    openDemoModal({
      isCatalogSolution: true,
      slug: item.slug,
      nameEn: item.nameEn,
      nameHi: item.nameHi,
      taglineEn: item.taglineEn,
      taglineHi: item.taglineHi,
      categoryName: item.category ? pickLang(item.category, "name", lang) : "",
      relatedProductSlug: item.relatedProductSlug || null
    });
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow={
          isHi
            ? `${catalogData.categories.length || 50} बिज़नेस कैटेगरी · ${catalogData.totalCount || 500}+ सॉफ्टवेयर प्रोजेक्ट्स`
            : `${catalogData.categories.length || 50} Categories · ${catalogData.totalCount || 500}+ Software Solutions`
        }
        title={
          isHi
            ? "हर व्यवसाय के लिए तैयार 500+ सॉफ्टवेयर और डिजिटल समाधान"
            : "Discover Solutions for 50+ Business Categories"
        }
        subtitle={
          isHi
            ? "रेस्टोरेंट, स्कूल, हॉस्पिटल, सैलून, रिटेल POS, जिम, मैन्युफैक्चरिंग और एंटरप्राइज़ — हर सॉफ्टवेयर का अपना पूरा विवरण, फीचर्स, डेमो व प्लान उपलब्ध है।"
            : "Orbitex delivers Software Products & Custom Digital Platforms across 50 industries—each with full workflow specs, live dashboard previews, and flexible monthly plans."
        }
        image="/images/service-automation.jpg"
        imageAlt="Orbitex 500 Software Solutions Hub"
        badgeRight={`${catalogData.totalCount || 500}+ Individual Software Pages`}
      >
        {/* Instant Search & Stats Controls Inside Hero */}
        <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={
                isHi
                  ? "500 सॉफ्टवेयर में से खोजें (जैसे Hospital, Jewellery, POS, Gym)..."
                  : "Search 500+ software (e.g. Restaurant, Jewellery, Gym, Pharmacy)..."
              }
              className="w-full pl-10 pr-9 py-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-accent)] text-sm outline-none focus:ring-2 focus:ring-blue-500/30"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                className="p-1 rounded-lg hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] absolute right-2.5 top-1/2 -translate-y-1/2"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <Link
            to="/contact?tab=estimator"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold btn-primary shrink-0"
          >
            <span>{isHi ? "कस्टम कोटेशन माँगें" : "Request Custom Quote"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </PageHeroBanner>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* TOP 10 HIGH-DEMAND LOCAL MARKET PRIORITY SECTION */}
        {catalogData.priorityItems.length > 0 && !normalizedQuery && selectedCategory === "all" && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 text-orange-500 border border-orange-500/30 text-[11px] font-bold uppercase tracking-wider">
                  <Star className="w-3.5 h-3.5" />
                  <span>{isHi ? "शीर्ष 10 उच्च-मांग प्राथमिकता सॉफ्टवेयर" : "Top 10 High-Demand Business Priorities"}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2">
                  {isHi
                    ? "स्थानीय व्यवसायों के लिए सर्वाधिक लोकप्रिय 10 सॉफ्टवेयर"
                    : "Most Requested Local Business Platforms Ready to Deploy"}
                </h2>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)]">
                <strong>{isHi ? "बिज़नेस मॉडल:" : "Business Model:"}</strong>{" "}
                {isHi
                  ? "सेटअप शुल्क + मासिक सब्सक्रिप्शन + मेंटेनेंस सपोर्ट"
                  : "Setup Fee + Monthly Subscription + Maintenance SLA"}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {catalogData.priorityItems.map((sol) => (
                <div
                  key={sol.id}
                  className="orbitex-card rounded-2xl p-4 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex flex-col justify-between gap-3 transition-all group"
                >
                  <Link to={`/solutions/${sol.slug}`} className="space-y-2 block">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-500/15 text-orange-500 border border-orange-500/25">
                        #{String(sol.priorityRank).padStart(2, "0")} Priority
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-1">
                      {pickLang(sol, "name", lang)}
                    </h3>
                    <p className="text-[11px] text-[var(--text-muted)] line-clamp-2">
                      {pickLang(sol, "tagline", lang)}
                    </p>
                  </Link>
                  <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[11px]">
                    <Link to={`/solutions/${sol.slug}`} className="font-semibold orbitex-text-accent hover:underline">
                      {isHi ? "विवरण देखें" : "Open Page"}
                    </Link>
                    <button
                      type="button"
                      onClick={() => openDemoForCatalogItem(sol)}
                      className="font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
                    >
                      {isHi ? "डेमो" : "Demo"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* DIRECTORY TOOLBAR + MODE TABS + CATEGORY PILL FILTER */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[var(--border-subtle)]">
            <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] self-start">
              <button
                type="button"
                onClick={() => setViewMode("categories")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  viewMode === "categories" ? "btn-primary" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{isHi ? `50 कैटेगरी (${filteredCategories.length})` : `50 Categories (${filteredCategories.length})`}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  viewMode === "grid" ? "btn-primary" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                <span>{isHi ? `सभी सॉफ्टवेयर (${filteredItems.length})` : `All Software Grid (${filteredItems.length})`}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("playbooks")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  viewMode === "playbooks" ? "btn-primary" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span>{isHi ? "12 उद्योग प्लेबुक्स" : "12 Industry Playbooks"}</span>
              </button>
            </div>

            {viewMode !== "playbooks" && (
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <select
                  value={selectedCategory}
                  onChange={(e) => updateCategoryFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] max-w-[260px]"
                  aria-label="Filter by category"
                >
                  <option value="all">
                    {isHi ? `सभी 50 कैटेगरी (${catalogData.totalCount} प्रोजेक्ट्स)` : `All 50 Categories (${catalogData.totalCount} Solutions)`}
                  </option>
                  {catalogData.categories.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {String(cat.orderNo).padStart(2, "0")}. {pickLang(cat, "name", lang)} ({cat._count?.solutions || 10})
                    </option>
                  ))}
                </select>
                {(selectedCategory !== "all" || searchTerm) && (
                  <button
                    type="button"
                    onClick={() => {
                      updateCategoryFilter("all");
                      handleSearchChange("");
                    }}
                    className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-accent)] text-xs font-semibold text-[var(--accent-primary)]"
                  >
                    {isHi ? "रीसेट" : "Reset"}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Fast Horizontal Category Selector Pills */}
          {viewMode !== "playbooks" && catalogData.categories.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
              <button
                type="button"
                onClick={() => updateCategoryFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 border transition-colors ${
                  selectedCategory === "all"
                    ? "btn-primary border-transparent"
                    : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)]"
                }`}
              >
                {isHi ? "सभी (50)" : "All 50 Categories"}
              </button>
              {catalogData.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateCategoryFilter(cat.slug)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 border transition-colors ${
                    selectedCategory === cat.slug
                      ? "btn-primary border-transparent"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)]"
                  }`}
                >
                  <DynamicIcon name={cat.icon} className="w-3.5 h-3.5" />
                  <span>
                    {String(cat.orderNo).padStart(2, "0")}. {pickLang(cat, "name", lang)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* LOADING SKELETON */}
        {loading && catalogData.items.length === 0 && viewMode !== "playbooks" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-56 rounded-3xl orbitex-card animate-pulse bg-[var(--bg-subtle)]/50" />
            ))}
          </div>
        )}

        {/* VIEW 1: 50 CATEGORIES PORTFOLIO VIEW */}
        {viewMode === "categories" && !(loading && catalogData.items.length === 0) && (
          <section className="space-y-6">
            {filteredCategories.length === 0 ? (
              <div className="p-12 text-center rounded-3xl orbitex-card space-y-3">
                <p className="font-display font-bold text-lg">
                  {isHi ? "कोई मिलान करने वाली कैटेगरी नहीं मिली" : "No categories matched your filter"}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    updateCategoryFilter("all");
                    handleSearchChange("");
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold btn-primary"
                >
                  {isHi ? "सभी 50 कैटेगरी दिखाएं" : "Show All 50 Categories"}
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="orbitex-card rounded-3xl p-6 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${TONE_CLASSES[cat.tone] || TONE_CLASSES.blue}`}>
                            <DynamicIcon name={cat.icon} className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wider orbitex-text-accent">
                              Category {String(cat.orderNo).padStart(2, "0")}
                            </div>
                            <Link
                              to={`/solutions/${cat.slug}`}
                              className="font-display font-bold text-lg text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                            >
                              {pickLang(cat, "name", lang)}
                            </Link>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[var(--bg-subtle)] border border-[var(--border-subtle)] shrink-0">
                          {cat.displayItems.length} {isHi ? "सिस्टम" : "Apps"}
                        </span>
                      </div>

                      {cat.descriptionEn && (
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                          {pickLang(cat, "description", lang)}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {cat.displayItems.map((it) => (
                          <Link
                            key={it.id}
                            to={`/solutions/${it.slug}`}
                            className="group px-3 py-2 rounded-xl bg-[var(--bg-subtle)]/70 hover:bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-center justify-between gap-2 transition-all"
                          >
                            <span className="text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate">
                              {pickLang(it, "name", lang)}
                            </span>
                            <ArrowRight className="w-3 h-3 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                      <Link
                        to={`/solutions/${cat.slug}`}
                        className="font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1"
                      >
                        <span>{isHi ? "कैटेगरी पेज खोलें" : "Open Category Showcase"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openDemoModal(bootstrap.products?.[0] || null)}
                        className="font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
                      >
                        {isHi ? "डेमो माँगें" : "Request Demo"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* VIEW 2: ALL 500 SOFTWARE CARDS DIRECTORY GRID */}
        {viewMode === "grid" && !(loading && catalogData.items.length === 0) && (
          <section className="space-y-6">
            {filteredItems.length === 0 ? (
              <div className="p-12 text-center rounded-3xl orbitex-card space-y-3">
                <p className="font-display font-bold text-lg">
                  {isHi ? "इस खोज के लिए कोई सॉफ्टवेयर नहीं मिला" : "No software items matched your search"}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    updateCategoryFilter("all");
                    handleSearchChange("");
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold btn-primary"
                >
                  {isHi ? "खोज साफ़ करें" : "Clear Filters"}
                </button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredItems.slice(0, visibleCount).map((sol) => (
                    <div
                      key={sol.id}
                      className="orbitex-card rounded-3xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex flex-col justify-between transition-all group"
                    >
                      <Link to={`/solutions/${sol.slug}`} className="block flex-1">
                        <div className="relative h-36 overflow-hidden bg-slate-950">
                          <img
                            src={resolveUploadUrl(sol.heroImage) || "/images/product-restaurantos.jpg"}
                            alt={pickLang(sol, "name", lang)}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                          <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            {sol.category && (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-950/75 text-sky-300 border border-white/15 backdrop-blur-md">
                                #{String(sol.category.orderNo).padStart(2, "0")} {pickLang(sol.category, "name", lang)}
                              </span>
                            )}
                            {sol.priorityRank && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500 text-white">
                                #{sol.priorityRank} Priority
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="p-5 space-y-2">
                          <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {pickLang(sol, "name", lang)}
                          </h3>
                          <p className="text-xs font-medium orbitex-text-accent line-clamp-1">
                            {pickLang(sol, "tagline", lang)}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                            {pickLang(sol, "summary", lang)}
                          </p>
                        </div>
                      </Link>

                      <div className="px-5 pb-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                        <Link
                          to={`/solutions/${sol.slug}`}
                          className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1"
                        >
                          <span>{isHi ? "विस्तृत पेज व प्लान्स" : "View Specs & Plans"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openDemoForCatalogItem(sol)}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl btn-secondary"
                        >
                          <MonitorPlay className="w-3.5 h-3.5" />
                          <span>{isHi ? "डेमो" : "Demo"}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {visibleCount < filteredItems.length && (
                  <div className="text-center pt-4">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold btn-secondary"
                    >
                      <Sparkles className="w-4 h-4 orbitex-text-accent" />
                      <span>
                        {isHi
                          ? `और दिखाएं (${visibleCount} / ${filteredItems.length})`
                          : `Load More Solutions (${visibleCount} of ${filteredItems.length})`}
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {/* VIEW 3: 12 INTERACTIVE INDUSTRY PLAYBOOKS (Original Curated Blueprints) */}
        {viewMode === "playbooks" && (
          <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_MEGA_GRID.map((sol, idx) => (
              <StaggerItem key={sol.id} index={idx}>
                <SpotlightCard className="h-full overflow-hidden flex flex-col justify-between group">
                  <Link to={`/solutions/${sol.id}`} className="block flex-1">
                    <div className="relative h-44 overflow-hidden bg-slate-950">
                      <img
                        src={INDUSTRY_IMAGES[sol.id] || "/images/service-automation.jpg"}
                        alt={isHi ? sol.labelHi : sol.labelEn}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-elevated)] via-slate-950/35 to-transparent" />
                      <div
                        className={`absolute bottom-3 left-4 w-10 h-10 rounded-xl border backdrop-blur-md flex items-center justify-center shadow-lg ${
                          TONE_CLASSES[sol.tone] || TONE_CLASSES.blue
                        }`}
                      >
                        <DynamicIcon name={sol.icon} className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h2 className="font-display font-bold text-xl group-hover:text-[var(--accent-primary)] transition-colors">
                        {isHi ? sol.labelHi : sol.labelEn}
                      </h2>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        <strong>{isHi ? "चुनौती:" : "Challenge:"}</strong> {isHi ? sol.painHi : sol.painEn}
                      </p>
                      <div className="px-3 py-2 rounded-xl orbitex-pill-accent text-xs font-semibold">
                        {isHi ? sol.stackHi : sol.stackEn}
                      </div>
                      <ul className="space-y-1.5 pt-1">
                        {(isHi ? sol.pointsHi : sol.pointsEn).map((pt, i) => (
                          <li key={i} className="text-xs sm:text-sm flex items-start gap-2 text-[var(--text-secondary)]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>

                  <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <Link to={`/solutions/${sol.id}`} className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1">
                      <span>{isHi ? "प्लेबुक खोलें" : "Open Industry Playbook"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openDemoModal(bootstrap.products?.[0] || null)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl btn-secondary"
                    >
                      {isHi ? "डेमो माँगें" : "Request Demo"}
                    </button>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}

        {/* REGULATORY ADVISORY & STEPS TO ENGAGE */}
        <section className="space-y-6">
          <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">
                {isHi ? "नियामक व सुरक्षा नोट: " : "Regulatory & Security Advisory: "}
              </strong>
              {isHi
                ? "बैंकिंग, पेमेंट गेटवे, लोन रिकवरी व क्रिप्टोकरेन्सी से जुड़े सॉफ्टवेयर में लागू नियामक, KYC व सुरक्षा अनुपालन की जाँच अनिवार्य होती है। ऑर्बिटेक्स इन सभी सिस्टम को चरणबद्ध और सुरक्षित आर्किटेक्चर के साथ तैयार करता है।"
                : "Products in Banking, Lending, Payments, or Cryptocurrency require verification of applicable financial regulations, KYC workflows, and strict security compliance prior to production launch."}
            </div>
          </div>

          <div className="rounded-3xl orbitex-glass p-6 sm:p-8 border border-[var(--border-subtle)] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
                  {isHi ? "प्रोजेक्ट शुरू करने के चरण" : "STEPS TO ENGAGE"}
                </span>
                <h2 className="font-display text-2xl font-bold mt-1">
                  {isHi ? "आइडिया से लाइव लॉन्च तक स्पष्ट 4-चरणीय प्रक्रिया" : "Clear 4-Step Engagement From Requirement to Launch"}
                </h2>
              </div>
              <Link to="/contact?tab=meeting" className="text-xs font-semibold orbitex-text-accent hover:underline inline-flex items-center gap-1">
                <span>{isHi ? "परामर्श कॉल बुक करें" : "Schedule Technical Call"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STEPS_TO_ENGAGE.map((st) => (
                <Link
                  key={st.num}
                  to={st.to}
                  className="p-5 rounded-2xl orbitex-card hover:border-[var(--border-accent)] space-y-2.5 transition-all group"
                >
                  <span
                    className="w-8 h-8 rounded-full text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm"
                    style={{ background: "var(--btn-grad)" }}
                  >
                    {st.num}
                  </span>
                  <h3 className="font-display font-bold text-sm group-hover:text-[var(--accent-primary)] transition-colors">
                    {isHi ? st.titleHi : st.titleEn}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isHi ? st.descHi : st.descEn}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
