import { useId } from "react";

/**
 * Official-style crisp vector WhatsApp mark (speech-bubble ring + symmetric curved handset).
 * - variant="glyph": clean monochrome mark using currentColor (ideal on green pills)
 * - variant="badge": official green circular WhatsApp emblem with crisp white mark
 */
export function WhatsAppIcon({ className = "w-5 h-5", variant = "glyph" }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `wa-grad-${uid}`;

  const bubblePath =
    "M16.2 3.5C9.57 3.5 4.2 8.87 4.2 15.5c0 2.13.56 4.2 1.62 6.02L4.1 27.8l6.43-1.68A11.93 11.93 0 0 0 16.2 27.5c6.63 0 12-5.37 12-12s-5.37-12-12-12zm0 21.8c-1.8 0-3.57-.48-5.11-1.4l-.37-.22-3.82 1 1.02-3.72-.24-.38A9.76 9.76 0 0 1 6.4 15.5c0-5.41 4.39-9.8 9.8-9.8s9.8 4.39 9.8 9.8-4.39 9.8-9.8 9.8z";

  const handsetPath =
    "M-2.7 -5.5 C-4.6 -5.5 -5.8 -4.0 -5.8 -2.3 C-5.8 1.2 -1.2 5.8 2.3 5.8 C4.0 5.8 5.5 4.6 5.5 2.7 C5.5 2.3 5.2 2.0 4.7 1.7 L2.8 0.8 C2.2 0.5 1.8 0.6 1.4 1.1 L0.8 1.8 C0.5 2.1 0.2 2.2 -0.2 2.0 C-1.1 1.5 -1.5 1.1 -2.0 0.2 C-2.2 -0.2 -2.1 -0.5 -1.8 -0.8 L-1.1 -1.4 C-0.6 -1.8 -0.5 -2.2 -0.8 -2.8 L-1.7 -4.7 C-2.0 -5.2 -2.3 -5.5 -2.7 -5.5 Z";

  if (variant === "badge") {
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#34E578" />
            <stop offset="52%" stopColor="#25D366" />
            <stop offset="100%" stopColor="#128C7E" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="18" r="17.5" fill={`url(#${gradId})`} />
        <g transform="translate(2, 2.2)">
          <path d={bubblePath} fill="#ffffff" fillRule="evenodd" />
          <path d={handsetPath} fill="#ffffff" transform="translate(16.2, 15.5) scale(1.12)" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d={bubblePath} fill="currentColor" fillRule="evenodd" />
      <path d={handsetPath} fill="currentColor" transform="translate(16.2, 15.5) scale(1.12)" />
    </svg>
  );
}
