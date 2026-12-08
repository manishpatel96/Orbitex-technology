import { Link } from "react-router-dom";
import { ShieldCheck, Target, Compass, Cpu, ArrowRight, Layers, Lock, Database, CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Reveal, SpotlightCard } from "../../components/common/MotionPrimitives";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";

export function AboutPage() {
  const { lang } = useApp();
  const isHi = lang === "hi";

  const standards = [
    { icon: Database, title: "Relational Integrity", desc: "Normalized MySQL schemas managed via Prisma ORM with explicit foreign keys and indexed queries." },
    { icon: Lock, title: "Session & RBAC Security", desc: "httpOnly SameSite JWT cookies, bcrypt password hashing, role tiers, and write-endpoint rate limiting." },
    { icon: Layers, title: "Bilingual by Default", desc: "True database-driven English and Hindi copy switching without page reloads or broken layouts." },
    { icon: CheckCircle2, title: "Transparent Delivery", desc: "Staging walkthroughs, documented API contracts, and verified audit logs before handoff." }
  ];

  return (
    <div>
      <PageHeroBanner
        eyebrow={isHi ? "ऑर्बिटेक्स टेक्नोलॉजीज के बारे में" : "About Orbitex Technologies"}
        title={
          isHi
            ? "बढ़ते व्यवसायों के लिए व्यावहारिक तकनीक और विश्वसनीय इंजीनियरिंग।"
            : "Practical Technology, Clear Design & Honest Engineering."
        }
        subtitle={
          isHi
            ? "ऑर्बिटेक्स की स्थापना रेस्टोरेंट, सैलून, ऑटो वर्कशॉप, कोचिंग संस्थान और SME व्यवसायों को बिना जटिलता के एंटरप्राइज़-स्तर की डिजिटल प्रणाली उपलब्ध कराने के लिए हुई।"
            : "Orbitex Technologies gives growing businesses modern storefronts, structured CRM pipelines, and dependable operations software—without agency jargon or vanity claims."
        }
        image="/images/about-team-workspace.jpg"
        imageAlt="Orbitex engineering team studio"
        badgeRight="Architecture · Product · Growth"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <div className="grid md:grid-cols-3 gap-6">
          <SpotlightCard className="p-7 space-y-3">
            <Target className="w-6 h-6 orbitex-text-accent" />
            <h2 className="font-display font-bold text-xl">{isHi ? "हमारा मिशन" : "Our Mission"}</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isHi
                ? "मैन्युअल रजिस्टर, छूटी हुई पूछताछ और बिखरी हुई स्प्रेडशीट को एकीकृत, उपयोग में आसान सॉफ्टवेयर से बदलना।"
                : "Replace manual registers, lost customer inquiries, and fragmented spreadsheets with intuitive software that saves hours every day."}
            </p>
          </SpotlightCard>
          <SpotlightCard className="p-7 space-y-3">
            <Compass className="w-6 h-6 orbitex-text-warm" />
            <h2 className="font-display font-bold text-xl">{isHi ? "हमारा विज़न" : "Our Vision"}</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isHi
                ? "हर व्यवसाय मालिक के लिए एक ऐसा विश्वसनीय टेक्नोलॉजी पार्टनर बनना जो वास्तविक समाधान और दीर्घकालिक सहायता प्रदान करे।"
                : "Become the trusted engineering partner for ambitious regional brands adopting SaaS, CRM automation, and high-converting digital storefronts."}
            </p>
          </SpotlightCard>
          <SpotlightCard className="p-7 space-y-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display font-bold text-xl">{isHi ? "हमारे सिद्धांत" : "Core Principles"}</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isHi
                ? "पारदर्शी कीमत, वास्तविक डेमो, सुरक्षित डेटाबेस डिज़ाइन और ईमानदार संचार—कोई झूठे आँकड़े नहीं।"
                : "Transparent pricing, interactive demos before purchase, relational database security, and zero fabricated metrics."}
            </p>
          </SpotlightCard>
        </div>

        {/* Engineering Governance Strip */}
        <Reveal className="rounded-3xl orbitex-glass p-7 sm:p-9 border border-[var(--border-subtle)] space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest orbitex-text-accent">
              {isHi ? "इंजीनियरिंग आर्किटेक्चर मानक" : "Enterprise Engineering Pillars"}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              {isHi ? "सुरक्षा और दीर्घकालिक रखरखाव के लिए निर्मित" : "Standards Built Into Every Deployment"}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {standards.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div key={idx} className="p-4 rounded-2xl bg-[var(--bg-page)]/60 border border-[var(--border-subtle)] space-y-2">
                  <Icon className="w-5 h-5 orbitex-text-accent" />
                  <div className="font-display font-bold text-sm">{st.title}</div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="rounded-3xl orbitex-cta-band p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold orbitex-text-accent">
              <Cpu className="w-4 h-4" />
              <span>{isHi ? "हमारी टीम और संस्कृति" : "People Behind the Platform"}</span>
            </div>
            <h3 className="font-display text-2xl font-bold">
              {isHi ? "ऑर्बिटेक्स टीम से मिलें या हमारे साथ जुड़ें" : "Meet the Orbitex Engineering & Growth Desk"}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {isHi
                ? "आर्किटेक्चर लीड्स, UI/UX इंजीनियर और मेंटरशिप टीम के बारे में जानें।"
                : "Explore our leadership roles, technical expertise, and structured engineering internship tracks."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/team" className="px-5 py-3 rounded-xl text-sm font-semibold btn-primary inline-flex items-center gap-2">
              <span>{isHi ? "टीम देखें" : "View Team"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="px-5 py-3 rounded-xl text-sm font-semibold btn-secondary">
              {isHi ? "संपर्क करें" : "Contact Us"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
