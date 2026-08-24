import { ArrowRight, HelpCircle, ShieldCheck, Sparkles, CheckCircle2, Lock, Fingerprint, Award } from "lucide-react";
import { Link } from "react-router-dom";
import HlsVideo from "./HlsVideo";
import Navbar from "./Navbar";
import BentoPortals from "./BentoPortals";
import FAQSection from "./FAQSection";

export default function HeroSection() {
  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -20;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#070b0a]">

      {/* Background Video (60% Opacity) */}
      <HlsVideo />

      {/* Dark linear gradient from the left (#070b0a to transparent) */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: "linear-gradient(to right, #070b0a 0%, rgba(7, 11, 10, 0.85) 45%, transparent 80%)",
        }}
      />

      {/* Bottom-up gradient for readability */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(to top, #070b0a 0%, #070b0a 20%, rgba(7, 11, 10, 0.4) 60%, transparent 100%)",
        }}
      />

      {/* Three thin vertical grid lines (white/10 opacity) at 25%, 50%, 75% across desktop */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block z-[2]">
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "25%",
            width: "1px",
            background: "rgba(255, 255, 255, 0.1)",
          }}
        />
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "50%",
            width: "1px",
            background: "rgba(255, 255, 255, 0.1)",
          }}
        />
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "75%",
            width: "1px",
            background: "rgba(255, 255, 255, 0.1)",
          }}
        />
      </div>

      {/* Central SVG Glow */}
      <div className="absolute inset-0 pointer-events-none flex justify-center z-[2]">
        <svg
          className="absolute top-0 opacity-40"
          width="800"
          height="400"
          viewBox="0 0 800 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="30" result="blur" />
            </filter>
            <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5ed29c" />
              <stop offset="100%" stopColor="#0a4a3a" />
            </radialGradient>
          </defs>
          <ellipse
            cx="400"
            cy="100"
            rx="350"
            ry="120"
            fill="url(#glowGradient)"
            filter="url(#glow)"
          />
        </svg>
      </div>

      {/* Top Navigation */}
      <Navbar />

      {/* Hero Content Section */}
      <section className="relative z-10 min-h-[88vh] flex flex-col justify-center px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pt-28 pb-16">
        <div className="flex flex-col items-start text-left max-w-4xl">
          {/* Eyebrow in Plus Jakarta Sans, bold, 11px, color #5ed29c */}
          <div className="flex items-center gap-2 mb-4">
            <span
              className="text-[#5ed29c] font-bold tracking-widest uppercase inline-block"
              style={{
                fontSize: "11px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              UN SDG 4 QUALITY EDUCATION • DECENTRALIZED CREDENTIAL FRAMEWORK
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className="text-white font-extrabold uppercase tracking-tight leading-[1.02] mb-6"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(40px, 7vw, 72px)",
            }}
          >
            CRYPTOGRAPHICALLY<br />
            ANCHORED<br />
            CREDENTIALS<span className="text-[#5ed29c]">.</span>
          </h1>

          {/* Description */}
          <p
            className="text-white/70 mb-8 max-w-2xl leading-relaxed"
            style={{
              fontSize: "14px",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Eliminating degree fraud and qualification verification fees through ERC-5192 Soulbound Tokens. An immutable, tamper-proof academic framework aligned with UN SDG Targets 4.3 and 4.4 for global students, universities, and employers.
          </p>

          {/* CTA Action Buttons with Smooth Scroll */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#portals"
              onClick={scrollToSection("portals")}
              className="inline-flex items-center gap-2 rounded-full bg-[#5ed29c] text-[#070b0a] font-bold uppercase tracking-wider transition-all duration-200 hover:bg-[#4fc08a] hover:scale-105 active:scale-95 shadow-lg shadow-[#5ed29c]/20"
              style={{
                padding: "14px 28px",
                fontSize: "14px",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <span>Launch Portals</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#faq"
              onClick={scrollToSection("faq")}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] text-white hover:bg-white/[0.1] border border-white/10 font-bold uppercase tracking-wider transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              style={{
                padding: "14px 28px",
                fontSize: "14px",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <HelpCircle size={18} className="text-[#5ed29c]" />
              <span>Frequently Asked Questions</span>
            </a>
          </div>


          {/* Fast Stats Row */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10 max-w-lg w-full">
            <div>
              <div className="font-mono text-xl md:text-2xl font-bold text-white">ERC-5192</div>
              <div className="text-[11px] text-white/50 uppercase mt-0.5">Soulbound Standard</div>
            </div>
            <div>
              <div className="font-mono text-xl md:text-2xl font-bold text-[#5ed29c]">&lt; 1 sec</div>
              <div className="text-[11px] text-white/50 uppercase mt-0.5">Verification Speed</div>
            </div>
            <div>
              <div className="font-mono text-xl md:text-2xl font-bold text-white">$0.00</div>
              <div className="text-[11px] text-white/50 uppercase mt-0.5">Verification Fee</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Module Bento Box Ecosystem */}
      <div id="portals">
        <BentoPortals />
      </div>

      {/* FAQ Section in place of previous Module Framework */}
      <FAQSection />


      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-10 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-[#5ed29c] flex items-center justify-center text-[#070b0a] font-bold text-[10px]">
            C
          </div>
          <span className="text-white/80 font-medium">Cryptographically Anchored Educational Credentials</span>
        </div>
        <div className="flex items-center gap-6">
          <span>UN SDG Target 4.3 & 4.4</span>
          <span>ERC-5192 Soulbound</span>
          <span>IPFS Encrypted Storage</span>
        </div>
      </footer>
    </div>
  );
}


