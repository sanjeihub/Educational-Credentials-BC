import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield, GraduationCap, Cpu, BookOpen, Wallet, Info } from "lucide-react";
import { useWallet } from "../hooks/useWallet";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { account, chainId, isOwner, isIssuer, loading, connect } = useWallet();

  const shortAddress = account
    ? `${account.slice(0, 6)}...${account.slice(-4)}`
    : null;

  const scrollToFaq = (e) => {
    if (location.pathname === "/") {
      e.preventDefault();
      const el = document.getElementById("faq");
      if (el) {
        const yOffset = -20;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
    setIsOpen(false);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#5ed29c] flex items-center justify-center transition-transform group-hover:scale-105">
            <span className="text-[#070b0a] font-extrabold text-sm">C</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            CVERIFIER<span className="text-[#5ed29c]">.</span>
          </span>
        </Link>

        {/* Desktop Nav Links - Pill Segmented Bar */}
        <div className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-lg">
          <Link
            to="/"
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
              location.pathname === "/"
                ? "bg-[#5ed29c] text-[#070b0a] shadow-md shadow-[#5ed29c]/20"
                : "text-white/70 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            HOME
          </Link>
          <Link
            to="/student"
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 ${
              location.pathname === "/student"
                ? "bg-[#5ed29c] text-[#070b0a] shadow-md shadow-[#5ed29c]/20"
                : "text-white/70 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            <GraduationCap size={14} />
            <span>STUDENT</span>
          </Link>
          <Link
            to="/verifier"
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 ${
              location.pathname === "/verifier"
                ? "bg-[#5ed29c] text-[#070b0a] shadow-md shadow-[#5ed29c]/20"
                : "text-white/70 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            <Shield size={14} />
            <span>VERIFIER</span>
          </Link>
          <Link
            to="/issuer"
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 ${
              location.pathname === "/issuer"
                ? "bg-[#5ed29c] text-[#070b0a] shadow-md shadow-[#5ed29c]/20"
                : "text-white/70 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            <Cpu size={14} />
            <span>ISSUER</span>
          </Link>
          <a
            href="#faq"
            onClick={scrollToFaq}
            className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
          >
            <BookOpen size={14} />
            <span>FAQ</span>
          </a>
          <Link
            to="/about"
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 ${
              location.pathname === "/about"
                ? "bg-[#5ed29c] text-[#070b0a] shadow-md shadow-[#5ed29c]/20"
                : "text-white/70 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            <Info size={14} />
            <span>ABOUT</span>
          </Link>
        </div>

        {/* Wallet Connect Desktop Button */}
        <div className="hidden md:flex items-center gap-3">
          {account ? (
            <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              <div className="w-2 h-2 rounded-full bg-[#5ed29c] animate-pulse" />
              <span className="font-mono text-xs text-white/90">{shortAddress}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#5ed29c]/20 text-[#5ed29c] font-bold">
                {isOwner ? "Owner" : isIssuer ? "Issuer" : "Student"}
              </span>
            </div>
          ) : (
            <button
              onClick={connect}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-[#5ed29c] hover:text-[#070b0a] text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-all duration-200"
            >
              <Wallet size={14} />
              <span>{loading ? "Connecting..." : "Connect Wallet"}</span>
            </button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-[#070b0a]/98 z-40 flex flex-col items-center justify-center gap-4 md:hidden px-6">
          <button
            className="absolute top-4 right-6 text-white p-2"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          
          <Link
            to="/"
            className={`w-full max-w-xs py-3 px-6 rounded-full text-center font-bold text-sm uppercase tracking-wider transition-all ${
              location.pathname === "/"
                ? "bg-[#5ed29c] text-[#070b0a]"
                : "bg-white/[0.04] text-white border border-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            HOME
          </Link>
          <Link
            to="/student"
            className={`w-full max-w-xs py-3 px-6 rounded-full text-center font-bold text-sm uppercase tracking-wider transition-all ${
              location.pathname === "/student"
                ? "bg-[#5ed29c] text-[#070b0a]"
                : "bg-white/[0.04] text-white border border-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            STUDENT PORTAL
          </Link>
          <Link
            to="/verifier"
            className={`w-full max-w-xs py-3 px-6 rounded-full text-center font-bold text-sm uppercase tracking-wider transition-all ${
              location.pathname === "/verifier"
                ? "bg-[#5ed29c] text-[#070b0a]"
                : "bg-white/[0.04] text-white border border-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            VERIFIER PORTAL
          </Link>
          <Link
            to="/issuer"
            className={`w-full max-w-xs py-3 px-6 rounded-full text-center font-bold text-sm uppercase tracking-wider transition-all ${
              location.pathname === "/issuer"
                ? "bg-[#5ed29c] text-[#070b0a]"
                : "bg-white/[0.04] text-white border border-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            ISSUER PORTAL
          </Link>
          <a
            href="#faq"
            onClick={scrollToFaq}
            className="w-full max-w-xs py-3 px-6 rounded-full text-center font-bold text-sm uppercase tracking-wider bg-white/[0.04] text-white border border-white/10"
          >
            FREQUENTLY ASKED QUESTIONS
          </a>
          <Link
            to="/about"
            className={`w-full max-w-xs py-3 px-6 rounded-full text-center font-bold text-sm uppercase tracking-wider transition-all ${
              location.pathname === "/about"
                ? "bg-[#5ed29c] text-[#070b0a]"
                : "bg-white/[0.04] text-white border border-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            ABOUT CVERIFIER
          </Link>


          <div className="mt-4">
            {account ? (
              <div className="text-center font-mono text-xs text-[#5ed29c]">
                Connected: {shortAddress}
              </div>
            ) : (
              <button
                onClick={() => {
                  connect();
                  setIsOpen(false);
                }}
                className="px-6 py-3 rounded-full bg-[#5ed29c] text-[#070b0a] font-bold uppercase text-xs tracking-wider"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}



