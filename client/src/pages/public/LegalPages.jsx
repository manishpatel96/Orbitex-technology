import { ShieldCheck, Scale } from "lucide-react";
import { PageHeroBanner } from "../../components/common/PageHeroBanner";

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="Security & Governance"
        title="Privacy Policy"
        subtitle="How Orbitex Technologies collects, protects, and manages prospect, inquiry, and platform session data."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <div className="p-7 sm:p-9 rounded-3xl orbitex-card space-y-5 text-sm text-[var(--text-secondary)] leading-relaxed">
          <div className="flex items-center gap-2 text-xs font-mono orbitex-text-accent">
            <ShieldCheck className="w-4 h-4" />
            <span>Last updated: December 2026 · Orbitex Technologies</span>
          </div>
          <p>
            Orbitex Technologies collects contact details, business audit inputs, demo bookings, and internship applications solely to respond to your requests, deliver requested services, and maintain platform security.
          </p>
          <p>
            Administrative authentication uses httpOnly, SameSite session cookies. Passwords are stored exclusively using bcrypt cryptographic hashing. We do not sell, rent, or distribute prospect data to third-party marketing brokers.
          </p>
          <p>
            For data deletion or correction requests, contact <strong className="text-[var(--text-primary)]">hello@orbitextechnologies.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="Commercial Governance"
        title="Terms & Conditions"
        subtitle="Platform usage scope, estimation calculators, and written project engagement terms."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <div className="p-7 sm:p-9 rounded-3xl orbitex-card space-y-5 text-sm text-[var(--text-secondary)] leading-relaxed">
          <div className="flex items-center gap-2 text-xs font-mono orbitex-text-accent">
            <Scale className="w-4 h-4" />
            <span>Last updated: December 2026 · Orbitex Technologies</span>
          </div>
          <p>
            Interactive tools on this platform (including the ROI Calculator, Project Cost Estimator, and Free Business Audit) provide indicative estimates and educational guidance rather than binding commercial contracts.
          </p>
          <p>
            Final project scopes, deliverables, milestones, SLAs, and pricing are finalized in written service agreements prior to engineering kickoff.
          </p>
        </div>
      </div>
    </div>
  );
}
