import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, UserCheck, GraduationCap, Lock, CheckCircle2, QrCode, Cpu, Sparkles } from "lucide-react";

export default function BentoPortals() {
  const bentoModules = [
    {
      id: "student",
      title: "Student Soul-Wallet",
      role: "Student Portal",
      badge: "ERC-5192 Soulbound",
      icon: GraduationCap,
      accent: "#5ed29c",
      bgGlow: "rgba(94, 210, 156, 0.08)",
      borderColor: "rgba(94, 210, 156, 0.25)",
      description:
        "Non-transferable academic credentials anchored directly to student sovereign identity. Inspect verified degrees, export cryptographically verifiable proofs, and present credentials globally.",
      highlights: [
        "ERC-5192 Non-Transferable Soulbound Protocol",
        "Permanent identity binding prevents credential trading",
        "GDPR & FERPA compliant off-chain data preservation",
      ],
      link: "/student",
      actionText: "Launch Student Wallet",
    },
    {
      id: "verifier",
      title: "Decentralized Verifier",
      role: "Verifier Engine",
      badge: "Zero-Fee Validation",
      icon: ShieldCheck,
      accent: "#60a5fa",
      bgGlow: "rgba(96, 165, 250, 0.08)",
      borderColor: "rgba(96, 165, 250, 0.25)",
      description:
        "Permissionless sub-second verification executing directly against decentralized smart contracts. Validate on-chain credential lock status and verify document integrity without intermediary backlogs.",
      highlights: [
        "Cryptographic document digest verification",
        "Sub-second on-chain lock state validation",
        "Eliminates third-party background verification fees",
      ],
      link: "/verifier",
      actionText: "Launch Verifier Engine",
      featured: true,
    },
    {
      id: "issuer",
      title: "University Registrar",
      role: "Registrar Portal",
      badge: "Institutional Mint",
      icon: Cpu,
      accent: "#c084fc",
      bgGlow: "rgba(192, 132, 252, 0.08)",
      borderColor: "rgba(192, 132, 252, 0.25)",
      description:
        "Authorized administrative suite for accredited universities to anchor diplomas, pin tamper-evident IPFS metadata, execute verified token issuance, and maintain auditable revocation registries.",
      highlights: [
        "Institutional Role-Based Access Governance",
        "Decentralized content-addressed metadata pinning",
        "Transparent on-chain revocation & status registry",
      ],
      link: "/issuer",
      actionText: "Launch Registrar Portal",
    },
  ];


  return (
    <section className="relative z-10 w-full py-12 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span
            className="text-[#5ed29c] font-bold tracking-widest uppercase mb-2 inline-block text-[11px]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            STAKEHOLDER HUBS • CREDENTIAL INFRASTRUCTURE
          </span>
          <h2
            className="text-white font-extrabold uppercase tracking-tight text-3xl md:text-4xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            DECENTRALIZED PORTALS & WORKFLOWS<span className="text-[#5ed29c]">.</span>
          </h2>
        </div>
        <p className="text-white/60 text-xs md:text-sm max-w-md">
          Access the 3 core stakeholder modules engineered for university registrars, students, and employers.
        </p>
      </div>

      {/* 3-Module Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bentoModules.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="bento-glass-card p-6 md:p-8 flex flex-col justify-between group relative overflow-hidden"
              style={{
                background: `linear-gradient(180deg, ${item.bgGlow} 0%, rgba(255, 255, 255, 0.01) 100%)`,
              }}
            >
              {/* Corner decorative light */}
              <div
                className="absolute -top-16 -right-16 w-32 h-32 rounded-full opacity-30 blur-2xl pointer-events-none transition-opacity duration-300 group-hover:opacity-60"
                style={{ backgroundColor: item.accent }}
              />

              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: `${item.accent}15`,
                      borderColor: `${item.accent}30`,
                      color: item.accent,
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <span
                    className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border uppercase"
                    style={{
                      backgroundColor: `${item.accent}15`,
                      borderColor: `${item.accent}30`,
                      color: item.accent,
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-white/40 uppercase mb-1">
                  {item.role}
                </div>
                <h3
                  className="text-white text-xl font-bold mb-3 tracking-tight group-hover:text-white"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Feature Highlights */}
                <div className="space-y-2 mb-8">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/70">
                      <CheckCircle2 size={14} style={{ color: item.accent }} className="shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <Link
                to={item.link}
                className="w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider transition-all duration-200"
                style={{
                  backgroundColor: item.accent,
                  color: "#070b0a",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span>{item.actionText}</span>
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
