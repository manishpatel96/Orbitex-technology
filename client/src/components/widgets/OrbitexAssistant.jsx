import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  PhoneCall,
  Sparkles,
  Rocket,
  Globe,
  Wallet,
  Calendar,
  Play,
  ChevronRight,
  ChevronUp,
  RotateCcw,
  ArrowUpRight
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import api from "../../lib/api";
import OrbitexRobotMascot from "../common/OrbitexRobotMascot";

const QUICK_ACTIONS = {
  en: [
    {
      label: "What does Orbitex build?",
      icon: Globe,
      badgeBg: "bg-[#1d4ed8]",
      type: "faq",
      key: "services",
      q: "What does Orbitex build?"
    },
    {
      label: "Tell me about SaaS products",
      icon: Rocket,
      badgeBg: "bg-[#7c3aed]",
      type: "faq",
      key: "products",
      q: "Tell me about SaaS products"
    },
    {
      label: "How much does a website cost?",
      icon: Wallet,
      badgeBg: "bg-[#f97316]",
      type: "faq",
      key: "pricing",
      q: "How much does a website cost?"
    },
    {
      label: "Book a consultation",
      icon: Calendar,
      badgeBg: "bg-[#10b981]",
      type: "faq",
      key: "meeting",
      q: "Book a consultation"
    },
    {
      label: "Book SaaS Demo",
      icon: Play,
      badgeBg: "bg-[#6d28d9]",
      type: "demo"
    },
    {
      label: "Request Callback",
      icon: PhoneCall,
      badgeBg: "bg-[#0891b2]",
      type: "callback"
    }
  ],
  hi: [
    {
      label: "ऑर्बिटेक्स क्या सेवाएँ देता है?",
      icon: Globe,
      badgeBg: "bg-[#1d4ed8]",
      type: "faq",
      key: "services",
      q: "ऑर्बिटेक्स क्या सेवाएँ देता है?"
    },
    {
      label: "SaaS प्रोडक्ट्स की जानकारी",
      icon: Rocket,
      badgeBg: "bg-[#7c3aed]",
      type: "faq",
      key: "products",
      q: "SaaS प्रोडक्ट्स की जानकारी"
    },
    {
      label: "वेबसाइट की लागत कितनी है?",
      icon: Wallet,
      badgeBg: "bg-[#f97316]",
      type: "faq",
      key: "pricing",
      q: "वेबसाइट की लागत कितनी है?"
    },
    {
      label: "परामर्श बुक करें",
      icon: Calendar,
      badgeBg: "bg-[#10b981]",
      type: "faq",
      key: "meeting",
      q: "परामर्श बुक करें"
    },
    {
      label: "SaaS डेमो बुक करें",
      icon: Play,
      badgeBg: "bg-[#6d28d9]",
      type: "demo"
    },
    {
      label: "कॉलबैक अनुरोध करें",
      icon: PhoneCall,
      badgeBg: "bg-[#0891b2]",
      type: "callback"
    }
  ]
};

const CHAT_PARTICLES = [
  { id: 1, x: "14%", y: "18%", size: 4, color: "bg-blue-500/20", dur: 7 },
  { id: 2, x: "86%", y: "24%", size: 5, color: "bg-orange-400/25", dur: 8.5 },
  { id: 3, x: "26%", y: "58%", size: 3, color: "bg-sky-400/25", dur: 6.5 },
  { id: 4, x: "78%", y: "72%", size: 4, color: "bg-blue-600/20", dur: 9 }
];

function TypewriterMessage({ text, onUpdate }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let idx = 0;
    const step = text.length > 140 ? 4 : 2;
    const timer = setInterval(() => {
      idx += step;
      if (idx >= text.length) {
        setDisplayed(text);
        clearInterval(timer);
      } else {
        setDisplayed(text.slice(0, idx));
      }
      if (onUpdate) onUpdate();
    }, 14);
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayed}</span>;
}

