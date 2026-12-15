import { useEffect, useRef, useState } from "react";
import { Navigate, Outlet, NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Box,
  Layers,
  FolderKanban,
  FileText,
  BookOpen,
  Calendar,
  GraduationCap,
  MessageSquareQuote,
  Image as ImageIcon,
  Shield,
  BarChart3,
  Settings,
  LogOut,
  ExternalLink,
  UserCheck,
  Menu,
  X,
  Sun,
  Moon,
  Search
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { OrbitexLogo } from "../../components/common/OrbitexLogo";

const NAV_GROUPS = [
  {
    group: "Overview",
    items: [
      { to: "/admin", label: "Command Overview", icon: LayoutDashboard, end: true },
      { to: "/admin/analytics", label: "Analytics & Audience", icon: BarChart3, perms: ["analytics.view", "cms.manage"] }
    ]
  },
  {
    group: "Revenue & CRM",
    items: [
      { to: "/admin/leads", label: "Leads Pipeline", icon: Users, perms: ["leads.view", "leads.manage"] },
      { to: "/admin/customers", label: "Inquiries, Demos & Audits", icon: UserCheck, perms: ["leads.view", "leads.manage"] },
      { to: "/admin/meetings", label: "Consultations", icon: Calendar, perms: ["leads.view", "leads.manage"] }
    ]
  },
  {
    group: "Digital Catalog",
    items: [
      { to: "/admin/solutions", label: "500+ Solutions Hub", icon: Layers, perms: ["products.manage", "cms.manage"] },
      { to: "/admin/products", label: "SaaS Products", icon: Box, perms: ["products.manage", "cms.manage"] },
      { to: "/admin/services", label: "Services", icon: Briefcase, perms: ["cms.manage", "products.manage"] },
      { to: "/admin/portfolio", label: "Case Studies", icon: FolderKanban, perms: ["cms.manage", "products.manage"] }
    ]
  },
  {
    group: "Publishing & Talent",
    items: [
      { to: "/admin/pages", label: "CMS, Pricing & Team", icon: FileText, perms: ["cms.manage", "products.manage"] },
      { to: "/admin/blog", label: "Blog & SEO", icon: BookOpen, perms: ["blog.manage", "cms.manage"] },
      { to: "/admin/internships", label: "Internships", icon: GraduationCap, perms: ["internships.manage", "cms.manage", "leads.view"] },
      { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote, perms: ["cms.manage", "leads.manage"] },
      { to: "/admin/media", label: "Media Library", icon: ImageIcon, perms: ["cms.manage", "products.manage"] }
    ]
  },
  {
    group: "Governance",
    items: [
      { to: "/admin/users", label: "Users & RBAC", icon: Shield, perms: ["users.manage"] },
      { to: "/admin/settings", label: "Settings & Audit Trail", icon: Settings, perms: ["cms.manage", "settings.manage", "users.manage", "analytics.view"] }
    ]
  }
];

function userHasAnyPerm(user, perms) {
  if (!perms || perms.length === 0) return true;
  if (user?.role === "SUPER_ADMIN") return true;
  const set = new Set(user?.permissions || []);
  return perms.some((p) => set.has(p));
}

export function AdminLayout() {
  const { user, authChecked, logout, theme, toggleTheme, openCommandPalette } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const mainScrollRef = useRef(null);

  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") setSidebarOpen(false);
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-sm font-mono text-[var(--text-secondary)]">Verifying secure session...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  async function handleLogout() {
    await logout();
    navigate("/admin/login");
  }

  const allFlatItems = NAV_GROUPS.flatMap((g) => g.items);
  const currentItem =
    allFlatItems.find((i) => (i.end ? pathname === i.to : pathname.startsWith(i.to) && i.to !== "/admin")) ||
    allFlatItems[0];

  const initials = (user.name || "OT")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join("");

  return (
    <div className="h-[100dvh] w-full overflow-hidden flex bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Fixed Independent Corporate Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[min(17.5rem,85vw)] lg:w-68 h-full border-r border-white/10 bg-gradient-to-b from-[#051231] via-[#081b48] to-[#0c255e] text-white flex flex-col shrink-0 shadow-2xl transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between shrink-0 bg-[#040e27]/45">
          <Link to="/admin" className="flex items-center gap-2">
            <OrbitexLogo compact inverted />
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase bg-blue-500/20 text-sky-200 border border-sky-400/35">
              CRM
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 scrollbar-thin">
          {NAV_GROUPS.map((group) => {
            const visibleItems = group.items.filter((item) => userHasAnyPerm(user, item.perms));
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.group} className="space-y-1">
                <div className="px-3 text-[10px] font-mono uppercase tracking-widest text-sky-300/65 font-semibold">
                  {group.group}
                </div>
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-blue-600/95 via-blue-500/85 to-indigo-500/80 text-white font-semibold border border-sky-400/40 shadow-md shadow-blue-950/50"
                            : "text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? "text-orange-300" : "text-sky-300/75 group-hover:text-sky-200"
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </div>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0 shadow-[0_0_8px_rgba(251,146,60,0.8)]" />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2 shrink-0 bg-[#040e27]/45">
          <div className="px-3 py-2.5 rounded-xl bg-white/[0.07] border border-white/10 flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg text-white font-display font-bold text-xs flex items-center justify-center shrink-0 shadow-sm border border-white/15"
              style={{ background: "var(--btn-grad)" }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">{user.name}</div>
              <div className="text-[11px] font-mono text-orange-300 truncate">{user.roleLabel || user.role}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:text-rose-200 hover:bg-rose-500/15 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (Independent Vertical Viewport) */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <header className="h-16 px-4 sm:px-6 border-b border-[var(--border-subtle)] orbitex-glass flex items-center justify-between gap-4 shrink-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg btn-secondary"
              aria-label="Open navigation"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="truncate">
              <span className="text-[11px] font-mono uppercase tracking-wider orbitex-text-accent hidden sm:inline">
                Orbitex Console /{" "}
              </span>
              <span className="text-xs sm:text-sm font-display font-bold">
                {currentItem?.label || "Workspace"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs btn-secondary"
              title="Command Palette (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 orbitex-text-accent" />
              <span className="text-[var(--text-muted)]">Quick Jump</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-muted)]">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl btn-secondary"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold btn-secondary"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <div ref={mainScrollRef} className="flex-1 overflow-y-auto">
          <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
