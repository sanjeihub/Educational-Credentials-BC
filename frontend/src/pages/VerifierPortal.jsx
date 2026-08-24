import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ethers } from "ethers";
import { useWallet } from "../hooks/useWallet";
import Navbar from "../components/Navbar";
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  AlertTriangle,
  Lock,
  ExternalLink,
  KeyRound,
  FileCheck,
  Fingerprint,
  Sparkles,
  RefreshCw,
  Wallet,
} from "lucide-react";

export default function VerifierPortal() {
  const { contract, loading, connect, account } = useWallet();

  const [verifyMethod, setVerifyMethod] = useState("tokenId");
  const [tokenId, setTokenId] = useState("");
  const [walletAddress, setWalletAddress] = useState("");

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const handleVerify = useCallback(
    async (e) => {
      e.preventDefault();
      if (!contract) return;

      try {
        setVerifying(true);
        setError(null);
        setResult(null);

        let targetTokenId = tokenId;

        // If verifying by wallet address, scan for tokens owned by that address
        if (verifyMethod === "wallet") {
          const total = Number(await contract.totalCredentialsMinted());
          let found = false;

          for (let i = 1; i <= total && i <= 100; i++) {
            try {
              const owner = await contract.ownerOf(i);
              if (owner.toLowerCase() === walletAddress.toLowerCase()) {
                targetTokenId = String(i);
                found = true;
                break;
              }
            } catch {
              continue;
            }
          }

          if (!found) {
            setError(
              `No soulbound credentials discovered for wallet: ${walletAddress.slice(0, 10)}...`
            );
            setVerifying(false);
            return;
          }
        }

        const id = Number(targetTokenId);

        // 1. Check token exists
        const owner = await contract.ownerOf(id);

        // 2. Check soulbound lock status (ERC-5192)
        const locked = await contract.locked(id);

        // 3. Fetch full credential
        const cred = await contract.getCredential(id);

        // 4. Check validity
        const isValid = await contract.isCredentialValid(id);

        // 5. Determine status
        let status = "valid";
        let statusLabel = "AUTHENTIC & VERIFIED";
        let statusColor = "green";

        if (cred.revoked) {
          status = "revoked";
          statusLabel = "CREDENTIAL ANNULLED / REVOKED";
          statusColor = "red";
        } else if (
          cred.expiryAt !== 0n &&
          BigInt(Math.floor(Date.now() / 1000)) > cred.expiryAt
        ) {
          status = "expired";
          statusLabel = "CREDENTIAL EXPIRED";
          statusColor = "amber";
        }

        // 6. Format dates
        const issuedDate = new Date(
          Number(cred.issuedAt) * 1000
        ).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

        const expiryDate =
          cred.expiryAt === 0n
            ? "No Expiry (Lifetime)"
            : new Date(Number(cred.expiryAt) * 1000).toLocaleDateString(
                "en-US",
                { year: "numeric", month: "long", day: "numeric" }
              );

        setResult({
          tokenId: targetTokenId,
          owner,
          issuer: cred.issuer,
          ipfsCID: cred.ipfsCID,
          documentHash: cred.documentHash,
          issuedDate,
          expiryDate,
          revoked: cred.revoked,
          locked,
          isValid,
          status,
          statusLabel,
          statusColor,
        });
      } catch (err) {
        setError(err.reason || err.message || "On-chain verification query failed");
      } finally {
        setVerifying(false);
      }
    },
    [contract, verifyMethod, tokenId, walletAddress]
  );

  const handleHashVerification = useCallback(async () => {
    if (!contract || !result || !result.documentHash) return;

    try {
      const inputHash = prompt(
        "Enter student Keccak-256 document hash to compare against on-chain record:"
      );
      if (!inputHash) return;

      const matches = await contract.verifyDocumentHash(
        Number(result.tokenId),
        inputHash.trim()
      );

      if (matches) {
        alert(
          "✅ Cryptographic Match Verified!\nThe off-chain document digest precisely matches the on-chain Keccak-256 anchor."
        );
      } else {
        alert(
          "❌ Hash Mismatch Detected!\nThe supplied document digest differs from the on-chain immutable record. Possible document tampering."
        );
      }
    } catch (err) {
      alert(`Verification Error: ${err.message}`);
    }
  }, [contract, result]);

  return (
    <div className="relative min-h-screen w-full bg-[#070b0a] text-white overflow-hidden">
      {/* Background gradients and glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 80% 15%, rgba(96, 165, 250, 0.08), transparent 50%)",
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
            DECENTRALIZED VERIFIER<span className="text-blue-400">.</span>
          </h1>
          <p className="text-white/60 text-sm max-w-2xl mt-2 leading-relaxed">
            Execute sub-second cryptographic queries directly against EVM smart contracts. Confirm institutional issuance provenance, non-transferable Soulbound status, and compare Keccak-256 document digests without middleman fees.
          </p>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ─── Left Bento: Verification Input (5 cols) ─── */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bento-glass-card p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <ShieldCheck size={18} />
                  </div>
                  <h2 className="text-lg font-bold text-white tracking-tight">
                    Verify Qualification
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-white/40">EVM RPC</span>
              </div>

              {/* Method Selector Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-white/[0.03] border border-white/10 rounded-xl mb-6">
                <button
                  onClick={() => setVerifyMethod("tokenId")}
                  className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    verifyMethod === "tokenId"
                      ? "bg-blue-500 text-[#070b0a] shadow"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  By Token ID
                </button>
                <button
                  onClick={() => setVerifyMethod("wallet")}
                  className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    verifyMethod === "wallet"
                      ? "bg-blue-500 text-[#070b0a] shadow"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  By Student Wallet
                </button>
              </div>

              <form onSubmit={handleVerify} className="space-y-4">
                {verifyMethod === "tokenId" ? (
                  <div>
                    <label className="dark-label">Credential Token ID</label>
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
                ) : (
                  <div>
                    <label className="dark-label">Student Wallet Address</label>
                    <input
                      type="text"
                      className="dark-input font-mono text-xs"
                      placeholder="0x..."
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                      required
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!contract || verifying}
                  className="w-full py-3 px-4 rounded-xl bg-blue-500 hover:bg-blue-400 text-[#070b0a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50"
                >
                  {verifying ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      <span>Querying Blockchain...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={16} />
                      <span>Run Verification Query</span>
                    </>
                  )}
                </button>
              </form>

              {!contract && (
                <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
                  <AlertTriangle size={14} className="shrink-0" />
                  <span>Connect MetaMask to query smart contract state directly.</span>
                </div>
              )}
            </div>
          </div>

          {/* ─── Right Bento: Verification Result (7 cols) ─── */}
          <div className="lg:col-span-7 space-y-6">
            {result ? (
              <div className="bento-glass-card p-6 md:p-8 space-y-6">
                {/* Result Header Banner */}
                <div
                  className={`p-4 rounded-xl border flex items-center justify-between ${
                    result.statusColor === "green"
                      ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-400"
                      : result.statusColor === "red"
                      ? "bg-rose-950/30 border-rose-500/40 text-rose-400"
                      : "bg-amber-950/30 border-amber-500/40 text-amber-400"
                  }`}
                >
                  <div className="flex items-center gap-2.5 font-bold text-sm tracking-wide">
                    {result.statusColor === "green" ? (
                      <CheckCircle2 size={20} />
                    ) : (
                      <AlertTriangle size={20} />
                    )}
                    <span>{result.statusLabel}</span>
                  </div>
                  <span className="font-mono text-xs text-white/60">
                    Token #{result.tokenId}
                  </span>
                </div>

                {/* On-Chain Credential Parameters */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-white/50">Student Wallet:</span>
                    <span className="font-mono text-white/90">{result.owner}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-white/50">Issuing Registrar:</span>
                    <span className="font-mono text-white/90">{result.issuer}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-white/50">Issued Timestamp:</span>
                    <span className="text-white/90">{result.issuedDate}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-white/50">Expiry Status:</span>
                    <span className="text-white/90">{result.expiryDate}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-white/50">ERC-5192 Soulbound:</span>
                    <span className="text-[#5ed29c] font-mono font-bold">
                      {result.locked ? "🔒 Locked (Non-transferable)" : "⚠️ Transferable"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 py-1">
                    <span className="text-white/50">Keccak-256 Document Hash:</span>
                    <span className="font-mono text-[11px] text-blue-300 break-all bg-black/60 p-2 rounded border border-white/5">
                      {result.documentHash}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.ipfsCID && (
                    <a
                      href={`https://ipfs.io/ipfs/${result.ipfsCID}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost flex items-center justify-center gap-2 text-xs"
                    >
                      <ExternalLink size={14} className="text-blue-400" />
                      <span>View IPFS Metadata</span>
                    </a>
                  )}

                  {result.status === "valid" && (
                    <button
                      onClick={handleHashVerification}
                      className="btn-emerald flex items-center justify-center gap-2 text-xs"
                    >
                      <Fingerprint size={14} />
                      <span>Compare Document Hash</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bento-glass-card p-12 text-center">
                <ShieldCheck size={48} className="text-white/20 mx-auto mb-4" />
                <h3 className="text-white font-bold text-base mb-1">Ready for Cryptographic Verification</h3>
                <p className="text-white/50 text-xs max-w-sm mx-auto leading-relaxed">
                  Enter a token ID or student public wallet address on the left to verify degree authenticity instantly on the EVM ledger.
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 text-rose-400 text-xs font-mono break-all flex items-start gap-2">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* ─── Bottom Bento: How Verification Works (12 cols) ─── */}
          <div className="lg:col-span-12">
            <div className="bento-glass-card p-6 md:p-8">
              <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-blue-400" />
                Six-Step Cryptographic Verification Pipeline
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                {[
                  { step: "01", title: "Input Query", desc: "Verifier provides Token ID or Student Address." },
                  { step: "02", title: "ownerOf()", desc: "Query confirms token ownership on-chain." },
                  { step: "03", title: "locked()", desc: "EIP-5192 validates Soulbound non-transferability." },
                  { step: "04", title: "getCredential()", desc: "Fetches issuer address and Keccak-256 hash." },
                  { step: "05", title: "IPFS Pull", desc: "Resolves immutable transcript from Pinata CID." },
                  { step: "06", title: "Zero Fees", desc: "Instant mathematical certainty with 0 overhead." },
                ].map((item) => (
                  <div key={item.step} className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="font-mono text-blue-400 font-bold text-xs block mb-1">
                      {item.step}
                    </span>
                    <h5 className="font-bold text-white mb-1">{item.title}</h5>
                    <p className="text-white/50 text-[11px] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
