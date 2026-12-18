import { motion } from "framer-motion";

const TONE_MAP = {
  blue: {
    bar: "from-blue-600 to-sky-400",
    badge: "bg-blue-500/15 text-blue-600 dark:text-sky-400 border-blue-500/25"
  },
  emerald: {
    bar: "from-emerald-600 to-teal-400",
    badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25"
  },
  orange: {
    bar: "from-orange-500 to-amber-400",
    badge: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/25"
  },
  indigo: {
    bar: "from-indigo-600 to-violet-400",
    badge: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/25"
  },
  rose: {
    bar: "from-rose-600 to-pink-400",
    badge: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25"
  }
};

export function AdminHeroHeader({ eyebrow, title, subtitle, icon: Icon, badge, actions }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-[#061539] via-[#0b2358] to-[#12367c] text-white border border-blue-400/20 shadow-[0_18px_50px_-16px_rgba(6,21,57,0.38)]"
    >
      <div
        className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-orange-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-1/4 w-48 h-48 rounded-full bg-sky-400/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          {Icon && (
            <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-md backdrop-blur-sm mt-0.5">
              <Icon className="w-5 h-5 text-orange-300" />
            </div>
          )}
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {eyebrow && (
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-sky-300">
                  {eyebrow}
                </span>
              )}
              {badge && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-[10px] font-semibold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{badge}</span>
                </span>
              )}
            </div>
            <h1 className="font-display text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight leading-snug">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-sky-100/80 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </motion.section>
  );
}

export function AdminMetricStrip({ items = [], colsClass = "grid-cols-2 lg:grid-cols-4" }) {
  if (!items.length) return null;
  return (
    <div className={`grid ${colsClass} gap-3.5`}>
      {items.map((item, idx) => {
        const tone = TONE_MAP[item.tone] || TONE_MAP.blue;
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
            whileHover={{ y: -3 }}
            onClick={item.onClick}
            className={`relative overflow-hidden p-4 rounded-2xl orbitex-card border border-[var(--border-subtle)] hover:border-[var(--border-accent)] shadow-xs hover:shadow-md transition-all ${
              item.onClick ? "cursor-pointer" : ""
            }`}
          >
            <div className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${tone.bar}`} />
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                {item.label}
              </span>
              {Icon && (
                <span className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${tone.badge}`}>
                  <Icon className="w-4 h-4" />
                </span>
              )}
            </div>
            <div className="font-display text-xl sm:text-2xl font-extrabold mt-1.5 text-[var(--text-primary)]">
              {item.value}
            </div>
            {item.sub && <div className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">{item.sub}</div>}
          </motion.div>
        );
      })}
    </div>
  );
}

export function AdminEmptyState({ icon: Icon, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="p-8 sm:p-10 rounded-3xl orbitex-card border border-dashed border-[var(--border-accent)]/60 text-center space-y-3 bg-gradient-to-b from-[var(--bg-elevated)] to-[var(--bg-subtle)]/35"
    >
      {Icon && (
        <div className="w-12 h-12 mx-auto rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-accent)] flex items-center justify-center shadow-sm">
          <Icon className="w-6 h-6 orbitex-text-accent" />
        </div>
      )}
      <div className="space-y-1 max-w-md mx-auto">
        <h3 className="font-display font-bold text-base text-[var(--text-primary)]">{title}</h3>
        {description && <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>}
      </div>
      {action && <div className="pt-1">{action}</div>}
    </motion.div>
  );
}

export function AdminAnimatedCard({ children, className = "", tone = "blue", delay = 0 }) {
  const toneCfg = TONE_MAP[tone] || TONE_MAP.blue;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay: Math.min(delay, 0.25) }}
      whileHover={{ y: -2 }}
      className={`relative overflow-hidden rounded-2xl orbitex-card border border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:shadow-lg transition-all ${className}`}
    >
      <div className={`h-[3px] w-full bg-gradient-to-r ${toneCfg.bar}`} />
      {children}
    </motion.div>
  );
}
