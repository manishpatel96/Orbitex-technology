import { useEffect, useState } from "react";
import { CheckCircle2, Clock, MapPin, Award, Send } from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang, pickItemLang } from "../../i18n";
import { SpotlightCard } from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";

export function InternshipPage() {
  const { lang } = useApp();
  const isHi = lang === "hi";
  const [programs, setPrograms] = useState([]);
  const [selectedProgramId, setSelectedProgramId] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    degree: "",
    graduationYear: "2026",
    portfolioUrl: "",
    githubUrl: "",
    skills: "",
    statement: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  useEffect(() => {
    api.get("/api/public/internships").then((res) => {
      const list = res.data.data || [];
      setPrograms(list);
      if (list.length > 0) setSelectedProgramId(String(list[0].id));
    });
  }, []);

  async function handleApply(e) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", message: "" });
    try {
      const { data } = await api.post("/api/public/internships/apply", {
        ...form,
        programId: Number(selectedProgramId)
      });
      setFeedback({ type: "success", message: data.message });
      setForm({
        fullName: "",
        email: "",
        phone: "",
        college: "",
        degree: "",
        graduationYear: "2026",
        portfolioUrl: "",
        githubUrl: "",
        skills: "",
        statement: ""
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.response?.data?.message || "Application could not be submitted"
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow={isHi ? "प्रशिक्षण और इंटर्नशिप" : "Orbitex Training & Internship"}
        title={
          isHi
            ? "वास्तविक प्रोजेक्ट्स, अनुभवी मेंटरशिप और पारदर्शी मूल्यांकन"
            : "Practical Projects, Guided Engineering & Transparent Evaluation"
        }
        subtitle={
          isHi
            ? "नकली प्रमाणपत्र नहीं—साप्ताहिक कोड रिव्यू और वास्तविक प्रोडक्शन मानकों के साथ सीखें।"
            : "Build real full-stack modules, learn clean architecture habits, and get evaluated on published weekly rubrics."
        }
        image="/images/product-coachingos.jpg"
        imageAlt="Orbitex practical mentorship cohort"
        badgeRight="Weekly Code Reviews · Rubric Scored"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* Cohorts Grid */}
        <div className="grid md:grid-cols-2 gap-6">
        {programs.map((prog) => (
          <SpotlightCard key={prog.id} className="p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold orbitex-pill-accent">
                {prog.track}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                {isHi ? "आवेदन खुले हैं" : "Open for Applications"}
              </span>
            </div>

            <div>
              <h2 className="font-display font-bold text-2xl">{pickLang(prog, "title", lang)}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                {pickLang(prog, "description", lang)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[var(--bg-page)]/60 flex items-center gap-2">
                <Clock className="w-4 h-4 orbitex-text-accent shrink-0" />
                <span>{prog.duration}</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-page)]/60 flex items-center gap-2">
                <MapPin className="w-4 h-4 orbitex-text-warm shrink-0" />
                <span>{prog.mode}</span>
              </div>
            </div>

            <div className="text-xs flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-medium">
              <Award className="w-4 h-4 shrink-0" />
              <span>{prog.stipendInfo}</span>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                {isHi ? "तकनीकी कौशल" : "Core Skills Covered"}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(prog.skillsJson || []).map((sk, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[var(--bg-subtle)]">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                {isHi ? "मूल्यांकन मानदंड" : "Transparent Evaluation Rubric"}
              </h3>
              <ul className="space-y-1.5">
                {(prog.evaluationCriteriaJson || []).map((ev, i) => (
                  <li key={i} className="text-xs flex items-start gap-2 text-[var(--text-secondary)]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pickItemLang(ev, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#apply-internship"
              onClick={() => setSelectedProgramId(String(prog.id))}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold btn-primary"
            >
              <span>{isHi ? "इस ट्रैक में आवेदन करें" : "Apply for This Track"}</span>
            </a>
          </SpotlightCard>
        ))}
      </div>

      {/* Application Form */}
      <div id="apply-internship" className="rounded-3xl orbitex-glass p-6 sm:p-10 border border-[var(--border-accent)]">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {isHi ? "इंटर्नशिप आवेदन फॉर्म" : "Submit Your Internship Application"}
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {isHi
              ? "सभी आवेदन साप्ताहिक रूप से हमारी इंजीनियरिंग टीम द्वारा जांचे जाते हैं।"
              : "Applications are reviewed weekly based on clarity, GitHub/portfolio work, and problem-solving attitude."}
          </p>

          {feedback.type === "success" ? (
            <div className="mt-6 p-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 space-y-2">
              <div className="flex items-center gap-2 font-display font-bold text-emerald-300">
                <CheckCircle2 className="w-5 h-5" />
                <span>{isHi ? "आवेदन प्राप्त हुआ!" : "Application Submitted!"}</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{feedback.message}</p>
            </div>
          ) : (
            <form onSubmit={handleApply} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1 text-[var(--text-secondary)]">
                  {isHi ? "इंटर्नशिप ट्रैक चुनें *" : "Select Program Track *"}
                </label>
                <select
                  required
                  value={selectedProgramId}
                  onChange={(e) => setSelectedProgramId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                >
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {pickLang(p, "title", lang)} ({p.duration})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <input
                  required
                  minLength={2}
                  placeholder={isHi ? "पूरा नाम *" : "Full Name *"}
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
                <input
                  required
                  type="email"
                  placeholder={isHi ? "ईमेल पता *" : "Email Address *"}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
                <input
                  required
                  minLength={6}
                  placeholder={isHi ? "फ़ोन / WhatsApp *" : "Phone / WhatsApp *"}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <input
                  required
                  placeholder={isHi ? "कॉलेज / विश्वविद्यालय *" : "College / University *"}
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
                <input
                  required
                  placeholder={isHi ? "डिग्री / कोर्स *" : "Degree / Course *"}
                  value={form.degree}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
                <input
                  required
                  placeholder={isHi ? "पासिंग वर्ष *" : "Graduation Year *"}
                  value={form.graduationYear}
                  onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  placeholder="GitHub Profile URL (optional)"
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
                <input
                  placeholder="Portfolio / LinkedIn URL (optional)"
                  value={form.portfolioUrl}
                  onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
                />
              </div>

              <input
                required
                minLength={3}
                placeholder={isHi ? "आपके मुख्य कौशल (जैसे React, JavaScript, SQL) *" : "Key Skills (e.g., React, Node.js, SQL, Figma) *"}
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
              />

              <textarea
                required
                minLength={20}
                rows={4}
                placeholder={
                  isHi
                    ? "आप यह इंटर्नशिप क्यों करना चाहते हैं और आपने अब तक क्या बनाया है? (कम से कम 20 अक्षर) *"
                    : "Tell us what you have built or learned so far and what you hope to gain (min 20 chars) *"
                }
                value={form.statement}
                onChange={(e) => setForm({ ...form, statement: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm"
              />

              {feedback.type === "error" && (
                <p className="text-xs text-rose-400">{feedback.message}</p>
              )}

              <button
                type="submit"
                disabled={submitting || !selectedProgramId}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold btn-primary disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>
                  {submitting
                    ? isHi
                      ? "सबमिट हो रहा है..."
                      : "Submitting..."
                    : isHi
                      ? "आवेदन सबमिट करें"
                      : "Submit Application"}
                </span>
              </button>
            </form>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
