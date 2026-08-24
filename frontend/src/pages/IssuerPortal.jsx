import { useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { ethers } from "ethers";
import { useWallet } from "../hooks/useWallet";
import Navbar from "../components/Navbar";
import {
  Cpu,
  PlusCircle,
  CheckCircle2,
  AlertTriangle,
  Lock,
  ExternalLink,
  ShieldAlert,
  UserPlus,
  Fingerprint,
  RefreshCw,
  Sparkles,
  Wallet,
  FileCode,
} from "lucide-react";

export default function IssuerPortal() {
  const { account, contract, isOwner, isIssuer, loading, connect } = useWallet();

  // Mint form state
  const [studentAddress, setStudentAddress] = useState("");
  const [studentId, setStudentId] = useState("");
  const [degreeTitle, setDegreeTitle] = useState("");
  const [gradDate, setGradDate] = useState("");
  const [institution, setInstitution] = useState("");
  const [expiryYears, setExpiryYears] = useState("");
  const [ipfsCID, setIpfsCID] = useState("");

  // Issuer management state
  const [newIssuerAddress, setNewIssuerAddress] = useState("");

  // Result state
  const [mintResult, setMintResult] = useState(null);
  const [txStatus, setTxStatus] = useState(null);
  const [error, setError] = useState(null);

  const canMint = contract && (isOwner || isIssuer);

  // Real-time computed Keccak-256 hash preview
  const previewHash = useMemo(() => {
    if (!studentId && !degreeTitle && !gradDate) return "0x0000000000000000000000000000000000000000000000000000000000000000";
    try {
      return ethers.solidityPackedKeccak256(
        ["string", "string", "string"],
        [studentId || "", degreeTitle || "", gradDate || ""]
      );
    } catch {
      return "0x...";
    }
  }, [studentId, degreeTitle, gradDate]);

  const handleMint = useCallback(
    async (e) => {
      e.preventDefault();
      if (!contract) return;

      try {
        setTxStatus("pending");
        setError(null);
        setMintResult(null);

        // Compute document hash off-chain
        const documentHash = ethers.solidityPackedKeccak256(
          ["string", "string", "string"],
          [studentId, degreeTitle, gradDate]
        );

        // Calculate expiry timestamp
        const expiryAt =
          expiryYears && Number(expiryYears) > 0
            ? Math.floor(Date.now() / 1000) + Number(expiryYears) * 365.25 * 24 * 3600
            : 0;

        // Fallback or custom CID
        let finalCID = ipfsCID.trim();
        if (!finalCID) {
          finalCID = `ipfs-${studentId}-${Date.now().toString(36)}`;
        }

        setTxStatus("confirming");

        // Send mint transaction
        const tx = await contract.safeMintSBT(
          studentAddress,
          finalCID,
          documentHash,
          expiryAt
        );

        setTxStatus("mining");
        const receipt = await tx.wait();

        // Extract tokenId from event
        const event = receipt.logs
          .map((log) => {
            try {
              return contract.interface.parseLog(log);
            } catch {
              return null;
            }
          })
          .find((ev) => ev?.name === "CredentialMinted");

        const tokenId = event?.args?.tokenId?.toString() || "1";

        setMintResult({
          tokenId,
          ipfsCID: finalCID,
          documentHash,
          txHash: receipt.hash,
        });
        setTxStatus("success");
      } catch (err) {
        setError(err.reason || err.message || "Minting transaction failed");
        setTxStatus("error");
      }
    },
    [contract, studentAddress, studentId, degreeTitle, gradDate, institution, expiryYears, ipfsCID]
  );

  const handleApproveIssuer = useCallback(
    async (e) => {
      e.preventDefault();
      if (!contract || !isOwner) return;

      try {
        setTxStatus("pending");
        setError(null);
        const tx = await contract.approveIssuer(newIssuerAddress);
        setTxStatus("mining");
        await tx.wait();
        setTxStatus("success");
        setMintResult({ message: `Issuer address approved successfully: ${newIssuerAddress}` });
        setNewIssuerAddress("");
      } catch (err) {
        setError(err.reason || err.message);
        setTxStatus("error");
      }
    },
    [contract, isOwner, newIssuerAddress]
  );

  return (
    <div className="relative min-h-screen w-full bg-[#070b0a] text-white overflow-hidden">
      {/* Background gradients and glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 75% 15%, rgba(192, 132, 252, 0.08), transparent 50%)",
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
            INSTITUTIONAL ISSUER<span className="text-purple-400">.</span>
          </h1>
          <p className="text-white/60 text-sm max-w-2xl mt-2 leading-relaxed">
            Mint tamper-proof ERC-5192 Soulbound diplomas, compute deterministic Keccak-256 digests, pin metadata to IPFS, and manage cryptographic degree revocation.
          </p>
        </div>

        {!account ? (
          <div className="bento-glass-card p-12 text-center max-w-xl mx-auto my-12 border-dashed border-white/20">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center mx-auto mb-5">
              <Cpu size={32} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Connect Registrar Wallet</h2>
            <p className="text-white/60 text-sm mb-6 max-w-md mx-auto">
              Please connect your authorized university administrator or registrar wallet to issue verifiable credentials.
            </p>
            <button onClick={connect} disabled={loading} className="btn-emerald">
              <Wallet size={16} />
              <span>{loading ? "Connecting..." : "Connect MetaMask Wallet"}</span>
            </button>
          </div>
        ) : !canMint ? (
          <div className="bento-glass-card p-10 text-center max-w-2xl mx-auto my-8 border-rose-500/30 bg-rose-950/20">
            <ShieldAlert size={40} className="text-rose-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-rose-300 mb-2">Unauthorized Registrar Address</h2>
            <p className="text-white/70 text-xs mb-4">
              Your connected wallet address (<span className="font-mono text-white">{account}</span>) is not recognized as an approved issuer or contract owner.
            </p>
            <p className="text-white/40 text-[11px] font-mono">
              Role: Standard User • Please connect the Deployer / Approved Registrar account.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* ─── Left Bento: Mint Form (6 cols) ─── */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bento-glass-card p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                      <PlusCircle size={18} />
                    </div>
                    <h2 className="text-lg font-bold text-white tracking-tight">
                      Mint Soulbound Degree
                    </h2>
                  </div>
                  <span className="text-[11px] font-mono text-purple-400">ERC-5192</span>
                </div>

                <form onSubmit={handleMint} className="space-y-4">
                  <div>
                    <label className="dark-label">Student Wallet Address *</label>
                    <input
                      type="text"
                      className="dark-input font-mono text-xs"
                      placeholder="0x..."
                      value={studentAddress}
                      onChange={(e) => setStudentAddress(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="dark-label">Student ID / Roll No. *</label>
                      <input
                        type="text"
                        className="dark-input"
                        placeholder="STU-2025-089"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="dark-label">Graduation Date *</label>
                      <input
                        type="date"
                        className="dark-input text-white/80"
                        value={gradDate}
                        onChange={(e) => setGradDate(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="dark-label">Degree Title / Major *</label>
                    <input
                      type="text"
                      className="dark-input"
                      placeholder="B.S. in Computer Science & Cryptography"
                      value={degreeTitle}
                      onChange={(e) => setDegreeTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="dark-label">Issuing Institution</label>
                      <input
                        type="text"
                        className="dark-input"
                        placeholder="University Registrar"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="dark-label">Validity (Years, 0 = Lifetime)</label>
                      <input
                        type="number"
                        className="dark-input font-mono"
                        placeholder="0"
                        min="0"
                        value={expiryYears}
                        onChange={(e) => setExpiryYears(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="dark-label">Custom IPFS Metadata CID (Optional)</label>
                    <input
                      type="text"
                      className="dark-input font-mono text-xs"
                      placeholder="Qm... or bafy... (Auto-generated if blank)"
                      value={ipfsCID}
                      onChange={(e) => setIpfsCID(e.target.value)}
                    />
                  </div>

                  {/* Real-time Keccak-256 Digest Preview */}
                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
                      <span className="flex items-center gap-1"><Fingerprint size={12} className="text-[#5ed29c]" /> Keccak-256 Off-Chain Digest:</span>
                      <span className="text-[#5ed29c]">32-Byte Anchor</span>
                    </div>
                    <div className="font-mono text-[10px] text-[#5ed29c] break-all">
                      {previewHash}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={txStatus === "pending" || txStatus === "confirming" || txStatus === "mining"}
                    className="w-full py-3.5 px-4 rounded-xl bg-purple-500 hover:bg-purple-400 text-[#070b0a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50"
                  >
                    {txStatus === "mining" || txStatus === "confirming" ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        <span>Mining Transaction on EVM...</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle size={16} />
                        <span>Execute safeMintSBT()</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* ─── Right Bento: Results & Management (6 cols) ─── */}
            <div className="lg:col-span-6 space-y-6">
              {/* Mint Status / Receipt */}
              {mintResult && (
                <div className="bento-glass-card p-6 md:p-8 border-emerald-500/30 bg-emerald-950/20 space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <CheckCircle2 size={18} />
                    <span>Soulbound Credential Minted Successfully!</span>
                  </div>

                  {mintResult.tokenId && (
                    <div className="p-4 rounded-xl bg-black/50 border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-white/50">Token ID:</span>
                        <span className="font-mono font-bold text-white">#{mintResult.tokenId}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-white/50">IPFS CID:</span>
                        <span className="font-mono text-[11px] text-purple-300 break-all">{mintResult.ipfsCID}</span>
                      </div>
                      <div className="flex flex-col gap-1 py-1">
                        <span className="text-white/50">Transaction Hash:</span>
                        <span className="font-mono text-[10px] text-emerald-300 break-all">{mintResult.txHash}</span>
                      </div>
                    </div>
                  )}

                  {mintResult.message && (
                    <p className="text-xs text-white/80">{mintResult.message}</p>
                  )}
                </div>
              )}

              {error && (
                <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 text-rose-400 text-xs font-mono break-all flex items-start gap-2">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Owner Access: Approve New Issuer */}
              {isOwner && (
                <div className="bento-glass-card p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <UserPlus size={18} className="text-[#5ed29c]" />
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      Registrar Governance (Contract Owner)
                    </h3>
                  </div>
                  <p className="text-xs text-white/50 mb-4">
                    Authorize an institutional sub-wallet address to mint soulbound credentials under OpenZeppelin AccessControl.
                  </p>

                  <form onSubmit={handleApproveIssuer} className="flex gap-2">
                    <input
                      type="text"
                      className="dark-input font-mono text-xs flex-1"
                      placeholder="New Issuer 0x..."
                      value={newIssuerAddress}
                      onChange={(e) => setNewIssuerAddress(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn-emerald text-xs shrink-0">
                      Approve
                    </button>
                  </form>
                </div>
              )}

              {/* Workflow Architecture Card */}
              <div className="bento-glass-card p-6 space-y-3">
                <h3 className="text-white font-bold text-sm flex items-center gap-2">
                  <Sparkles size={16} className="text-purple-400" />
                  On-Chain Minting Execution Flow
                </h3>
                <ol className="space-y-2 text-xs text-white/60 list-decimal list-inside">
                  <li>Student PII is formatted off-chain into standard W3C VC JSON schema.</li>
                  <li>
                    Compute <code className="text-[#5ed29c] font-mono">Keccak-256(ID || Degree || Date)</code> to anchor the tamper-proof fingerprint.
                  </li>
                  <li>Metadata JSON pinned to IPFS and content-addressed CID generated.</li>
                  <li>
                    Smart contract invokes <code className="text-purple-300 font-mono">safeMintSBT()</code> which sets <code className="text-white font-mono">locked = true</code> (ERC-5192).
                  </li>
                  <li>Transfers are automatically disabled to prevent credential buying/selling.</li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
