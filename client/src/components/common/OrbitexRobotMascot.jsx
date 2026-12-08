import { useId } from "react";
import { motion } from "framer-motion";

/**
 * Corporate 3D Animated SVG Mascot for Orbitex AI Assistant.
 * - Glossy pearl-white 3D chassis with royal-blue over-ear headphones
 * - Deep-navy visor with blinking happy arched cyan-blue eyes & smile
 * - Split Corporate Blue + Orange orbital "O" chest badge
 * - Subtle hover float, eye blink cadence, waving arm + energetic orange sparks
 */
export default function OrbitexRobotMascot({
  size = "md",
  variant = "full",
  waving = true,
  thinking = false,
  className = ""
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");

  const dims =
    variant === "head"
      ? {
          xs: "w-9 h-9",
          sm: "w-11 h-11",
          md: "w-14 h-14",
          lg: "w-20 h-20"
        }[size] || "w-11 h-11"
      : {
          sm: "w-14 h-14",
          md: "w-24 h-24",
          lg: "w-36 h-36"
        }[size] || "w-24 h-24";

  const headShellId = `orb-head-${uid}`;
  const visorId = `orb-visor-${uid}`;
  const phoneId = `orb-phone-${uid}`;
  const bodyId = `orb-body-${uid}`;
  const eyeGlowId = `orb-eye-${uid}`;

  if (variant === "head") {
    return (
      <motion.div
        className={`relative inline-flex items-center justify-center select-none ${dims} ${className}`}
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 120 116" className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(7,24,59,0.28)]">
          <defs>
            <radialGradient id={headShellId} cx="36%" cy="24%" r="72%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="58%" stopColor="#eef4ff" />
              <stop offset="100%" stopColor="#bfd2f3" />
            </radialGradient>
            <linearGradient id={visorId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#081a42" />
              <stop offset="55%" stopColor="#04102b" />
              <stop offset="100%" stopColor="#0b2863" />
            </linearGradient>
            <linearGradient id={phoneId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#0b2256" />
            </linearGradient>
            <filter id={eyeGlowId} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="2.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle ambient torso peek */}
          <path
            d="M36 92 C36 82 84 82 84 92 L88 109 C74 114 46 114 32 109 Z"
            fill={`url(#${bodyId})`}
          />
          <defs>
            <linearGradient id={bodyId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#c7d8f7" />
            </linearGradient>
          </defs>

          {/* Royal blue headphone arch */}
          <path
            d="M21 56 C21 20 99 20 99 56"
            fill="none"
            stroke={`url(#${phoneId})`}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M25 49 C29 21 91 21 95 49"
            fill="none"
            stroke="#93c5fd"
            strokeOpacity="0.65"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Top crown cyan indicator glow */}
          <ellipse cx="60" cy="18" rx="9" ry="3.2" fill="#38bdf8" opacity="0.9" />

          {/* Left & Right Ear Cups */}
          <rect x="11" y="42" width="15" height="31" rx="7.5" fill={`url(#${phoneId})`} stroke="#0a1f44" strokeWidth="1.5" />
          <rect x="14" y="48" width="4" height="19" rx="2" fill="#60a5fa" opacity="0.85" />
          <rect x="94" y="42" width="15" height="31" rx="7.5" fill={`url(#${phoneId})`} stroke="#0a1f44" strokeWidth="1.5" />
          <rect x="102" y="48" width="4" height="19" rx="2" fill="#60a5fa" opacity="0.85" />

          {/* Glossy White Robot Head */}
          <rect
            x="23"
            y="24"
            width="74"
            height="62"
            rx="28"
            fill={`url(#${headShellId})`}
            stroke="#dbeafe"
            strokeWidth="1.4"
          />
          {/* Top specular shine */}
          <ellipse cx="47" cy="31" rx="14" ry="4" fill="#ffffff" opacity="0.92" />

          {/* Deep Navy Visor */}
          <rect
            x="31"
            y="34"
            width="58"
            height="41"
            rx="18"
            fill={`url(#${visorId})`}
            stroke="#2563eb"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />

          {/* Happy arched glowing cyan eyes (with periodic blink) */}
          <motion.g
            filter={`url(#${eyeGlowId})`}
            animate={
              thinking
                ? { opacity: [1, 0.55, 1] }
                : { scaleY: [1, 1, 0.14, 1, 1] }
            }
            transition={{
              duration: thinking ? 1.1 : 4.4,
              repeat: Infinity,
              times: thinking ? [0, 0.5, 1] : [0, 0.46, 0.5, 0.54, 1]
            }}
            style={{ originX: "60px", originY: "52px" }}
          >
            <path
              d="M40 53 C42.5 45.5 51.5 45.5 54 53"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              d="M66 53 C68.5 45.5 77.5 45.5 80 53"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Warm friendly smile */}
          <path
            d="M52 61 Q60 67.5 68 61"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.92"
          />

          {/* Chin subtle chest peek with split ring hint */}
          <circle cx="60" cy="99" r="6" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
          <path d="M60 93 A6 6 0 0 1 60 105" fill="none" stroke="#f97316" strokeWidth="2.4" />
        </svg>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${dims} ${className}`}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Soft ambient blue halo behind full mascot */}
      <motion.div
        className="absolute inset-3 rounded-full bg-blue-500/20 blur-xl pointer-events-none"
        animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.45, 0.78, 0.45] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg
        viewBox="0 0 180 176"
        className="relative w-full h-full overflow-visible drop-shadow-[0_14px_26px_rgba(11,34,80,0.22)]"
      >
        <defs>
          <radialGradient id={headShellId} cx="35%" cy="22%" r="74%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="56%" stopColor="#eef4ff" />
            <stop offset="100%" stopColor="#bdd1f2" />
          </radialGradient>
          <linearGradient id={visorId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#07183d" />
            <stop offset="55%" stopColor="#030d24" />
            <stop offset="100%" stopColor="#0d2c6e" />
          </linearGradient>
          <linearGradient id={phoneId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="48%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#0a1f4a" />
          </linearGradient>
          <radialGradient id={bodyId} cx="38%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#eaf1ff" />
            <stop offset="100%" stopColor="#bdd0f0" />
          </radialGradient>
          <filter id={eyeGlowId} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Orange energy spark lines next to raised gesture hand */}
        {waving && (
          <motion.g
            animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "22px", originY: "110px" }}
          >
            <line x1="8" y1="96" x2="18" y2="101" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="6" y1="109" x2="17" y2="109" stroke="#fb923c" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="9" y1="121" x2="19" y2="117" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" />
          </motion.g>
        )}

        {/* Right arm (robot's left side) */}
        <path
          d="M134 118 C150 124 156 144 148 160"
          fill="none"
          stroke={`url(#${bodyId})`}
          strokeWidth="15"
          strokeLinecap="round"
        />
        <circle cx="146" cy="158" r="8.5" fill="#1e3a8a" />
        <circle cx="146" cy="158" r="6.2" fill="#f8fbff" />

        {/* Torso / Upper Body */}
        <path
          d="M57 109 C57 98 131 98 131 109 L136 164 C118 171 70 171 52 164 Z"
          fill={`url(#${bodyId})`}
          stroke="#dbeafe"
          strokeWidth="1.5"
        />
        {/* Dark shoulder/collar mechanical joints */}
        <ellipse cx="94" cy="107" rx="23" ry="6.5" fill="#0b2250" />

        {/* Split Blue + Orange Orbitex "O" emblem on chest */}
        <g transform="translate(94, 136)">
          <circle cx="0" cy="0" r="15.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
          {/* Left Blue Arc */}
          <path
            d="M -1.5 -10.5 A 10.5 10.5 0 0 0 -1.5 10.5"
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          {/* Right Orange Arc */}
          <path
            d="M 1.5 -10.5 A 10.5 10.5 0 0 1 1.5 10.5"
            fill="none"
            stroke="#f97316"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
        </g>

        {/* Left waving / welcoming arm (robot's right side) */}
        <motion.g
          animate={waving ? { rotate: [0, -10, 6, -8, 0] } : {}}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
          style={{ originX: "60px", originY: "128px" }}
        >
          {/* Upper arm + forearm welcoming palm */}
          <path
            d="M60 124 C45 130 37 125 27 116"
            fill="none"
            stroke="#0b2250"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M60 124 C45 130 37 125 29 117"
            fill="none"
            stroke={`url(#${bodyId})`}
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          {/* Welcoming open gloved hand */}
          <ellipse cx="22" cy="113" rx="10.5" ry="6.8" transform="rotate(-14 22 113)" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <path d="M13 111 Q21 116 30 112" fill="none" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round" />
        </motion.g>

        {/* Head Assembly (tilts subtly while thinking or alive) */}
        <motion.g
          animate={thinking ? { rotate: [-2.5, 2.5, -2.5] } : { rotate: [0, 1.5, 0, -1.5, 0] }}
          transition={{ duration: thinking ? 1.5 : 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "94px", originY: "66px" }}
        >
          {/* Royal Blue Over-Ear Headphone Arch */}
          <path
            d="M39 64 C39 14 149 14 149 64"
            fill="none"
            stroke={`url(#${phoneId})`}
            strokeWidth="12.5"
            strokeLinecap="round"
          />
          {/* Glossy highlight strip on headphone arch */}
          <path
            d="M46 53 C53 19 135 19 142 53"
            fill="none"
            stroke="#93c5fd"
            strokeOpacity="0.6"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Glowing cyan power strip on crown */}
          <ellipse cx="94" cy="21" rx="13" ry="3.5" fill="#38bdf8" opacity="0.92" />

          {/* Left Ear Cup */}
          <rect x="27" y="45" width="19" height="40" rx="9" fill={`url(#${phoneId})`} stroke="#081a42" strokeWidth="1.8" />
          <rect x="30.5" y="53" width="4.5" height="24" rx="2.2" fill="#38bdf8" opacity="0.9" />
          {/* Right Ear Cup */}
          <rect x="142" y="45" width="19" height="40" rx="9" fill={`url(#${phoneId})`} stroke="#081a42" strokeWidth="1.8" />
          <rect x="153" y="53" width="4.5" height="24" rx="2.2" fill="#38bdf8" opacity="0.9" />

          {/* Glossy Pearl-White 3D Head Shell */}
          <rect
            x="43"
            y="28"
            width="102"
            height="79"
            rx="36"
            fill={`url(#${headShellId})`}
            stroke="#dbeafe"
            strokeWidth="1.6"
          />
          {/* Top-left bright specular reflection */}
          <ellipse cx="72" cy="36" rx="18" ry="5" fill="#ffffff" opacity="0.92" />

          {/* Deep Navy Recessed Visor */}
          <rect
            x="53"
            y="40"
            width="82"
            height="54"
            rx="22"
            fill={`url(#${visorId})`}
            stroke="#2563eb"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />
          {/* Visor inner glossy curve */}
          <path
            d="M64 45 Q94 42 124 45"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Glowing Cyan Happy Eyes or Animated Thinking Dots */}
          {thinking ? (
            <g filter={`url(#${eyeGlowId})`}>
              {[0, 1, 2].map((idx) => (
                <motion.circle
                  key={idx}
                  cx={76 + idx * 18}
                  cy={65}
                  r={4.2}
                  fill="#38bdf8"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.82, 1.22, 0.82] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: idx * 0.16 }}
                />
              ))}
            </g>
          ) : (
            <motion.g
              filter={`url(#${eyeGlowId})`}
              animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
              transition={{
                duration: 4.3,
                repeat: Infinity,
                times: [0, 0.45, 0.49, 0.53, 1]
              }}
              style={{ originX: "94px", originY: "63px" }}
            >
              {/* Left Happy Arched Eye */}
              <path
                d="M66 66 C70 55 83 55 87 66"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
              {/* Right Happy Arched Eye */}
              <path
                d="M101 66 C105 55 118 55 122 66"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
            </motion.g>
          )}

          {/* Friendly arched cyan smile */}
          <path
            d="M84 77 Q94 85 104 77"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.95"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}
