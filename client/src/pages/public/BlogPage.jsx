import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, Clock, ArrowRight, Share2 } from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { useToast } from "../../context/ToastContext";
import { pickLang } from "../../i18n";
import { SpotlightCard } from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";
import { getBlogImage } from "../../lib/mediaMap";

export function BlogPage() {
  const { slug } = useParams();
  const { lang } = useApp();
  const { toast } = useToast();
  const isHi = lang === "hi";
  const [data, setData] = useState({ categories: [], posts: [] });
  const [selectedCat, setSelectedCat] = useState("all");
  const [search, setSearch] = useState("");
  const [singlePost, setSinglePost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    if (slug) {
      api
        .get(`/api/public/blog/${slug}`)
        .then((res) => {
          if (!cancelled) setSinglePost(res.data.data);
        })
        .catch(() => {
          if (!cancelled) setSinglePost(null);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
      return () => {
        cancelled = true;
      };
    }

    const timer = setTimeout(() => {
      api
        .get("/api/public/blog", {
          params: {
            category: selectedCat,
            ...(search ? { q: search } : {})
          }
        })
        .then((res) => {
          if (!cancelled) setData(res.data.data || { categories: [], posts: [] });
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [slug, selectedCat, search]);

  if (slug) {
    if (!loading && !singlePost) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold">Article not found</h1>
          <Link to="/blog" className="orbitex-text-accent hover:underline">
            Back to Blog
          </Link>
        </div>
      );
    }

    return (
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <Link to="/blog" className="text-xs font-semibold orbitex-text-accent hover:underline">
          ← {isHi ? "सभी लेख देखें" : "Back to Insights"}
        </Link>

        {singlePost && (
          <>
            <div className="rounded-3xl overflow-hidden orbitex-card">
              <img src={getBlogImage(singlePost)} alt={pickLang(singlePost, "title", lang)} className="w-full h-64 object-cover" />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
                <span className="px-2.5 py-1 rounded-full orbitex-pill-accent font-semibold">
                  {pickLang(singlePost.category, "name", lang)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {singlePost.readMinutes} min read
                </span>
                <span>By {singlePost.authorName}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    toast.success("Article link copied to clipboard");
                  }}
                  className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-lg btn-secondary text-[11px]"
                >
                  <Share2 className="w-3 h-3 orbitex-text-accent" />
                  <span>{isHi ? "लिंक कॉपी करें" : "Copy Link"}</span>
                </button>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                {pickLang(singlePost, "title", lang)}
              </h1>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--accent-primary)] pl-4">
                {pickLang(singlePost, "excerpt", lang)}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl orbitex-card space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
              {pickLang(singlePost, "content", lang)}
            </div>

            <div className="flex flex-wrap gap-2">
              {(singlePost.tagsJson || []).map((tag, i) => (
                <span key={i} className="px-3 py-1 rounded-full text-xs bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                  #{tag}
                </span>
              ))}
            </div>
          </>
        )}
      </article>
    );
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow={isHi ? "ऑर्बिटेक्स ब्लॉग और ज्ञान" : "Orbitex Insights & Guides"}
        title={isHi ? "टेक्नोलॉजी और बिज़नेस ग्रोथ पर व्यावहारिक लेख" : "Technology & Business Growth Playbooks"}
        subtitle={
          isHi
            ? "स्वचालन, SaaS और स्थानीय डिजिटल विकास के लिए व्यावहारिक इंजीनियरिंग और व्यावसायिक गाइड।"
            : "Practical software engineering blueprints, automation frameworks, and growth checklists."
        }
        image="/images/service-growth.jpg"
        imageAlt="Orbitex Insights & Growth Playbooks"
        badgeRight="Engineering · Growth · Operations"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold ${
                selectedCat === "all" ? "btn-primary" : "orbitex-card text-[var(--text-secondary)]"
              }`}
            >
              {isHi ? "सभी विषय" : "All Topics"}
            </button>
            {data.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold ${
                  selectedCat === cat.slug ? "btn-primary" : "orbitex-card text-[var(--text-secondary)]"
                }`}
              >
                {pickLang(cat, "name", lang)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isHi ? "लेख खोजें..." : "Search articles..."}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl orbitex-card text-sm focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
        {data.posts.map((post) => (
          <SpotlightCard key={post.id} className="overflow-hidden">
            <Link to={`/blog/${post.slug}`} className="h-full flex flex-col justify-between group">
              <div>
                <div className="relative h-44 overflow-hidden bg-slate-950">
                  <img
                    src={getBlogImage(post)}
                    alt={pickLang(post, "title", lang)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-elevated)] via-slate-950/30 to-transparent" />
                </div>
                <div className="p-6 pb-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-full orbitex-pill-accent font-semibold">
                      {pickLang(post.category, "name", lang)}
                    </span>
                    <span className="text-[var(--text-muted)]">{post.readMinutes} min</span>
                  </div>
                  <h2 className="font-display font-bold text-xl group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                    {pickLang(post, "title", lang)}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pickLang(post, "excerpt", lang)}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="text-[var(--text-muted)]">{post.authorName}</span>
                <span className="font-semibold orbitex-text-accent inline-flex items-center gap-1">
                  {isHi ? "पढ़ें" : "Read Article"} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </SpotlightCard>
        ))}
        </div>
      </div>
    </div>
  );
}