function buildOfflineReply(text, lang, bootstrap) {
  const lower = text.toLowerCase();
  const products = bootstrap?.products || [];
  const plans = bootstrap?.pricingPlans || [];
  const services = bootstrap?.services || [];

  const matchedProd = products.find(
    (p) => lower.includes(p.slug) || lower.includes((p.nameEn || "").toLowerCase())
  );
  if (matchedProd) {
    return {
      reply:
        lang === "hi"
          ? `${matchedProd.nameHi || matchedProd.nameEn} — ${matchedProd.taglineHi || matchedProd.taglineEn}\n• कीमत: ${matchedProd.pricingSummary || "मासिक / कस्टम प्लान"}`
          : `${matchedProd.nameEn} — ${matchedProd.taglineEn}\n• Pricing: ${matchedProd.pricingSummary || "Monthly / Custom Plan"}`,
      links: [
        { label: `Open ${matchedProd.nameEn}`, to: `/products/${matchedProd.slug}` },
        { label: "Book Live Demo", action: "demo", productSlug: matchedProd.slug }
      ]
    };
  }

  if (lower.includes("cost") || lower.includes("price") || lower.includes("pricing") || lower.includes("लागत")) {
    const summary = plans.length
      ? plans.map((p) => `• ${lang === "hi" ? p.nameHi : p.nameEn}: ${lang === "hi" ? p.priceDisplayHi : p.priceDisplayEn}`).join("\n")
      : "• Business Launch: ₹14,999\n• Growth Platform + Admin CMS: ₹29,999\n• Industry SaaS: ₹1,299 – ₹1,999/mo";
    return {
      reply:
        lang === "hi"
          ? `ऑर्बिटेक्स के पारदर्शी पैकेज:\n${summary}`
          : `Transparent Orbitex pricing plans:\n${summary}`,
      links: [{ label: lang === "hi" ? "प्राइसिंग देखें" : "View Pricing & Estimator", to: "/pricing" }]
    };
  }

  if (lower.includes("saas") || lower.includes("product") || lower.includes("प्रोडक्ट")) {
    const names = products.map((p) => p.nameEn).join(", ") || "RestaurantOS, SalonOS, Garage Pro, CoachingOS";
    return {
      reply:
        lang === "hi"
          ? `हमारे प्रमुख तैयार SaaS प्रोडक्ट्स: ${names}। आप नीचे से लाइव डेमो बुक कर सकते हैं।`
          : `Our flagship ready-to-deploy SaaS suites are: ${names}. Tap 'Book SaaS Demo' below to explore one live.`,
      links: [{ label: lang === "hi" ? "सभी प्रोडक्ट्स देखें" : "Explore SaaS Suite", to: "/products" }]
    };
  }

  if (lower.includes("service") || lower.includes("build") || lower.includes("सेवा")) {
    const names = services.map((s) => (lang === "hi" ? s.titleHi : s.titleEn)).join(", ") || "Web Development, Custom SaaS, Business Automation, Mobile Apps";
    return {
      reply:
        lang === "hi"
          ? `हमारी प्रमुख सेवाएँ: ${names} और 22 विशेष तकनीकी क्षमताएँ।`
          : `Orbitex delivers engineering across ${names} plus 22 specialized web, mobile, and API capabilities.`,
      links: [{ label: lang === "hi" ? "सभी सेवाएँ" : "All 22 Capabilities", to: "/services" }]
    };
  }

  return {
    reply:
      lang === "hi"
        ? "हम वेबसाइट्स, 22 विशेष सॉफ्टवेयर सेवाएँ, SaaS प्रोडक्ट्स (RestaurantOS, SalonOS, Garage Pro, CoachingOS) और CRM ऑटोमेशन प्रदान करते हैं। कॉलबैक के लिए नीचे क्लिक करें।"
        : "I can answer questions about our 22 services, 12 industry playbooks, SaaS suites (RestaurantOS, SalonOS, Garage Pro, CoachingOS), pricing, internships, or book a callback!",
    links: [{ label: lang === "hi" ? "कॉलबैक अनुरोध" : "Request Callback", action: "callback" }]
  };
}

