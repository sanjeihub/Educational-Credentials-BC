import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  Globe,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  Mail,
  Copy,
  Check,
  ArrowRight,
  Lock,
  HeartHandshake,
  CheckCircle2,
  Coins,
  FileCheck,
} from "lucide-react";

import { useState } from "react";

export default function AboutPage() {
  const [copied, setCopied] = useState(false);
  const adminEmail = "sanjei3807@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(adminEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#070b0a] text-white overflow-hidden">
      {/* Ambient background glow and gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 15%, rgba(94, 210, 156, 0.08), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 60%, rgba(7, 11, 10, 0.9) 100%)",
        }}
      />

      {/* Grid Lines (desktop only) */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        <div
          className="absolute top-0 bottom-0"
          style={{ left: "25%", width: "1px", background: "rgba(255, 255, 255, 0.05)" }}
        />
        <div
          className="absolute top-0 bottom-0"
          style={{ left: "50%", width: "1px", background: "rgba(255, 255, 255, 0.05)" }}
        />
        <div
          className="absolute top-0 bottom-0"
          style={{ left: "75%", width: "1px", background: "rgba(255, 255, 255, 0.05)" }}
        />
      </div>

      {/* Navigation */}
      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-28 pb-20">
        {/* Header */}
        <div className="mb-12 text-left max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-[#5ed29c] font-bold tracking-widest uppercase inline-block text-[11px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              ABOUT CVERIFIER • DECENTRALIZED ACADEMIC TRUST
            </span>
          </div>

          <h1
            className="text-white font-extrabold uppercase tracking-tight text-3xl md:text-5xl leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            EMPOWERING GLOBAL EDUCATION WITH TAMPER-PROOF CREDENTIALS<span className="text-[#5ed29c]">.</span>
          </h1>
          <p className="text-white/70 text-sm md:text-base mt-4 leading-relaxed">
            CVERIFIER is a decentralized educational verification framework built to eradicate credential fraud, eliminate costly background check fees, and give learners lifetime sovereignty over their academic achievements.
          </p>
        </div>

        {/* ─── How It Works (Conceptual 3 Steps) ─── */}
        <div className="mb-16">
          <div className="mb-6">
            <span className="text-xs font-mono text-[#5ed29c] uppercase font-bold tracking-wider">
              The Workflow
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
              How CVERIFIER Works in 3 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}

            <div className="bento-glass-card p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 text-white/80 flex items-center justify-center mb-6 font-mono font-bold text-sm">
                  01
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Institutional Issuance</h3>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  When a student graduates, the authorized university registrar securely creates a tamper-proof digital credential that is permanently linked to the student's unique digital identifier.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] text-white/60 font-medium">
                ✓ Authentic University Origin
              </div>
            </div>

            {/* Step 2 */}
            <div className="bento-glass-card p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 text-white/80 flex items-center justify-center mb-6 font-mono font-bold text-sm">
                  02
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Student Sovereign Ownership</h3>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  The student receives their credential directly into their personal digital wallet. Because it is non-transferable, the diploma can never be sold, traded, or forged by anyone else.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] text-[#5ed29c] font-medium">
                ✓ Non-Transferable & Permanent
              </div>
            </div>

            {/* Step 3 */}
            <div className="bento-glass-card p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 text-white/80 flex items-center justify-center mb-6 font-mono font-bold text-sm">
                  03
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Instant 0-Fee Verification</h3>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                  Employers and universities worldwide can instantly verify the authenticity of the degree in seconds with absolute mathematical certainty, without waiting weeks or paying third-party fees.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] text-white/60 font-medium">
                ✓ Sub-Second Global Validation
              </div>
            </div>
          </div>
        </div>

        {/* ─── UN SDG 4 Alignment & Impact ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bento-glass-card p-6 md:p-8 border-emerald-500/20 bg-emerald-950/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase mb-3 font-mono">
                <Globe size={16} strokeWidth={1.5} />
                <span>UN SDG Target 4.3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Equal & Borderless Access to Higher Education
              </h3>
              <p className="text-white/70 text-xs md:text-sm leading-relaxed">
                Millions of students, refugees, and displaced scholars struggle to prove their qualifications after relocating. CVERIFIER provides portable, universally verifiable credentials that travel with individuals everywhere, removing bureaucratic and financial obstacles to continuing education and employment.
              </p>
            </div>
          </div>

          <div className="bento-glass-card p-6 md:p-8 border-emerald-500/20 bg-emerald-950/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase mb-3 font-mono">
                <ShieldCheck size={16} strokeWidth={1.5} />
                <span>UN SDG Target 4.4</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Fostering Relevant Skills & Merit-Based Hiring
              </h3>
              <p className="text-white/70 text-xs md:text-sm leading-relaxed">
                By enabling rapid validation of technical diplomas and specialized micro-credentials, employers can hire with confidence based on genuine verified competencies, accelerating career mobility and economic participation for qualified graduates.
              </p>
            </div>
          </div>
        </div>

        {/* ─── Core Pillars ─── */}
        <div className="mb-16">
          <div className="mb-6">
            <span className="text-xs font-mono text-[#5ed29c] uppercase font-bold tracking-wider">
              Core Principles
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
              Why Decentralized Credentialing Matters
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
              <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 mb-3.5">
                <Coins size={17} strokeWidth={1.5} />
              </div>
              <h4 className="text-white font-bold text-sm mb-1">Zero Verification Cost</h4>
              <p className="text-white/60 text-xs leading-relaxed">
                Eliminates the $50–$150 background check fees charged by traditional intermediaries.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
              <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 mb-3.5">
                <ShieldCheck size={17} strokeWidth={1.5} />
              </div>
              <h4 className="text-white font-bold text-sm mb-1">Fraud Immunity</h4>
              <p className="text-white/60 text-xs leading-relaxed">
                Degrees cannot be counterfeited or bought from predatory degree mills.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
              <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 mb-3.5">
                <Lock size={17} strokeWidth={1.5} />
              </div>
              <h4 className="text-white font-bold text-sm mb-1">Complete Privacy</h4>
              <p className="text-white/60 text-xs leading-relaxed">
                Private student transcripts are protected and never exposed publicly on the ledger.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
              <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 mb-3.5">
                <Globe size={17} strokeWidth={1.5} />
              </div>
              <h4 className="text-white font-bold text-sm mb-1">Permanent Longevity</h4>
              <p className="text-white/60 text-xs leading-relaxed">
                Credentials remain permanently verifiable even if the issuing university ceases operations.
              </p>
            </div>
          </div>
        </div>

        {/* ─── Contact & Admin Information ─── */}

        <div className="bento-glass-card p-8 md:p-10 border-[#5ed29c]/30 bg-white/[0.02] relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#5ed29c] font-bold text-xs uppercase mb-2 font-mono">
                <HeartHandshake size={16} />
                <span>Contact & Administration</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Have questions or institutional partnership inquiries?
              </h3>
              <p className="text-white/60 text-xs md:text-sm max-w-xl">
                For university onboarding, technical questions, or project administration, reach out to the project team directly.
              </p>
            </div>

            {/* Email Contact Pill Box */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-white">
                <Mail size={16} className="text-[#5ed29c]" />
                <span className="select-all">{adminEmail}</span>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
                  title="Copy email address"
                >
                  {copied ? <Check size={14} className="text-[#5ed29c]" /> : <Copy size={14} />}
                </button>
              </div>

              <a
                href={`mailto:${adminEmail}`}
                className="btn-emerald text-xs"
              >
                <span>Send Email</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-[#5ed29c] flex items-center justify-center text-[#070b0a] font-bold text-[10px]">
            C
          </div>
          <span className="text-white/80 font-medium">CVERIFIER — UN SDG 4 Quality Education</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:text-[#5ed29c]">Home</Link>
          <Link to="/student" className="hover:text-[#5ed29c]">Student Portal</Link>
          <Link to="/verifier" className="hover:text-[#5ed29c]">Verifier Portal</Link>
          <Link to="/issuer" className="hover:text-[#5ed29c]">Issuer Portal</Link>
        </div>
      </footer>
    </div>
  );
}
