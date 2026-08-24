import { useState } from "react";
import {
  ChevronDown,
  HelpCircle,
  Sparkles,
  ShieldCheck,
  Lock,
  GraduationCap,
  Globe,
  FileCheck,
  UserCheck,
  Award,
} from "lucide-react";

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    { id: "all", label: "All Questions (25)", icon: HelpCircle },
    { id: "sdg", label: "UN SDG 4 Impact (5)", icon: Globe },
    { id: "sbt", label: "Digital Credentials (5)", icon: Award },
    { id: "privacy", label: "Privacy & Compliance (5)", icon: Lock },
    { id: "verifier", label: "Employer Verification (5)", icon: FileCheck },
    { id: "issuer", label: "University Administration (5)", icon: GraduationCap },
  ];

  const faqs = [
    // ═══════════════════════════════════════════════════════════
    // CATEGORY 1: UN SDG 4 & GLOBAL IMPACT (5 FAQs)
    // ═══════════════════════════════════════════════════════════
    {
      id: "sdg-1",
      category: "sdg",
      badge: "UN SDG Target 4.3",
      question: "How does CVERIFIER promote equal and affordable access to higher education?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Traditional academic background checks cost students and job seekers anywhere between <strong>$50 and $150 per verification</strong>, creating financial hurdles that disproportionately burden underprivileged graduates.
          </p>
          <p>
            CVERIFIER completely eliminates middleman fees, allowing anyone anywhere in the world to verify educational qualifications <strong>instantly and 100% free of charge</strong>, directly supporting UN SDG Target 4.3 for equal educational opportunity.
          </p>
        </div>
      ),
    },
    {
      id: "sdg-2",
      category: "sdg",
      badge: "UN SDG Target 4.4",
      question: "How does the platform support verified skills and merit-based job placement?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Employers often face long waiting times to verify degrees through university backlogs, delaying hiring for qualified candidates.
          </p>
          <p>
            By providing instant, authentic proof of skills and qualifications, candidates can prove their achievements on day one, accelerating merit-based hiring and technical career mobility in alignment with UN SDG Target 4.4.
          </p>
        </div>
      ),
    },
    {
      id: "sdg-3",
      category: "sdg",
      badge: "Global Mobility",
      question: "How does this framework support refugees, displaced scholars, and migrant workers?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            When regional conflicts or disasters force people to relocate, physical certificates are often lost, and home institutions may become unreachable or permanently closed.
          </p>
          <p>
            Because credentials on CVERIFIER are self-sovereign and permanently accessible in the student's digital wallet, graduates can prove their academic standing anywhere across international borders without needing physical documentation.
          </p>
        </div>
      ),
    },
    {
      id: "sdg-4",
      category: "sdg",
      badge: "Fraud Prevention",
      question: "How does digital credentialing eradicate counterfeit diplomas and degree mills?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Fake degree mills generate billions of dollars annually in fraudulent certificates, while traditional paper diplomas can be easily photocopied or manipulated with digital editing tools.
          </p>
          <p>
            Every credential issued through CVERIFIER is sealed with the issuing university's verified digital signature. Unaccredited copies or fake documents fail validation automatically because they lack the authentic university digital seal.
          </p>
        </div>
      ),
    },
    {
      id: "sdg-5",
      category: "sdg",
      badge: "Sustainability",
      question: "Why is decentralized verification more sustainable than paper records and legacy registries?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Paper archives are vulnerable to decay, fire, floods, and postal losses, while centralized administrative databases require continuous maintenance, hosting expenses, and IT security staffing.
          </p>
          <p>
            Decentralized verification uses permanent, energy-efficient digital networks with zero maintenance overhead, creating an environmentally friendly and permanent record system for global education.
          </p>
        </div>
      ),
    },

    // ═══════════════════════════════════════════════════════════
    // CATEGORY 2: DIGITAL CREDENTIALS & OWNERSHIP (5 FAQs)
    // ═══════════════════════════════════════════════════════════
    {
      id: "sbt-1",
      category: "sbt",
      badge: "Soulbound Standard",
      question: "What is a 'Soulbound' digital degree and how is it bound to a student?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            A <strong>Soulbound Degree</strong> is a non-transferable digital credential issued directly to the graduate's personal digital wallet.
          </p>
          <p>
            Unlike regular digital tokens or assets that can be traded, a Soulbound diploma is permanently locked to the recipient's identity upon issuance, ensuring it represents genuine personal achievement.
          </p>
        </div>
      ),
    },
    {
      id: "sbt-2",
      category: "sbt",
      badge: "Anti-Transfer",
      question: "Why can't someone sell, trade, or transfer their degree to another person?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Academic degrees represent personal qualifications and must never be commercialized.
          </p>
          <p>
            The underlying system strictly prohibits transfer actions. Any attempt to send, sell, or rent a diploma to another wallet is automatically rejected, ensuring that credentials cannot be bought or passed between individuals.
          </p>
        </div>
      ),
    },
    {
      id: "sbt-3",
      category: "sbt",
      badge: "Wallet Security",
      question: "What happens if a graduate loses access to their digital wallet?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            If a student loses access to their wallet or their account is compromised, they can contact their university's registrar office.
          </p>
          <p>
            After verifying the student's identity through standard institutional procedures, the university can securely deactivate the old credential and issue a replacement to the student's new digital address, maintaining a transparent audit history.
          </p>
        </div>
      ),
    },
    {
      id: "sbt-4",
      category: "sbt",
      badge: "Interoperability",
      question: "How do third-party employers and hiring portals recognize an authentic credential?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            CVERIFIER follows standard open verification protocols recognized across web platforms.
          </p>
          <p>
            Employers, background check companies, or recruitment platforms can query the public verification network without needing specialized software or private account subscriptions.
          </p>
        </div>
      ),
    },
    {
      id: "sbt-5",
      category: "sbt",
      badge: "Lifelong Sovereignty",
      question: "Does the graduate permanently own their credential?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            <strong>Yes.</strong> Once issued, the credential lives securely in the graduate's personal digital wallet.
          </p>
          <p>
            The student has lifetime access to their proof of education, allowing them to showcase and share their qualifications independently throughout their entire career without relying on administrative office hours.
          </p>
        </div>
      ),
    },

    // ═══════════════════════════════════════════════════════════
    // CATEGORY 3: PRIVACY & REGULATORY COMPLIANCE (5 FAQs)
    // ═══════════════════════════════════════════════════════════
    {
      id: "priv-1",
      category: "privacy",
      badge: "Data Privacy",
      question: "Is private student information exposed publicly on the network?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            <strong>No, absolutely not.</strong> Sensitive student details such as full transcripts, dates of birth, and home addresses are never published publicly on the network.
          </p>
          <p>
            Only an anonymous, one-way digital fingerprint is anchored publicly. This fingerprint confirms authenticity without revealing any underlying personal information to unauthorized third parties.
          </p>
        </div>
      ),
    },
    {
      id: "priv-2",
      category: "privacy",
      badge: "GDPR & FERPA",
      question: "How does CVERIFIER comply with international privacy regulations like GDPR and FERPA?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Under GDPR (Europe) and FERPA (United States), student academic records must remain confidential and subject to student consent.
          </p>
          <p>
            Because student data is held securely off-network and only shared when the graduate explicitly provides their record, the platform fully respects student privacy rights and educational confidentiality regulations.
          </p>
        </div>
      ),
    },
    {
      id: "priv-3",
      category: "privacy",
      badge: "Right to be Forgotten",
      question: "How is the 'Right to be Forgotten' handled if a graduate requests data removal?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            If a graduate requests data deletion under privacy laws, the off-network document storage is deleted by the institution.
          </p>
          <p>
            Without the underlying document, the public digital fingerprint becomes an unreadable mathematical reference that can never be reversed or used to reconstruct the student's personal information.
          </p>
        </div>
      ),
    },
    {
      id: "priv-4",
      category: "privacy",
      badge: "Anti-Scraping",
      question: "How are graduates protected against automated scraping and recruitment spam?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Because the public registry does not list personal names, telephone numbers, or academic transcripts in plain text, automated web bots cannot scrape student contact lists or build marketing profiles.
          </p>
          <p>
            Information is only verified when a candidate purposefully presents their credentials to a prospective employer.
          </p>
        </div>
      ),
    },
    {
      id: "priv-5",
      category: "privacy",
      badge: "Selective Disclosure",
      question: "Can graduates choose when and with whom they share their qualifications?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            <strong>Yes.</strong> Graduates retain full sovereignty over their academic records.
          </p>
          <p>
            A student decides exactly when to present their degree during job applications or university admissions, ensuring no unauthorized institution can inspect records without consent.
          </p>
        </div>
      ),
    },

    // ═══════════════════════════════════════════════════════════
    // CATEGORY 4: EMPLOYER VERIFICATION & SECURITY (5 FAQs)
    // ═══════════════════════════════════════════════════════════
    {
      id: "ver-1",
      category: "verifier",
      badge: "Tamper Detection",
      question: "How does the system detect if an applicant altered their grades or degree title?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Each authentic diploma has a unique <strong>digital fingerprint</strong> generated at the moment of graduation.
          </p>
          <p>
            When an applicant submits their document, the Verifier Portal computes the fingerprint of the submitted document and compares it with the institution's official record. If even a single character, date, or grade was modified, the fingerprints will not match and the document is instantly flagged as altered.
          </p>
        </div>
      ),
    },
    {
      id: "ver-2",
      category: "verifier",
      badge: "Instant Checks",
      question: "How quickly can an employer verify a candidate's degree?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Verification takes <strong>less than two seconds</strong>.
          </p>
          <p>
            Employers simply enter the candidate's credential ID into the Verifier Portal to receive an instant validation report confirming the issuing university, graduation date, and active status—with no login fees or administrative delays.
          </p>
        </div>
      ),
    },
    {
      id: "ver-3",
      category: "verifier",
      badge: "Institutional Seal",
      question: "How does an employer know the diploma came from an accredited university?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Every diploma is cryptographically authorized by the official digital signature of the university registrar.
          </p>
          <p>
            The Verifier Portal checks this signature against the verified institutional directory, ensuring absolute certainty that the credential originated directly from the accredited university.
          </p>
        </div>
      ),
    },
    {
      id: "ver-4",
      category: "verifier",
      badge: "Independent Validation",
      question: "Can verification still be performed if the issuing university's website is offline?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            <strong>Yes.</strong> Because the credential records are anchored to a decentralized public network, verification does not depend on the university's local servers being active.
          </p>
          <p>
            Employers can verify credentials 24/7/365 with 100% uptime, regardless of institutional maintenance or server outages.
          </p>
        </div>
      ),
    },
    {
      id: "ver-5",
      category: "verifier",
      badge: "Audit Integrity",
      question: "Can an administrator or third party secretly alter an existing record?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            <strong>No.</strong> The core design ensures that once a credential is created, its historical record cannot be overwritten, deleted, or secretly changed by anyone.
          </p>
          <p>
            Any legitimate status updates (such as official revocations) are recorded as transparent, timestamped events, preventing unauthorized behind-the-scenes tampering.
          </p>
        </div>
      ),
    },

    // ═══════════════════════════════════════════════════════════
    // CATEGORY 5: UNIVERSITY ADMINISTRATION & ISSUANCE (5 FAQs)
    // ═══════════════════════════════════════════════════════════
    {
      id: "iss-1",
      category: "issuer",
      badge: "Registrar Workflow",
      question: "How does a university registrar issue digital degrees to graduating students?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Authorized registrars log into the Issuer Portal using their institutional credentials.
          </p>
          <p>
            The administrator enters the graduate's details (student identifier, degree title, graduation date), and the portal automatically creates the secure digital seal and delivers the credential directly to the student's digital wallet in moments.
          </p>
        </div>
      ),
    },
    {
      id: "iss-2",
      category: "issuer",
      badge: "Access Control",
      question: "How does the system prevent unauthorized staff or external parties from issuing degrees?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            The system employs strict role-based permission controls. Only authorized university registrar accounts registered in the institutional governance directory have permission to create credentials.
          </p>
          <p>
            Any attempt by an unauthorized account or outside entity to issue a diploma is automatically blocked and recorded in the audit log.
          </p>
        </div>
      ),
    },
    {
      id: "iss-3",
      category: "issuer",
      badge: "Revocation Protocol",
      question: "What happens if a degree is revoked due to academic dishonesty or issued by mistake?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            If a diploma must be annulled due to disciplinary action or administrative error, authorized university officials can mark the credential as <strong>Revoked</strong> through the Issuer Portal.
          </p>
          <p>
            Any future employer lookup will immediately display a clear "Revoked / Annulled" notice, protecting institutional credibility while preserving a permanent audit record.
          </p>
        </div>
      ),
    },
    {
      id: "iss-4",
      category: "issuer",
      badge: "Licenses & Expiries",
      question: "Can institutions issue time-limited certifications, medical licenses, and micro-credentials?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            <strong>Yes.</strong> While university degrees are typically lifetime credentials with no expiration, professional certification boards can configure validity periods (such as 1 or 3 years).
          </p>
          <p>
            Once the validity period lapses, the Verifier Portal automatically reflects the expired status until the practitioner completes required continuing education or renewal.
          </p>
        </div>
      ),
    },
    {
      id: "iss-5",
      category: "issuer",
      badge: "Onboarding",
      question: "What technical infrastructure does a university need to begin issuing credentials?",
      answer: (
        <div className="space-y-2 text-white/70 text-xs md:text-sm leading-relaxed">
          <p>
            Universities require no complex servers or expensive on-premise hardware.
          </p>
          <p>
            Registrars can issue credentials directly through our streamlined web interface using standard institutional digital keys. Our team assists institutions with onboarding and integration into existing student information systems (SIS).
          </p>
        </div>
      ),
    },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    return activeCategory === "all" || faq.category === activeCategory;
  });

  return (
    <section id="faq" className="relative z-10 w-full py-20 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12 text-left">
        <span
          className="text-[#5ed29c] font-bold tracking-widest uppercase mb-3 inline-block"
          style={{
            fontSize: "11px",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          Frequently Asked Questions
        </span>
        <h2
          className="text-white font-extrabold uppercase tracking-tight text-3xl md:text-4xl lg:text-5xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          FREQUENTLY ASKED QUESTIONS<span className="text-[#5ed29c]">.</span>
        </h2>
        <p className="text-white/60 text-sm max-w-3xl mt-3 leading-relaxed">
          Clear answers for students, university administrators, and employers regarding academic credentials, tamper-proof security, student privacy, and global verification.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenIndex(0);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all duration-200 ${
                isActive
                  ? "bg-[#5ed29c] text-[#070b0a] font-bold shadow-lg shadow-[#5ed29c]/20 scale-105"
                  : "bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white border border-white/10"
              }`}
            >
              <Icon size={15} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.id}
              className={`bento-glass-card rounded-2xl transition-all duration-300 overflow-hidden border ${
                isOpen ? "border-[#5ed29c]/40 bg-white/[0.03]" : "border-white/10 bg-white/[0.015]"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full p-5 md:p-6 text-left flex items-center justify-between gap-4 select-none"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#5ed29c]/10 text-[#5ed29c] border border-[#5ed29c]/20 shrink-0">
                    {faq.badge}
                  </span>
                  <h3
                    className={`text-sm md:text-base font-bold transition-colors ${
                      isOpen ? "text-[#5ed29c]" : "text-white"
                    }`}
                  >
                    {faq.question}
                  </h3>
                </div>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-300 shrink-0 ${
                    isOpen
                      ? "bg-[#5ed29c] text-[#070b0a] border-[#5ed29c] rotate-180"
                      : "bg-white/[0.04] text-white/60 border-white/10"
                  }`}
                >
                  <ChevronDown size={18} />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 md:px-6 pb-6 pt-2 border-t border-white/5 animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Help Card */}
      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/20 via-black/40 to-blue-950/20 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#5ed29c]/10 border border-[#5ed29c]/30 flex items-center justify-center text-[#5ed29c] shrink-0">
            <Sparkles size={20} />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Ready to test credential issuance or verification?</h4>
            <p className="text-white/60 text-xs">Launch the Student, Verifier, or University Issuer portal to explore the platform.</p>
          </div>
        </div>
        <a
          href="#portals"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("portals");
            if (el) {
              const yOffset = -20;
              const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }}
          className="btn-emerald text-xs shrink-0 active:scale-95"
        >
          Launch Portals
        </a>
      </div>
    </section>
  );
}
