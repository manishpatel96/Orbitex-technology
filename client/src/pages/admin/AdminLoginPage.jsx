import { useEffect, useState } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { Lock, ArrowRight, ShieldCheck, Eye, EyeOff, Database, Activity, KeyRound } from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { OrbitexLogo } from "../../components/common/OrbitexLogo";

export function AdminLoginPage() {
  const { user, setUser, authChecked } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [health, setHealth] = useState({ checked: false, ok: false, db: "checking" });

  useEffect(() => {
    api
      .get("/api/health")
      .then((res) => setHealth({ checked: true, ok: Boolean(res.data?.success), db: res.data?.database || "connected" }))
      .catch(() => setHealth({ checked: true, ok: false, db: "unreachable" }));
  }, []);

  if (authChecked && user) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      if (data.success) {
        setUser(data.user);
        navigate("/admin");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Left Enterprise Operations Console Brief */}
      <div className="hidden lg:flex lg:col-span-6 relative flex-col justify-between p-12 bg-[#061539] text-white border-r border-white/10 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 22%, rgba(29,78,216,0.28), transparent 45%), radial-gradient(circle at 82% 78%, rgba(249,115,22,0.2), transparent 46%), linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px"
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <OrbitexLogo />
          <span
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border ${
              health.ok
                ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                : "bg-slate-800/80 text-slate-300 border-white/10"
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${health.ok ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
            {health.checked ? `API ${health.ok ? "Online" : "Offline"} · DB ${health.db}` : "Checking API..."}
          </span>
        </div>

        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-sky-300 border border-sky-400/35 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
            <span>Orbitex Enterprise Control Plane</span>
          </div>
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            Unified CRM Pipeline, Content Governance & Security Console.
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Manage inbound leads, product demos, consultation schedules, bilingual CMS sections, internships, and audit trails from one centralized console.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: KeyRound, label: "Session Auth", value: "httpOnly JWT" },
              { icon: Database, label: "Storage", value: "MySQL + Prisma" },
              { icon: Activity, label: "Governance", value: "RBAC + Audit Log" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 space-y-1">
                  <Icon className="w-4 h-4 text-orange-400" />
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">{item.label}</div>
                  <div className="text-xs font-mono font-semibold text-white">{item.value}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400 flex items-center justify-between">
          <span>Orbitex Technologies Internal Operations</span>
          <Link to="/" className="text-sky-300 hover:underline">
            View Live Website →
          </Link>
        </div>
      </div>

      {/* Right Sign-In Card */}
      <div className="lg:col-span-6 flex items-center justify-center px-4 py-12 relative">
        <div className="w-full max-w-md space-y-7">
          <div className="lg:hidden flex items-center justify-between">
            <OrbitexLogo />
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold orbitex-pill-accent">
              <ShieldCheck className="w-3.5 h-3.5" />
              RBAC Auth
            </span>
          </div>

          <div className="rounded-3xl orbitex-glass p-7 sm:p-9 shadow-2xl border border-[var(--border-subtle)] space-y-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">Sign In to Console</h1>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5">
                Authenticate with your assigned Orbitex staff credentials.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[var(--text-secondary)]">
                  Work Email
                </label>
                <input
                  required
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@orbitextechnologies.com"
                  className="w-full px-4 py-3 rounded-xl orbitex-input text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[var(--text-secondary)]">
                  Password
                </label>
                <div className="relative">
                  <input
                    required
                    type={showPwd ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-4 pr-11 py-3 rounded-xl orbitex-input text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((p) => !p)}
                    className="absolute right-3 top-3 p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    aria-label={showPwd ? "Hide password" : "Show password"}
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-sm font-semibold btn-primary inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Lock className="w-4 h-4" />
                <span>{loading ? "Authenticating..." : "Sign In to Workspace"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
              <Link to="/" className="orbitex-text-accent hover:underline">
                ← Public Website
              </Link>
              <span className="text-[var(--text-muted)] font-mono">TLS / httpOnly Cookie</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
