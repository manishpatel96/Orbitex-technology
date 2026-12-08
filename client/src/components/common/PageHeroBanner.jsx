import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Hero3DCanvas } from "./Hero3DCanvas";

/**
 * Theme-adaptive Editorial Page Hero Banner with 3D constellation particles,
 * staggered motion entrance, ambient aurora orbs, and animated browser showcase frame.
 */
export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = "Orbitex Enterprise Platform",
  badgeRight = null,
  children = null
}) {
  return (
    <section className="relative py-14 sm:py-18 orbitex-grid-bg text-[var(--text-primary)] overflow-hidden border-b border-[var(--border-subtle)]">
      {/* Subtle 3D Constellation Background synced to active theme */}
      <div className="pointer-events-none opacity-45" aria-hidden="true">
        <Hero3DCanvas />
      </div>

      {/* Animated ambient aurora orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[110px] animate-aurora"
        style={{ background: "rgba(var(--accent-rgb), 0.16)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 w-80 h-80 rounded-full blur-[110px] animate-aurora"
        style={{ background: "rgba(var(--accent2-rgb), 0.13)", animationDelay: "3s" }}
      />

      {/* Subtle Bottom Accent Shimmer Hairline */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-30%", "130%"] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute bottom-0 left-0 w-1/3 h-[2px] z-10"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.75), rgba(var(--accent2-rgb), 0.75), transparent)"
        }}
      />

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 relative z-10 ${
          image ? "grid lg:grid-cols-12 gap-8 lg:gap-10 items-center" : "max-w-4xl text-center space-y-4"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className={image ? "lg:col-span-7 space-y-4" : "space-y-4"}
        >
          {eyebrow && (
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border shadow-xs backdrop-blur-sm"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-accent)",
                color: "var(--accent-primary)"
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--accent-secondary)" }} />
              <span>{eyebrow}</span>
            </span>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            {title}
          </h1>
          {subtitle && (
            <p
              className={`text-base text-[var(--text-secondary)] leading-relaxed ${
                image ? "max-w-2xl" : "max-w-2xl mx-auto"
              }`}
            >
              {subtitle}
            </p>
          )}
          {children}
        </motion.div>

        {image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Soft Theme Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-[2rem] blur-xl opacity-55"
              style={{
                background:
                  "linear-gradient(135deg, rgba(var(--accent-rgb), 0.35), rgba(var(--accent2-rgb), 0.28))"
              }}
            />

            <div className="relative rounded-3xl overflow-hidden border border-[var(--border-accent)] orbitex-glass shadow-2xl">
              {/* Mini Window Header Bar */}
              <div className="px-4 py-2.5 border-b border-white/10 bg-[#07183b] flex items-center justify-between gap-2 text-slate-200">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] font-mono text-sky-300 truncate">
                  orbitex.enterprise
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>

              {/* Animated Visual Viewport */}
              <div className="relative h-52 sm:h-60 bg-slate-950 overflow-hidden group">
                <motion.img
                  src={image}
                  alt={imageAlt}
                  initial={{ scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050d24]/90 via-[#050d24]/25 to-transparent" />

                {/* Subtle Orbital Badge Overlay Top-Right */}
                <div className="pointer-events-none absolute top-3.5 right-3.5 w-9 h-9 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-dashed border-sky-400/50 animate-spin-slow" />
                  <div className="w-3 h-3 rounded-full bg-orange-400 shadow" />
                </div>

                {badgeRight && (
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <div className="px-3.5 py-1.5 rounded-full text-[11px] font-mono bg-[#061539]/90 border border-sky-400/35 text-white backdrop-blur-md shadow-lg truncate">
                      {badgeRight}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
