export function OrbitexLogo({ compact = false, showSolutionsTag = false, inverted = false }) {
  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      <div
        className={`relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0 ${
          inverted ? "bg-[#0b2358] border border-white/20" : "bg-[#07183b] border border-blue-500/25"
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-5 h-5 sm:w-6 sm:h-6" fill="none">
          {/* Split Corporate Blue + Orange Orbital Ring Emblem */}
          <path
            d="M18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30"
            stroke="#3B82F6"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M18 30C24.6274 30 30 24.6274 30 18C30 11.3726 24.6274 6 18 6"
            stroke="#F97316"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="3" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-display text-sm sm:text-base font-extrabold tracking-wider block ${
              inverted ? "text-white" : "text-[var(--text-primary)]"
            }`}
          >
            ORBITEX
          </span>
          {!compact && showSolutionsTag && (
            <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold tracking-wide bg-orange-500/15 text-orange-500 border border-orange-500/30">
              500+ Solutions
            </span>
          )}
        </div>
        {!compact && (
          <span
            className="text-[9px] sm:text-[10px] font-bold tracking-[0.16em] sm:tracking-[0.22em] uppercase"
            style={{ color: "var(--accent-primary)" }}
          >
            Technologies
          </span>
        )}
      </div>
    </div>
  );
}
