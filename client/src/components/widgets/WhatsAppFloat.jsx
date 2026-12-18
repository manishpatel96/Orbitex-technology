import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";
import { WhatsAppIcon } from "../common/WhatsAppIcon";

export function WhatsAppFloat() {
  const { bootstrap, lang } = useApp();
  const settings = bootstrap.settings || {};
  const number = (settings.whatsapp_number || "917061399455").replace(/[^0-9]/g, "");
  const message = encodeURIComponent(
    settings.whatsapp_prefill ||
      `👋 Hello! Welcome to **Orbitex Technologies**.

We're glad you're here!

Looking for a professional website, custom software, mobile app, or a complete digital solution for your business?

We're here to turn your ideas into reality with innovative, reliable, and business-focused technology.

🚀 **Let's build something amazing together!**

How can we help you today?`
  );

  return (
    <motion.a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="group fixed bottom-[calc(0.875rem+env(safe-area-inset-bottom))] sm:bottom-5 left-3 sm:left-5 z-40 inline-flex items-center gap-2.5 p-1.5 sm:pl-1.5 sm:pr-4 sm:py-1.5 rounded-full bg-gradient-to-r from-[#128C7E] via-[#1da851] to-[#25D366] text-white border border-white/25 shadow-[0_12px_30px_rgba(18,140,126,0.38)] hover:shadow-[0_16px_36px_rgba(37,211,102,0.48)] transition-shadow"
    >
      {/* Subtle pulsing aura behind icon */}
      <span className="pointer-events-none absolute -inset-0.5 rounded-full bg-[#25D366]/25 blur-md opacity-70 group-hover:opacity-100 -z-10 transition-opacity" />

      <div className="relative w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
        <WhatsAppIcon variant="badge" className="w-8 h-8" />
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
      </div>

      <div className="hidden sm:flex flex-col text-left leading-tight">
        <span className="text-[13px] font-bold tracking-tight text-white">
          WhatsApp
        </span>
        <span className="text-[10px] font-medium text-emerald-50/90">
          {lang === "hi" ? "तुरंत चैट करें" : "Quick Chat"}
        </span>
      </div>
    </motion.a>
  );
}