export function OrbitexAssistant() {
  const { lang, bootstrap, openDemoModal } = useApp();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [contextTopic, setContextTopic] = useState(null);
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadSent, setLeadSent] = useState(false);
  const endRef = useRef(null);

  const actions = QUICK_ACTIONS[lang] || QUICK_ACTIONS.en;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, showCallbackForm, showQuickMenu, isTyping]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;
    setMessages((prev) => [...prev, { from: "user", text: trimmed, id: Date.now() }]);
    setInput("");
    setShowQuickMenu(false);
    setIsTyping(true);

    try {
      const { data } = await api.post("/api/public/assistant", {
        message: trimmed,
        lang,
        contextTopic
      });
      const resData = data?.data;
      if (resData?.topic) setContextTopic(resData.topic);

      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: resData?.reply || buildOfflineReply(trimmed, lang, bootstrap).reply,
          links: resData?.links || [],
          suggestedFollowUps: resData?.suggestedFollowUps || [],
          demoProductSlug: resData?.demoProductSlug || null,
          animate: true,
          id: Date.now() + 1
        }
      ]);
    } catch {
      const fallback = buildOfflineReply(trimmed, lang, bootstrap);
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: fallback.reply,
          links: fallback.links || [],
          suggestedFollowUps: [],
          animate: true,
          id: Date.now() + 1
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleLinkAction = (link, fallbackSlug = null) => {
    if (link.action === "demo") {
      const targetSlug = link.productSlug || fallbackSlug;
      const found = (bootstrap?.products || []).find((p) => p.slug === targetSlug);
      openDemoModal(found || { name: "Orbitex SaaS Platform", category: "Enterprise Suite" });
      return;
    }
    if (link.action === "callback") {
      setLeadSent(false);
      setShowCallbackForm(true);
      return;
    }
    if (link.to) {
      navigate(link.to);
    }
  };

  const handleQuickAction = (action) => {
    setShowQuickMenu(false);
    if (action.type === "faq") {
      sendMessage(action.q);
    } else if (action.type === "demo") {
      openDemoModal(bootstrap?.products?.[0] || null);
    } else if (action.type === "callback") {
      setLeadSent(false);
      setShowCallbackForm((v) => !v);
    }
  };

  const submitCallback = async (e) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;
    try {
      await api.post("/api/public/leads", {
        name: leadName.trim(),
        phone: leadPhone.trim(),
        service: "Assistant Callback Request",
        source: "CHATBOT",
        message: "Requested quick callback from Orbitex AI Robot Assistant"
      });
      setLeadSent(true);
      setShowCallbackForm(false);
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          animate: true,
          id: Date.now(),
          text:
            lang === "hi"
              ? `धन्यवाद ${leadName}! हमारी टीम जल्द ही ${leadPhone} पर कॉल करेगी।`
              : `Thank you, ${leadName}! Our engineering coordinator has logged your request and will call ${leadPhone} shortly.`
        }
      ]);
      setLeadName("");
      setLeadPhone("");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          animate: true,
          id: Date.now(),
          text:
            lang === "hi"
              ? "माफ़ कीजिए, अनुरोध भेजने में समस्या हुई। कृपया Contact पेज का उपयोग करें।"
              : "Could not reach our server right now. Please try the Contact page form."
        }
      ]);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setContextTopic(null);
    setShowCallbackForm(false);
    setShowQuickMenu(false);
    setLeadSent(false);
    setIsTyping(false);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] sm:bottom-[86px] right-3 sm:right-5 z-50 w-[calc(100vw-1.5rem)] sm:w-[408px] rounded-[26px] p-[1.5px] bg-gradient-to-br from-blue-500/60 via-sky-300/45 to-orange-400/55 shadow-[0_24px_70px_rgba(7,24,59,0.28)]"
          >
            <div className="rounded-[24.5px] overflow-hidden bg-white flex flex-col max-h-[min(76dvh,640px)]">
              {/* Deep Navy Corporate Header with Energetic Orange Corner Swoop */}
              <div className="relative overflow-hidden bg-gradient-to-r from-[#061539] via-[#0b2358] to-[#12367c] px-4 py-3 text-white flex items-center justify-between">
                {/* Ambient blue sheen top edge */}
                <div className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-sky-300 to-transparent opacity-80" />

                {/* Top-right Corporate Orange Swoop Curve */}
                <svg
                  viewBox="0 0 180 86"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute top-0 right-0 h-full w-32"
                  aria-hidden="true"
                >
                  <path
                    d="M65,86 C110,76 135,55 180,32 L180,86 Z"
                    fill="#f97316"
                  />
                  <path
                    d="M95,86 C132,74 152,58 180,45 L180,86 Z"
                    fill="#fb923c"
                    opacity="0.85"
                  />
                </svg>

                <div className="relative z-10 flex items-center gap-3 min-w-0">
                  <OrbitexRobotMascot
                    variant="head"
                    size="md"
                    thinking={isTyping}
                    className="shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-display font-bold text-[17px] leading-tight tracking-tight">
                      <span>Orbitex</span>
                      <span className="text-[#fb923c]">AI</span>
                      <span>Guide</span>
                      <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    </div>
                    <p className="text-[11px] text-sky-100/80 truncate mt-0.5">
                      {lang === "hi"
                        ? "3D AI असिस्टेंट • त्वरित सहायता"
                        : "3D AI Assistant • Instant Help"}
                    </p>
                    <div className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#041230]/75 border border-emerald-400/25 text-[10.5px] font-medium text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Online</span>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 flex items-center gap-1.5">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={resetChat}
                      title={lang === "hi" ? "चैट रीसेट करें" : "Reset conversation"}
                      aria-label="Reset conversation"
                      className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                  <span className="h-6 w-[1px] bg-white/15 mx-0.5" />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close assistant"
                    className="p-1.5 rounded-lg text-white/85 hover:text-white hover:bg-white/15 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Light Corporate SaaS Canvas */}
              <div className="relative flex-1 overflow-y-auto px-3.5 pt-3.5 pb-2.5 bg-gradient-to-b from-white via-[#f5f8ff] to-[#ebf2ff] space-y-3">
                {/* Subtle animated background particles */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  {CHAT_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      className={`absolute rounded-full ${p.color}`}
                      style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
                      animate={{ y: [0, -10, 0], opacity: [0.25, 0.7, 0.25] }}
                      transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut" }}
                    />
                  ))}
                </div>

                {/* Hero Standing 3D Mascot + Greeting Bubble Strip (Welcome Screen Only) */}
                {messages.length === 0 && (
                  <div className="relative z-10 flex items-start justify-between gap-2 pt-0.5">
                    <div className="flex items-start gap-2 flex-1 min-w-0 pt-2">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-sm flex items-center justify-center shrink-0">
                        <OrbitexRobotMascot variant="head" size="xs" thinking={isTyping} />
                      </div>
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-[12.5px] leading-snug text-slate-600 border border-slate-200/80 shadow-[0_10px_28px_rgba(11,34,80,0.08)]"
                      >
                        <p className="font-semibold text-slate-800 flex items-center gap-1">
                          <span>{lang === "hi" ? "नमस्ते! मैं " : "Hi! I am "}</span>
                          <span className="text-[#0b2358] font-bold">Orbitex AI.</span>
                          <span aria-hidden="true">👋</span>
                        </p>
                        <p className="mt-1 text-[11.5px] text-slate-600">
                          {lang === "hi"
                            ? "हमारे 500+ सॉफ्टवेयर, SaaS डेमो, प्राइसिंग या कंसल्टेशन के बारे में पूछें।"
                            : "Ask about our 500+ software solutions, SaaS demos, pricing, or consultation."}
                        </p>
                      </motion.div>
                    </div>

                    {/* Full 3D Waving Mascot Standing Beside Bubble */}
                    <div className="hidden min-[380px]:flex w-[88px] sm:w-[106px] h-[94px] sm:h-[106px] -mt-2 -mr-1 shrink-0 items-end justify-center">
                      <OrbitexRobotMascot
                        variant="full"
                        size="md"
                        waving={!isTyping}
                        thinking={isTyping}
                      />
                    </div>
                  </div>
                )}

                {/* Live Conversation Stream */}
                {messages.length > 0 && (
                  <div className="relative z-10 space-y-2.5 pt-1">
                    {messages.map((m, idx) => {
                      const isLatestBot = m.from === "bot" && idx === messages.length - 1;
                      return (
                        <motion.div
                          key={m.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex flex-col ${
                            m.from === "user" ? "items-end" : "items-start"
                          } space-y-1.5`}
                        >
                          <div
                            className={`flex items-end gap-2 w-full ${
                              m.from === "user" ? "justify-end" : "justify-start"
                            }`}
                          >
                            {m.from === "bot" && (
                              <div className="w-7 h-7 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center shrink-0">
                                <OrbitexRobotMascot variant="head" size="xs" />
                              </div>
                            )}
                            <div
                              className={`max-w-[84%] px-3.5 py-2.5 rounded-2xl text-[12px] leading-relaxed whitespace-pre-line ${
                                m.from === "user"
                                  ? "bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] text-white rounded-br-sm shadow-[0_6px_16px_rgba(29,78,216,0.22)]"
                                  : "bg-white text-slate-700 border border-slate-200/90 rounded-bl-sm shadow-[0_6px_16px_rgba(11,34,80,0.06)]"
                              }`}
                            >
                              {m.from === "bot" && m.animate ? (
                                <TypewriterMessage
                                  text={m.text}
                                  onUpdate={() =>
                                    endRef.current?.scrollIntoView({ behavior: "auto" })
                                  }
                                />
                              ) : (
                                m.text
                              )}
                            </div>
                          </div>

                          {/* Contextual Action Links inside AI Reply */}
                          {m.from === "bot" && m.links?.length > 0 && (
                            <div className="pl-9 flex flex-wrap gap-1.5">
                              {m.links.map((lk, lIdx) => (
                                <button
                                  key={lIdx}
                                  type="button"
                                  onClick={() => handleLinkAction(lk, m.demoProductSlug)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1d4ed8] border border-blue-200 text-[10.5px] font-semibold transition-colors"
                                >
                                  <span>{lk.label}</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Smart Follow-up Question Prompts */}
                          {isLatestBot && !isTyping && m.suggestedFollowUps?.length > 0 && (
                            <div className="pl-9 flex flex-wrap gap-1.5 pt-0.5">
                              {m.suggestedFollowUps.map((fq, fIdx) => (
                                <button
                                  key={fIdx}
                                  type="button"
                                  onClick={() => sendMessage(fq)}
                                  className="px-2.5 py-1 rounded-full bg-white hover:bg-orange-50 text-slate-600 hover:text-orange-700 border border-slate-200 hover:border-orange-300 text-[10.5px] font-medium transition-colors text-left shadow-2xs"
                                >
                                  {fq}
                                </button>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {/* Animated 3-dot Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 flex items-center gap-2"
                  >
                    <div className="w-7 h-7 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center shrink-0">
                      <OrbitexRobotMascot variant="head" size="xs" thinking />
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white border border-blue-100 shadow-sm">
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          className={`w-1.5 h-1.5 rounded-full ${
                            dot === 2 ? "bg-orange-500" : "bg-blue-600"
                          }`}
                          animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                          transition={{
                            duration: 0.68,
                            repeat: Infinity,
                            delay: dot * 0.14
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Expandable CRM Callback Form */}
                {showCallbackForm && !leadSent && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    onSubmit={submitCallback}
                    className="relative z-10 p-3 rounded-2xl bg-white border border-blue-200 shadow-[0_8px_22px_rgba(29,78,216,0.08)] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[11.5px] font-bold text-[#0b2358]">
                        {lang === "hi"
                          ? "त्वरित इंजीनियर कॉलबैक अनुरोध"
                          : "Fast Specialist Callback Request"}
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowCallbackForm(false)}
                        className="text-slate-400 hover:text-slate-700"
                        aria-label="Cancel callback form"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder={lang === "hi" ? "आपका नाम" : "Your Full Name"}
                      className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                    <input
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder={lang === "hi" ? "फ़ोन नंबर (+91 ...)" : "Phone / WhatsApp (+91 ...)"}
                      className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-[#0b2358] to-[#1d4ed8] text-white text-xs font-semibold hover:opacity-95 shadow-sm transition-opacity"
                      >
                        {lang === "hi" ? "कॉलबैक बुक करें" : "Submit Callback"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowCallbackForm(false)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* 2-Column Clean Quick Action Pills (Initial screen OR toggled open) */}
                {(messages.length === 0 || showQuickMenu) && !showCallbackForm && (
                  <div className="relative z-10 grid grid-cols-1 min-[400px]:grid-cols-2 gap-2 pt-1">
                    {actions.map((item) => {
                      const Icon = item.icon;
                      return (
                        <motion.button
                          key={item.label}
                          type="button"
                          whileHover={{ y: -1.5 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleQuickAction(item)}
                          className="group flex items-center gap-2 px-2.5 py-2 rounded-full bg-white hover:bg-gradient-to-r hover:from-blue-50/90 hover:to-orange-50/75 border border-slate-200/90 hover:border-blue-300 shadow-[0_4px_14px_rgba(11,34,80,0.06)] transition-all text-left"
                        >
                          <span
                            className={`w-7 h-7 rounded-full ${item.badgeBg} text-white shrink-0 flex items-center justify-center shadow-sm`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <span className="flex-1 min-w-0 text-[11px] font-semibold text-slate-700 group-hover:text-[#0b2358] leading-tight line-clamp-2">
                            {item.label}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                <div ref={endRef} />
              </div>

              {/* Clean Pill Composer + Quick Menu Toggle (when chatting) + Corporate Motto */}
              <div className="bg-[#f4f7fe] px-3.5 pt-2 pb-3 border-t border-slate-200/75 space-y-2">
                {messages.length > 0 && (
                  <div className="flex items-center justify-between gap-2 px-1">
                    <button
                      type="button"
                      onClick={() => setShowQuickMenu((v) => !v)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-blue-50 border border-slate-200 text-[10.5px] font-semibold text-slate-600 hover:text-[#1d4ed8] transition-colors shadow-2xs"
                    >
                      <ChevronUp className={`w-3 h-3 transition-transform ${showQuickMenu ? "rotate-180" : ""}`} />
                      <span>
                        {showQuickMenu
                          ? lang === "hi"
                            ? "क्विक मेनू छिपाएं"
                            : "Hide Quick Actions"
                          : lang === "hi"
                            ? "क्विक मेनू खोलें"
                            : "Quick Actions"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={resetChat}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-[10.5px] font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{lang === "hi" ? "नई चैट" : "New Chat"}</span>
                    </button>
                  </div>
                )}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(input);
                  }}
                  className="flex items-center gap-2 rounded-full bg-white border-2 border-blue-500/80 focus-within:border-blue-600 px-2.5 py-1.5 shadow-[0_4px_16px_rgba(29,78,216,0.1)] transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#1d4ed8] shrink-0 ml-1" />
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      lang === "hi"
                        ? "Orbitex से कुछ भी पूछें..."
                        : "Ask Orbitex anything..."
                    }
                    className="flex-1 min-w-0 bg-transparent text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="w-8 h-8 rounded-full bg-[#1d4ed8] hover:bg-[#1e40af] text-white flex items-center justify-center shrink-0 shadow-sm transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 -translate-x-[0.5px] translate-y-[0.5px]" />
                  </button>
                </form>

                {/* Subtle divider + Motto */}
                <div className="flex items-center gap-3 px-2">
                  <span className="flex-1 h-[1px] bg-slate-300/80" />
                  <span className="text-[11px] italic font-medium text-slate-500 tracking-wide">
                    Your Growth. Our Technology.
                  </span>
                  <span className="flex-1 h-[1px] bg-slate-300/80" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deep-Navy Floating Pill Launcher with Blue-to-Orange Glowing Border */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Orbitex Assistant" : "Open Orbitex AI Assistant"}
        animate={open ? { y: 0 } : { y: [0, -4, 0] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="group fixed bottom-[calc(0.875rem+env(safe-area-inset-bottom))] sm:bottom-5 right-3 sm:right-5 z-40 rounded-full p-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-orange-500 shadow-[0_14px_36px_rgba(7,24,59,0.34)]"
      >
        {/* Subtle pulsing ambient ring */}
        {!open && (
          <motion.span
            className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500/35 to-orange-500/35 blur-md -z-10"
            animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.98, 1.04, 0.98] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        <div className="flex items-center gap-2 sm:gap-2.5 rounded-full bg-gradient-to-r from-[#061539] via-[#0b2358] to-[#0f2e6e] px-2.5 sm:px-3 py-1.5 pr-3 sm:pr-3.5 text-white">
          <div className="w-9 h-9 rounded-full bg-[#09204f] border border-sky-400/35 flex items-center justify-center shrink-0">
            <OrbitexRobotMascot variant="head" size="xs" thinking={isTyping} />
          </div>

          <div className="text-left leading-tight">
            <div className="text-[13.5px] font-bold text-white tracking-tight">
              Ask Orbitex
            </div>
            <div className="flex items-center gap-1 text-[10.5px] font-medium text-sky-200/90 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{lang === "hi" ? "ऑनलाइन • बात करें" : "Online • Let's Chat"}</span>
            </div>
          </div>

          <ChevronUp
            className={`w-4 h-4 text-orange-300 transition-transform duration-300 ml-0.5 ${
              open ? "rotate-180" : "group-hover:-translate-y-0.5"
            }`}
          />
        </div>
      </motion.button>
    </>
  );
}

export default OrbitexAssistant;
