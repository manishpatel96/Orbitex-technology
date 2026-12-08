import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Linkedin, Github, ArrowRight } from "lucide-react";
import api from "../../lib/api";
import { useApp } from "../../context/AppContext";
import { pickLang } from "../../i18n";
import { SpotlightCard } from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";

function getInitials(name = "OT") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export function TeamPage() {
  const { lang } = useApp();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/public/team")
      .then(({ data }) => setMembers(data.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeroBanner
        eyebrow={lang === "hi" ? "हमारी टीम" : "Orbitex Leadership & Engineering"}
        title={lang === "hi" ? "प्रोजेक्ट के पीछे की इंजीनियरिंग टीम" : "Builders, Architects & Growth Specialists"}
        subtitle={
          lang === "hi"
            ? "डेटाबेस में सक्रिय टीम सदस्य और तकनीकी विभाग जो हर प्रोजेक्ट के पीछे कार्य करते हैं।"
            : "Dedicated functional leads focused on dependable software execution, clean UI, and clear client communication."
        }
        image="/images/dark-code-desk.jpg"
        imageAlt="Orbitex engineering leadership"
        badgeRight="Full-Stack · SaaS · Strategy"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 rounded-2xl orbitex-card animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {members.map((m) => (
              <SpotlightCard key={m.id} className="p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-14 h-14 rounded-2xl border border-[var(--border-accent)] flex items-center justify-center font-display font-extrabold text-lg text-white shrink-0 overflow-hidden shadow-md"
                      style={{ background: "var(--btn-grad)" }}
                    >
                      {m.avatarUrl ? (
                        <img src={m.avatarUrl} alt={m.name} className="w-full h-full object-cover" />
                      ) : (
                        <span>{getInitials(m.name)}</span>
                      )}
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl leading-snug">{m.name}</h2>
                      <div className="text-xs font-semibold orbitex-text-accent mt-0.5">
                        {pickLang(m, "role", lang)}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pickLang(m, "bio", lang)}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[var(--text-muted)] truncate">{m.expertise}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {m.linkedinUrl && (
                      <a href={m.linkedinUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {m.githubUrl && (
                      <a href={m.githubUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}

        <div className="p-7 rounded-3xl orbitex-cta-band flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-lg">
              {lang === "hi" ? "हमारी इंटर्नशिप व ट्रेनिंग कोहोर्ट देखें" : "Want to Build Real Production Modules With Us?"}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {lang === "hi" ? "पारदर्शी मूल्यांकन के साथ प्रैक्टिकल प्रोजेक्ट्स पर काम करें।" : "Explore our structured engineering & UI/UX internship cohorts."}
            </p>
          </div>
          <Link to="/internship" className="px-5 py-2.5 rounded-xl text-xs font-semibold btn-primary inline-flex items-center gap-1.5 shrink-0 self-start">
            <span>{lang === "hi" ? "इंटर्नशिप देखें" : "Explore Internships"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
