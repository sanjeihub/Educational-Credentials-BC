import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ethers } from "ethers";
import { useWallet } from "../hooks/useWallet";
import Navbar from "../components/Navbar";
import {
  GraduationCap,
  Search,
  Lock,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  ArrowRight,
  Fingerprint,
  RefreshCw,
  Wallet,
} from "lucide-react";

export default function StudentPortal() {
  const { account, contract, loading, connect, isOwner, isIssuer } = useWallet();

  const [tokenId, setTokenId] = useState("");
  const [credential, setCredential] = useState(null);
  const [lookupError, setLookupError] = useState(null);
  const [isLocked, setIsLocked] = useState(null);

  // Bulk lookup: scan recent token IDs for this student
  const [myCredentials, setMyCredentials] = useState([]);
  const [scanning, setScanning] = useState(false);

  const handleLookup = useCallback(
    async (e) => {
      e.preventDefault();
      if (!contract || !tokenId) return;

      try {
        setLookupError(null);
        setCredential(null);
        setIsLocked(null);

        const id = Number(tokenId);

        // Check if locked (soulbound)
        const locked = await contract.locked(id);
        setIsLocked(locked);

        // Fetch credential data
        const cred = await contract.getCredential(id);
        setCredential(cred);
      } catch (err) {
        setLookupError(err.reason || err.message || "Lookup failed");
      }
    },
    [contract, tokenId]
  );

  const handleScanMyCredentials = useCallback(async () => {
    if (!contract || !account) return;

    try {
      setScanning(true);
      setMyCredentials([]);

      const total = Number(await contract.totalCredentialsMinted());
      const found = [];

      // Scan all token IDs (this is fine for testnet; production would use events)
      for (let i = 1; i <= total && i <= 100; i++) {
        try {
          const owner = await contract.ownerOf(i);
          if (owner.toLowerCase() === account.toLowerCase()) {
            const cred = await contract.getCredential(i);
            const locked = await contract.locked(i);
            found.push({ tokenId: i, ...cred, locked });
          }
        } catch {
          // Token doesn't exist, skip
        }
      }

      setMyCredentials(found);
    } catch (err) {
      setLookupError(err.message);
    } finally {
      setScanning(false);
    }
  }, [contract, account]);

  const formatDate = (timestamp) => {
    if (!timestamp || timestamp === 0n) return "No expiry (Lifetime)";
    return new Date(Number(timestamp) * 1000).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#070b0a] text-white overflow-hidden">
      {/* Background gradients and glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 20% 15%, rgba(94, 210, 156, 0.08), transparent 50%)",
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
        {/* Page Header */}
        <div className="mb-10 text-left">
          <h1
            className="text-white font-extrabold uppercase tracking-tight text-3xl md:text-5xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            STUDENT SOUL-WALLET<span className="text-[#5ed29c]">.</span>
          </h1>
          <p className="text-white/60 text-sm max-w-2xl mt-2 leading-relaxed">
            View, verify, and export your non-transferable Soulbound Credentials. Your educational accomplishments are cryptographically pinned to your wallet address with zero risk of counterfeiting or unauthorized transfers.
          </p>
        </div>


        {/* If Wallet Not Connected */}
        {!account ? (
          <div className="bento-glass-card p-12 text-center max-w-xl mx-auto my-12 border-dashed border-white/20">
            <div className="w-16 h-16 rounded-2xl bg-[#5ed29c]/10 border border-[#5ed29c]/30 text-[#5ed29c] flex items-center justify-center mx-auto mb-5">
              <Wallet size={32} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Connect Your Web3 Wallet</h2>
            <p className="text-white/60 text-sm mb-6 max-w-md mx-auto">
              Please connect your MetaMask wallet to query and showcase your verified Soulbound degrees and diplomas.
            </p>
            <button onClick={connect} disabled={loading} className="btn-emerald">
              <Wallet size={16} />
              <span>{loading ? "Connecting..." : "Connect MetaMask Wallet"}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* ─── Left Bento: Manual Lookup (5 cols) ─── */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bento-glass-card p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#5ed29c]/10 border border-[#5ed29c]/30 flex items-center justify-center text-[#5ed29c]">
                      <Search size={18} />
                    </div>
                    <h2 className="text-lg font-bold text-white tracking-tight">
                      Lookup Credential
                    </h2>
                  </div>
                  <span className="text-[11px] font-mono text-white/40">QUERY RPC</span>
                </div>

                <form onSubmit={handleLookup} className="space-y-4">
                  <div>
                    <label className="dark-label">On-Chain Token ID</label>
                    <input
                      type="number"
                      className="dark-input font-mono"
                      placeholder="e.g. 1"
                      min="1"
                      value={tokenId}
                      onChange={(e) => setTokenId(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-emerald w-full">
                    <Search size={16} />
                    <span>Query On-Chain State</span>
                  </button>
                </form>

                {/* Single Lookup Result */}
                {credential && (
                  <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-base">
                        Credential #{tokenId}
                      </span>
                      <span
                        className={`px-2.5 py-1 text-xs font-mono font-bold rounded-full border ${
                          credential.revoked
                            ? "bg-rose-500/10 text-rose-400 border-rose-500/30"
                            : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        }`}
                      >
                        {credential.revoked ? "🚫 Revoked" : "✅ Valid & Active"}
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2.5 text-xs">
                      <InfoRow label="Student Holder" value={credential.student} mono />
                      <InfoRow label="Issuer Authority" value={credential.issuer} mono />
                      <InfoRow label="Issued At" value={formatDate(credential.issuedAt)} />
                      <InfoRow label="Expires At" value={formatDate(credential.expiryAt)} />
                      <InfoRow label="Keccak-256 Hash" value={credential.documentHash} mono small />
                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className="text-white/40">Soulbound Lock:</span>
                        <span className="text-[#5ed29c] font-mono flex items-center gap-1 font-bold">
                          <Lock size={12} /> {isLocked ? "Locked (ERC-5192)" : "Unlocked"}
                        </span>
                      </div>
                    </div>

                    {credential.ipfsCID && (
                      <a
                        href={`https://ipfs.io/ipfs/${credential.ipfsCID}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost w-full flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={14} className="text-[#5ed29c]" />
                        <span>View IPFS Metadata CID</span>
                      </a>
                    )}
                  </div>
                )}

                {lookupError && (
                  <div className="mt-4 p-3.5 bg-rose-950/30 border border-rose-500/30 rounded-xl text-rose-400 text-xs font-mono break-all flex items-start gap-2">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <span>{lookupError}</span>
                  </div>
                )}
              </div>
            </div>

            {/* ─── Right Bento: My Credentials Scanner (7 cols) ─── */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bento-glass-card p-6 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <GraduationCap size={20} className="text-[#5ed29c]" />
                      <h2 className="text-lg font-bold text-white tracking-tight">
                        My Soulbound Qualifications
                      </h2>
                    </div>
                    <p className="text-white/50 text-xs font-mono">
                      Bound to: <span className="text-white/90">{account}</span>
                    </p>
                  </div>

                  <button
                    onClick={handleScanMyCredentials}
                    disabled={scanning}
                    className="btn-ghost text-xs self-start sm:self-auto"
                  >
                    <RefreshCw size={14} className={scanning ? "animate-spin text-[#5ed29c]" : "text-[#5ed29c]"} />
                    <span>{scanning ? "Scanning Ledger..." : "Scan Blockchain"}</span>
                  </button>
                </div>

                {/* Scanned Credentials List */}
                {myCredentials.length > 0 ? (
                  <div className="space-y-4">
                    <p className="text-xs text-white/60 font-mono">
                      Found <strong className="text-white">{myCredentials.length}</strong> Soulbound Credential(s):
                    </p>

                    <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                      {myCredentials.map((cred) => (
                        <div
                          key={cred.tokenId}
                          className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white font-mono text-sm">
                                Token #{cred.tokenId}
                              </span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/70">
                                ERC-5192
                              </span>
                            </div>
                            <span
                              className={`px-2.5 py-0.5 text-[11px] font-mono font-bold rounded-full border ${
                                cred.revoked
                                  ? "bg-rose-500/10 text-rose-400 border-rose-500/30"
                                  : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                              }`}
                            >
                              {cred.revoked ? "Revoked" : "Authentic"}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-white/60">
                            <div>
                              <span className="text-white/40">Issued: </span>
                              <span className="text-white/80">{formatDate(cred.issuedAt)}</span>
                            </div>
                            <div>
                              <span className="text-white/40">Expires: </span>
                              <span className="text-white/80">{formatDate(cred.expiryAt)}</span>
                            </div>
                            <div className="md:col-span-2">
                              <span className="text-white/40">IPFS CID: </span>
                              <span className="font-mono text-[11px] text-[#5ed29c] break-all">
                                {cred.ipfsCID}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 px-4">
                    <GraduationCap size={40} className="text-white/20 mx-auto mb-3" />
                    <p className="text-white/60 text-sm font-medium">No Soulbound Credentials detected yet</p>
                    <p className="text-white/40 text-xs mt-1 max-w-sm mx-auto">
                      Click "Scan Blockchain" above to check the smart contract for credentials issued to your wallet address.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* ─── Bottom Bento: SDG 4 Alignment & Privacy (12 cols) ─── */}
            <div className="lg:col-span-12">
              <div className="bento-glass-card p-6 md:p-8 border-emerald-500/20 bg-emerald-950/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base mb-1">
                      Democratized Qualification Portability (UN SDG 4.3 & 4.4)
                    </h3>
                    <p className="text-white/70 text-xs md:text-sm leading-relaxed max-w-4xl">
                      Your credentials are bound to your Soul-Wallet via ERC-5192 standard mechanics (<code className="text-emerald-300">0xb45a3c0e</code>). Unauthorized parties cannot transfer or sell your diplomas, and external employers can verify your accomplishments across the globe in milliseconds without incurring third-party background check fees.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function InfoRow({ label, value, mono, small }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1 border-b border-white/[0.03]">
      <span className="text-white/50">{label}:</span>
      <span
        className={`text-white/90 break-all text-right ${mono ? "font-mono" : ""} ${
          small ? "text-[10px]" : "text-xs"
        }`}
      >
        {value || "—"}
      </span>
    </div>
  );
}
