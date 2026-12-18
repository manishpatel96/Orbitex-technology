import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Send,
  CheckCircle2,
  MessageSquare,
  Clock,
  Star,
  ClipboardCheck,
  SlidersHorizontal
} from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { GrowthToolsSection } from "../../components/sections/GrowthToolsSection";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";
import { WhatsAppIcon } from "../../components/common/WhatsAppIcon";

const TIME_SLOTS = [
  "10:30 AM IST",
  "11:00 AM IST",
  "12:30 PM IST",
  "03:00 PM IST",
  "04:30 PM IST",
  "06:00 PM IST"
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const { lang, bootstrap } = useApp();
  const isHi = lang === "hi";
  const settings = bootstrap.settings || {};

  const initialTab = searchParams.get("tab") || "inquiry";
  const paramService = searchParams.get("service") || "";
  const [tab, setTab] = useState(initialTab);

  useEffect(() => {
    const paramTab = searchParams.get("tab");
    if (paramTab) setTab(paramTab);
    if (paramService) {
      setInquiry((prev) => ({ ...prev, service: paramService }));
    }
  }, [searchParams, paramService]);

  const serviceOptions = Array.from(
    new Set(
      [
        paramService,
        "Website Development",
        "Custom Software & SaaS",
        "RestaurantOS / SalonOS / Garage Pro",
        "Business Automation & CRM",
        "Digital Business Growth & SEO",
        "Other Consultation"
      ].filter(Boolean)
    )
  );

  const [inquiry, setInquiry] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    service: searchParams.get("service") || "Website Development",
    budgetRange: "₹15,000 – ₹35,000",
    message: ""
  });
  const [inqStatus, setInqStatus] = useState({ loading: false, type: "", msg: "" });

  async function submitInquiry(e) {
    e.preventDefault();
    setInqStatus({ loading: true, type: "", msg: "" });
    try {
      const { data } = await api.post("/api/public/contact", inquiry);
      setInqStatus({ loading: false, type: "success", msg: data.message });
      setInquiry({
        name: "",
        phone: "",
        email: "",
        company: "",
        service: "Website Development",
        budgetRange: "₹15,000 – ₹35,000",
        message: ""
      });
    } catch (err) {
      setInqStatus({
        loading: false,
        type: "error",
        msg: err.response?.data?.message || "Failed to send inquiry"
      });
    }
  }

  const [meeting, setMeeting] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    meetingType: "CONSULTATION",
    topic: "",
    scheduledDate: "",
    timeSlot: "11:00 AM IST",
    notes: ""
  });
  const [meetStatus, setMeetStatus] = useState({ loading: false, type: "", msg: "" });

  async function submitMeeting(e) {
    e.preventDefault();
    setMeetStatus({ loading: true, type: "", msg: "" });
    try {
      const { data } = await api.post("/api/public/meetings", meeting);
      setMeetStatus({ loading: false, type: "success", msg: data.message });
      setMeeting({
        name: "",
        phone: "",
        email: "",
        company: "",
        meetingType: "CONSULTATION",
        topic: "",
        scheduledDate: "",
        timeSlot: "11:00 AM IST",
        notes: ""
      });
    } catch (err) {
      setMeetStatus({
        loading: false,
        type: "error",
        msg: err.response?.data?.message || "Failed to schedule consultation"
      });
    }
  }

  const [review, setReview] = useState({
    authorName: "",
    roleOrCompany: "",
    industry: "",
    projectContext: "",
    rating: 5,
    quoteEn: ""
  });
  const [reviewStatus, setReviewStatus] = useState({ loading: false, type: "", msg: "" });

  async function submitReview(e) {
    e.preventDefault();
    setReviewStatus({ loading: true, type: "", msg: "" });
    try {
      const { data } = await api.post("/api/public/testimonials", review);
      setReviewStatus({ loading: false, type: "success", msg: data.message });
      setReview({ authorName: "", roleOrCompany: "", industry: "", projectContext: "", rating: 5, quoteEn: "" });
    } catch (err) {
      setReviewStatus({
        loading: false,
        type: "error",
        msg: err.response?.data?.message || "Could not submit feedback"
      });
    }
  }

  const whatsappNum = (settings.whatsapp_number || "917061399455").replace(/[^0-9]/g, "");
  const whatsappMessage =
    settings.whatsapp_prefill ||
    `👋 Hello! Welcome to **Orbitex Technologies**.

We're glad you're here!

Looking for a professional website, custom software, mobile app, or a complete digital solution for your business?

We're here to turn your ideas into reality with innovative, reliable, and business-focused technology.

🚀 **Let's build something amazing together!**

How can we help you today?`;
  const contactPhoneDisplay = settings.contact_phone || "+91 70613 99455";
  const contactPhoneHref = `tel:${contactPhoneDisplay.replace(/[^+\d]/g, "")}`;

  return (
    <div>
      <PageHeroBanner
        eyebrow={isHi ? "संपर्क और परामर्श" : "Contact & Enterprise Desk"}
        title={isHi ? "आइए आपके व्यवसाय के अगले कदम पर बात करें" : "Start a Conversation About Your Business Growth"}
        subtitle={
          isHi
            ? "प्रोजेक्ट पूछताछ भेजें, फ्री परामर्श कॉल बुक करें, या मुफ़्त बिज़नेस ऑडिट चलाएं।"
            : "Send a smart inquiry, reserve a 20-minute consultation slot, or run a free digital readiness audit."
        }
        image="/images/about-team-workspace.jpg"
        imageAlt="Orbitex solutions desk"
        badgeRight="Free Audit · 20-Min Strategy Call"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "inquiry", icon: MessageSquare, label: isHi ? "स्मार्ट पूछताछ फॉर्म" : "Smart Inquiry Form" },
            { id: "meeting", icon: Calendar, label: isHi ? "मुफ़्त परामर्श बुक करें" : "Book a Consultation" },
            { id: "audit", icon: ClipboardCheck, label: isHi ? "मुफ़्त बिज़नेस ऑडिट" : "Free Business Audit" },
            { id: "estimator", icon: SlidersHorizontal, label: isHi ? "प्रोजेक्ट लागत अनुमान" : "Project Cost Estimator" },
            { id: "feedback", icon: Star, label: isHi ? "क्लाइंट अनुभव साझा करें" : "Share Client Feedback" }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold ${
                  tab === item.id ? "btn-primary" : "orbitex-card text-[var(--text-secondary)]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {tab === "audit" || tab === "estimator" ? (
          <GrowthToolsSection key={tab} defaultTab={tab} />
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 rounded-3xl orbitex-glass p-6 sm:p-8 border border-[var(--border-accent)]">
              {tab === "inquiry" && (
                <>
                  <h2 className="font-display text-2xl font-bold mb-1">
                    {isHi ? "अपनी आवश्यकता भेजें" : "Smart Project Inquiry"}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mb-6">
                    {isHi ? "हमारी टीम 1 कार्य दिवस में संपर्क करेगी।" : "Tell us what you are building and our engineering desk will respond promptly."}
                  </p>

                  {inqStatus.type === "success" ? (
                    <div className="p-6 rounded-2xl bg-emerald-500/12 border border-emerald-500/30 space-y-2">
                      <div className="flex items-center gap-2 font-display font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-5 h-5" />
                        <span>{isHi ? "संदेश प्राप्त हुआ!" : "Inquiry Received!"}</span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">{inqStatus.msg}</p>
                    </div>
                  ) : (
                    <form onSubmit={submitInquiry} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input required minLength={2} placeholder={isHi ? "पूरा नाम *" : "Full Name *"} value={inquiry.name} onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                        <input required minLength={6} placeholder={isHi ? "फ़ोन / WhatsApp *" : "Phone / WhatsApp *"} value={inquiry.phone} onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input type="email" placeholder={isHi ? "ईमेल पता" : "Email Address"} value={inquiry.email} onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                        <input placeholder={isHi ? "व्यवसाय / कंपनी का नाम" : "Business / Company Name"} value={inquiry.company} onChange={(e) => setInquiry({ ...inquiry, company: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <select value={inquiry.service} onChange={(e) => setInquiry({ ...inquiry, service: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm">
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        <select value={inquiry.budgetRange} onChange={(e) => setInquiry({ ...inquiry, budgetRange: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm">
                          <option>Under ₹15,000</option>
                          <option>₹15,000 – ₹35,000</option>
                          <option>₹35,000 – ₹75,000</option>
                          <option>₹75,000+</option>
                          <option>Monthly SaaS Plan</option>
                        </select>
                      </div>
                      <textarea required minLength={10} rows={4} placeholder={isHi ? "अपने व्यवसाय और आवश्यक सॉफ्टवेयर के बारे में बताएं (न्यूनतम 10 अक्षर) *" : "Describe your business goals, bottlenecks, or software needs (min 10 chars) *"} value={inquiry.message} onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      {inqStatus.type === "error" && <p className="text-xs text-rose-400">{inqStatus.msg}</p>}
                      <button type="submit" disabled={inqStatus.loading} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold btn-primary disabled:opacity-60">
                        <Send className="w-4 h-4" />
                        <span>{inqStatus.loading ? "Sending..." : isHi ? "पूछताछ भेजें" : "Submit Inquiry"}</span>
                      </button>
                    </form>
                  )}
                </>
              )}

              {tab === "meeting" && (
                <>
                  <h2 className="font-display text-2xl font-bold mb-1">
                    {isHi ? "मुफ़्त परामर्श कॉल बुक करें" : "Schedule a Free Consultation"}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mb-6">
                    {isHi ? "अपनी सुविधानुसार तारीख और समय चुनें।" : "Pick a convenient date and time slot for a focused 20-minute call."}
                  </p>

                  {meetStatus.type === "success" ? (
                    <div className="p-6 rounded-2xl bg-emerald-500/12 border border-emerald-500/30 space-y-2">
                      <div className="flex items-center gap-2 font-display font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-5 h-5" />
                        <span>{isHi ? "परामर्श बुक हो गया!" : "Meeting Scheduled!"}</span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">{meetStatus.msg}</p>
                    </div>
                  ) : (
                    <form onSubmit={submitMeeting} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input required minLength={2} placeholder={isHi ? "आपका नाम *" : "Your Name *"} value={meeting.name} onChange={(e) => setMeeting({ ...meeting, name: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                        <input required minLength={6} placeholder={isHi ? "फ़ोन / WhatsApp *" : "Phone / WhatsApp *"} value={meeting.phone} onChange={(e) => setMeeting({ ...meeting, phone: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input type="email" placeholder={isHi ? "ईमेल (मीटिंग लिंक के लिए)" : "Email (for calendar invite)"} value={meeting.email} onChange={(e) => setMeeting({ ...meeting, email: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                        <input placeholder={isHi ? "व्यवसाय का नाम" : "Company / Business Name"} value={meeting.company} onChange={(e) => setMeeting({ ...meeting, company: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <select value={meeting.meetingType} onChange={(e) => setMeeting({ ...meeting, meetingType: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm">
                          <option value="CONSULTATION">Strategy Consultation</option>
                          <option value="PRODUCT_DEMO">SaaS Product Demo</option>
                          <option value="DISCOVERY">Custom Project Discovery</option>
                          <option value="AUDIT_REVIEW">Audit Review</option>
                        </select>
                        <input required type="date" value={meeting.scheduledDate} onChange={(e) => setMeeting({ ...meeting, scheduledDate: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider orbitex-text-accent mb-2">
                          {isHi ? "पसंदीदा समय स्लॉट" : "Select Time Slot"}
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setMeeting({ ...meeting, timeSlot: slot })}
                              className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                                meeting.timeSlot === slot
                                  ? "orbitex-pill-accent shadow-xs"
                                  : "bg-[var(--bg-page)] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <input required minLength={3} placeholder={isHi ? "मीटिंग का विषय *" : "Discussion Topic (e.g., SalonOS Demo / Website Redesign) *"} value={meeting.topic} onChange={(e) => setMeeting({ ...meeting, topic: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      <textarea rows={3} placeholder={isHi ? "अतिरिक्त नोट्स (वैकल्पिक)" : "Additional context (optional)"} value={meeting.notes} onChange={(e) => setMeeting({ ...meeting, notes: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      {meetStatus.type === "error" && <p className="text-xs text-rose-400">{meetStatus.msg}</p>}
                      <button type="submit" disabled={meetStatus.loading} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold btn-primary disabled:opacity-60">
                        <Calendar className="w-4 h-4" />
                        <span>{meetStatus.loading ? "Booking..." : isHi ? "मीटिंग कन्फर्म करें" : "Confirm Consultation Slot"}</span>
                      </button>
                    </form>
                  )}
                </>
              )}

              {tab === "feedback" && (
                <>
                  <h2 className="font-display text-2xl font-bold mb-1">
                    {isHi ? "सत्यापित ग्राहक अनुभव साझा करें" : "Share Genuine Client Experience"}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mb-6">
                    {isHi
                      ? "ऑर्बिटेक्स पर केवल सत्यापित और वास्तविक समीक्षाएँ प्रकाशित की जाती हैं।"
                      : "All client feedback is verified by our team before publishing on the platform."}
                  </p>

                  {reviewStatus.type === "success" ? (
                    <div className="p-6 rounded-2xl bg-emerald-500/12 border border-emerald-500/30 text-sm text-emerald-700 dark:text-emerald-300">
                      {reviewStatus.msg}
                    </div>
                  ) : (
                    <form onSubmit={submitReview} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input required placeholder="Your Name *" value={review.authorName} onChange={(e) => setReview({ ...review, authorName: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                        <input required placeholder="Role & Business Name *" value={review.roleOrCompany} onChange={(e) => setReview({ ...review, roleOrCompany: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input placeholder="Project / Service Worked On" value={review.projectContext} onChange={(e) => setReview({ ...review, projectContext: e.target.value })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                        <select value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })} className="px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm">
                          <option value={5}>5 Stars — Excellent</option>
                          <option value={4}>4 Stars — Very Good</option>
                          <option value={3}>3 Stars — Good</option>
                        </select>
                      </div>
                      <textarea required minLength={15} rows={4} placeholder="Your honest experience working with Orbitex Technologies (min 15 chars) *" value={review.quoteEn} onChange={(e) => setReview({ ...review, quoteEn: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm" />
                      {reviewStatus.type === "error" && <p className="text-xs text-rose-400">{reviewStatus.msg}</p>}
                      <button type="submit" disabled={reviewStatus.loading} className="px-6 py-3 rounded-xl text-sm font-semibold btn-primary">
                        {reviewStatus.loading ? "Submitting..." : "Submit Feedback for Review"}
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="p-6 rounded-2xl orbitex-card space-y-5">
                <h3 className="font-display font-bold text-lg">
                  {isHi ? "सीधे संपर्क चैनल" : "Direct Channels"}
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 orbitex-text-accent shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[var(--text-muted)]">Email</div>
                      <div className="font-medium">{settings.contact_email || "hello@orbitextechnologies.com"}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 orbitex-text-accent shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[var(--text-muted)]">Phone</div>
                      <a href={contactPhoneHref} className="font-medium hover:text-[var(--accent-primary)] transition-colors">
                        {contactPhoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 orbitex-text-warm shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[var(--text-muted)]">Hours</div>
                      <div className="font-medium">{settings.working_hours || "Mon – Sat, 10 AM – 7 PM IST"}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 orbitex-text-accent shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-[var(--text-muted)]">Office</div>
                      <div className="font-medium">
                        {isHi
                          ? settings.office_address_hi || "Noida / Remote Pan-India"
                          : settings.office_address_en || "Noida / Remote Pan-India"}
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 rounded-xl bg-gradient-to-r from-[#128C7E] via-[#1da851] to-[#25D366] hover:brightness-105 text-white font-semibold text-sm shadow-lg shadow-emerald-600/25 transition-all"
                >
                  <WhatsAppIcon variant="glyph" className="w-5 h-5" />
                  <span>{isHi ? "WhatsApp पर सीधे चैट करें" : "Chat Directly on WhatsApp"}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
