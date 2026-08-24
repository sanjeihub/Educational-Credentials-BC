import { useState } from "react";
import {
  BookOpen,
  Layers,
  Cpu,
  ShieldCheck,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lock,
  FileCheck,
  Globe,
  Database,
  KeyRound,
  ArrowRight,
  ChevronRight,
  Fingerprint,
} from "lucide-react";

export default function ModulesExplorer() {
  const [activeTab, setActiveTab] = useState(0);

  const modules = [
    {
      id: "module-1",
      number: "01",
      icon: Globe,
      badge: "UN SDG 4 Alignment",
      title: "Problem Definition & UN SDG Alignment",
      subtitle: "Eradicating credential fraud and democratizing qualification verification",
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 text-rose-400 font-semibold mb-2">
                <AlertTriangle size={18} />
                <span>Academic Credential Fraud Crisis</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Global degree mills, counterfeit diplomas, and forged academic transcripts severely erode trust in international qualification frameworks. Unregulated black markets sell forged certifications, damaging legitimate institutions and disadvantaging qualified candidates.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 text-amber-400 font-semibold mb-2">
                <Database size={18} />
                <span>Vulnerabilities of Legacy Systems</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Centralized SQL databases and physical paper registries suffer from single points of failure, cyber ransom threats, internal database tampering, and bureaucratic manual verifications that take weeks and incur heavy administrative overheads.
              </p>
            </div>
          </div>

          {/* SDG Alignment Matrix */}
          <div className="p-6 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
            <h4 className="text-emerald-400 font-bold text-base mb-3 flex items-center gap-2">
              <Sparkles size={18} />
              Strategic Alignment with UN Sustainable Development Goal 4
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-black/40 p-4 rounded-lg border border-emerald-500/20">
                <span className="text-xs font-mono uppercase px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  UN SDG Target 4.3
                </span>
                <h5 className="font-semibold text-white mt-2 mb-1">Equal Access to Higher Education</h5>
                <p className="text-white/70 text-xs leading-relaxed">
                  Eliminates extortionate third-party credential verification fees and enables refugees, migrant workers, and students globally to carry autonomous, tamper-proof academic proof anywhere.
                </p>
              </div>

              <div className="bg-black/40 p-4 rounded-lg border border-emerald-500/20">
                <span className="text-xs font-mono uppercase px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  UN SDG Target 4.4
                </span>
                <h5 className="font-semibold text-white mt-2 mb-1">Relevant Skills for Employment</h5>
                <p className="text-white/70 text-xs leading-relaxed">
                  Allows employers to verify specialized technical skills, accredited diplomas, and micro-credentials in sub-second latency with zero fraud risk.
                </p>
              </div>
            </div>
          </div>

          {/* Stakeholders Operational Boundaries */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-white font-bold text-sm mb-3">System Scope & Operational Stakeholders</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="font-semibold text-[#5ed29c] mb-1">🏛️ Issuing Authority</div>
                <p className="text-white/60">University Registrar / College with multi-signature or authorized governance wallets minting verifiable tokens.</p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="font-semibold text-blue-400 mb-1">🎒 Credential Holder</div>
                <p className="text-white/60">Student Soul-Wallet receiving bound, non-transferable ERC-5192 tokens with immutable cryptographic ownership.</p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="font-semibold text-purple-400 mb-1">🔍 Verifier Entity</div>
                <p className="text-white/60">Employers, licensing boards, and academic institutions verifying qualifications via open RPC calls at 0 cost.</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "module-2",
      number: "02",
      icon: BookOpen,
      badge: "Literature & Gaps",
      title: "Literature Survey & Identification of Research Gaps",
      subtitle: "Evaluating prior blockchain education systems and solving unresolved structural limitations",
      content: (
        <div className="space-y-6">
          {/* Prior works & taxonomy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
              <h4 className="text-[#5ed29c] font-bold text-sm mb-2">State of the Art in Blockchain Education</h4>
              <p className="text-white/70 text-xs leading-relaxed mb-3">
                Early pioneering projects like MIT Blockcerts introduced Bitcoin/Ethereum transaction OP_RETURN hash-anchoring, followed by peer-to-peer verification networks and consortium blockchains.
              </p>
              <ul className="space-y-1 text-xs text-white/60">
                <li className="flex items-center gap-1.5"><ChevronRight size={14} className="text-[#5ed29c]" /> MIT Blockcerts (Merkle tree anchoring)</li>
                <li className="flex items-center gap-1.5"><ChevronRight size={14} className="text-[#5ed29c]" /> OpenCerts (Ethereum schema standard)</li>
                <li className="flex items-center gap-1.5"><ChevronRight size={14} className="text-[#5ed29c]" /> W3C Verifiable Credentials Data Model</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
              <h4 className="text-white font-bold text-sm mb-2">Taxonomy of Educational Challenges</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white/[0.03] p-2.5 rounded border border-white/5">
                  <span className="text-amber-300 font-semibold block">Physical</span>
                  <span className="text-white/60">Paper loss, flood/fire destruction</span>
                </div>
                <div className="bg-white/[0.03] p-2.5 rounded border border-white/5">
                  <span className="text-rose-300 font-semibold block">Digital</span>
                  <span className="text-white/60">SQL injection, server outages</span>
                </div>
                <div className="bg-white/[0.03] p-2.5 rounded border border-white/5">
                  <span className="text-blue-300 font-semibold block">Financial</span>
                  <span className="text-white/60">$50–$150 per background check</span>
                </div>
                <div className="bg-white/[0.03] p-2.5 rounded border border-white/5">
                  <span className="text-emerald-300 font-semibold block">Social</span>
                  <span className="text-white/60">Erosion of institutional diploma value</span>
                </div>
              </div>
            </div>
          </div>

          {/* Three Core Research Gaps */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-400" />
              Three Core Research Gaps Resolved in This Framework
            </h4>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-lg bg-red-950/20 border border-red-500/20 flex gap-3">
                <span className="font-mono text-red-400 font-bold text-sm">01</span>
                <div>
                  <h5 className="font-bold text-red-300">Credential Transferability Flaw</h5>
                  <p className="text-white/70 mt-1 leading-relaxed">
                    Standard ERC-721 / ERC-1155 NFT models inherently permit holders to sell, lease, or transfer tokens via marketplaces. Academic achievements are bound to personal human capital and must never be transferable.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-950/20 border border-amber-500/20 flex gap-3">
                <span className="font-mono text-amber-400 font-bold text-sm">02</span>
                <div>
                  <h5 className="font-bold text-amber-300">Privacy Paradox (GDPR / FERPA Compliance)</h5>
                  <p className="text-white/70 mt-1 leading-relaxed">
                    Blockchains are immutable, while GDPR Article 17 demands the "Right to be Forgotten". Writing raw student names or transcripts on-chain violates privacy laws. Our architecture maintains raw PII strictly off-chain on encrypted IPFS with only irreversible cryptographic Keccak-256 hashes on-chain.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 flex gap-3">
                <span className="font-mono text-emerald-400 font-bold text-sm">03</span>
                <div>
                  <h5 className="font-bold text-emerald-300">Lack of Empirical Validation & High Gas Overhead</h5>
                  <p className="text-white/70 mt-1 leading-relaxed">
                    Many theoretical proposals fail to build real, low-cost dApps. We provide a full end-to-end working implementation deployed on Sepolia/Polygon Amoy testnets with optimized Solidity gas footprints and zero-fee verifier RPC access.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "module-3",
      number: "03",
      icon: Cpu,
      badge: "Tokenization Logic",
      title: "Architectural Choice & Tokenization Logic",
      subtitle: "EVM Layer-2 selection and ERC-5192 Minimal Soulbound Token mechanics",
      content: (
        <div className="space-y-6">
          {/* Comparative analysis */}
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.05] text-white/80 uppercase font-mono text-[11px]">
                <tr>
                  <th className="p-3">Evaluation Metric</th>
                  <th className="p-3 text-[#5ed29c]">Public EVM (Sepolia / Polygon Amoy)</th>
                  <th className="p-3 text-white/60">Permissioned Ledger (Hyperledger Fabric)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/70">
                <tr>
                  <td className="p-3 font-semibold text-white">Public Verifiability</td>
                  <td className="p-3 text-[#5ed29c]">Instant worldwide verification without API tokens or network membership</td>
                  <td className="p-3">Requires verifier to join consortium or consume closed gateway</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-white">Throughput & Finality</td>
                  <td className="p-3">Sub-second on L2 / 12s on Ethereum EVM testnets</td>
                  <td className="p-3">High throughput, but centralized RA nodes</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-white">Decentralization & Longevity</td>
                  <td className="p-3 text-[#5ed29c]">Tokens persist as long as the EVM operates, regardless of university closure</td>
                  <td className="p-3">Dependent on consortia maintaining infrastructure</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-white">Tooling Ecosystem</td>
                  <td className="p-3">Ethers.js, MetaMask, Hardhat, OpenZeppelin standard tooling</td>
                  <td className="p-3">Complex chaincode and proprietary node orchestration</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ERC-5192 Soulbound standard */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white font-bold text-sm flex items-center gap-2">
                <Lock size={16} className="text-[#5ed29c]" />
                ERC-5192: Minimal Soulbound Token Standard
              </h4>
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#5ed29c]/10 text-[#5ed29c] border border-[#5ed29c]/20">
                Interface ID: 0xb45a3c0e
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                <span className="text-[#5ed29c] font-semibold block mb-1">EIP-165 Detection</span>
                <p className="text-white/60">
                  Clients query <code className="text-[#5ed29c]">supportsInterface(0xb45a3c0e)</code> to automatically recognize non-transferable soulbound credentials.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                <span className="text-[#5ed29c] font-semibold block mb-1">locked(tokenId) State</span>
                <p className="text-white/60">
                  Returns permanent <code className="text-emerald-400">true</code>, emitting <code className="text-white/90">Locked(tokenId)</code> upon issuance to cement soul-binding.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                <span className="text-[#5ed29c] font-semibold block mb-1">Transfer Reverts</span>
                <p className="text-white/60">
                  <code className="text-rose-300">transferFrom</code> and <code className="text-rose-300">safeTransferFrom</code> are strictly overridden to revert with <code className="text-rose-400">ErrLocked()</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "module-4",
      number: "04",
      icon: Layers,
      badge: "Architecture & Cryptography",
      title: "System Architecture, Workflow Design & Cryptography",
      subtitle: "Four-tier architectural layout, Keccak-256 hash formulation, and verification pipelines",
      content: (
        <div className="space-y-6">
          {/* Four Tier Architecture */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-white font-bold text-sm mb-3">Four-Tier Architectural Layout</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20">
                <span className="font-mono text-[10px] text-emerald-400 uppercase font-bold block mb-1">Tier 1: Presentation</span>
                <h5 className="font-semibold text-white mb-1">React.js Web Portals</h5>
                <p className="text-white/60">Specialized dashboards for University Issuers, Student Wallets, and Public Verifiers.</p>
              </div>

              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-500/20">
                <span className="font-mono text-[10px] text-blue-400 uppercase font-bold block mb-1">Tier 2: Application</span>
                <h5 className="font-semibold text-white mb-1">Ethers.js & Web3 RPC</h5>
                <p className="text-white/60">MetaMask provider connection, cryptographic signing, and contract event hooks.</p>
              </div>

              <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/20">
                <span className="font-mono text-[10px] text-purple-400 uppercase font-bold block mb-1">Tier 3: Off-Chain IPFS</span>
                <h5 className="font-semibold text-white mb-1">Pinata IPFS Pinning</h5>
                <p className="text-white/60">Decentralized JSON metadata storage with content-addressed immutable CIDs.</p>
              </div>

              <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/20">
                <span className="font-mono text-[10px] text-amber-400 uppercase font-bold block mb-1">Tier 4: Blockchain</span>
                <h5 className="font-semibold text-white mb-1">Solidity Smart Contracts</h5>
                <p className="text-white/60">ERC-5192 SBT state machine, role-based access control, and revocation flags.</p>
              </div>
            </div>
          </div>

          {/* Cryptographic Formulation */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
              <Fingerprint size={16} className="text-[#5ed29c]" />
              Cryptographic Formulations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-black/50 border border-white/5 space-y-2">
                <span className="text-[#5ed29c] font-semibold block">Document Hash Formulation:</span>
                <div className="p-3 rounded bg-[#070b0a] font-mono text-white text-[12px] border border-white/10 text-center">
                  H<sub>doc</sub> = Keccak-256(StudentID || DegreeTitle || GraduationDate)
                </div>
                <p className="text-white/60 leading-relaxed">
                  Concatenates immutable student identifiers with academic specifics before hashing into a 32-byte cryptographic digest stored on-chain.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-black/50 border border-white/5 space-y-2">
                <span className="text-blue-400 font-semibold block">Digital Signatures & Provenance:</span>
                <div className="p-3 rounded bg-[#070b0a] font-mono text-blue-300 text-[12px] border border-white/10 text-center">
                  Signer = ecrecover(hash, v, r, s)
                </div>
                <p className="text-white/60 leading-relaxed">
                  secp256k1 ECDSA institutional signatures verify authorized registrar provenance directly on the EVM ledger without disclosing sensitive keys.
                </p>
              </div>
            </div>
          </div>

          {/* Core Operational Workflows */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-white font-bold text-sm mb-3">Core Operational Workflows</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                <span className="font-semibold text-[#5ed29c] block mb-1">1. Minting Workflow</span>
                <p className="text-white/60">
                  Student Data $\rightarrow$ IPFS JSON Upload $\rightarrow$ Keccak-256 hashing $\rightarrow$ <code className="text-white">safeMintSBT()</code> execution.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                <span className="font-semibold text-blue-400 block mb-1">2. Verification Workflow</span>
                <p className="text-white/60">
                  Verifier inputs Token ID/Address $\rightarrow$ Web3 RPC query $\rightarrow$ Verify <code className="text-white">locked()</code> & off-chain hash match.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                <span className="font-semibold text-rose-400 block mb-1">3. Revocation Protocol</span>
                <p className="text-white/60">
                  If degrees are annulled, authorized issuers toggle <code className="text-rose-300">isRevoked</code> flag, maintaining audit trails while invalidating status.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "module-5",
      number: "05",
      icon: Calendar,
      badge: "Planning & Feasibility",
      title: "Project Planning, Implementation & Feasibility",
      subtitle: "12-Week milestone execution roadmap and multidimensional feasibility assessment",
      content: (
        <div className="space-y-6">
          {/* Toolchain */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-white font-bold text-sm mb-3">Development Toolchain</h4>
            <div className="flex flex-wrap gap-2">
              {["Solidity (^0.8.20)", "Hardhat & Chai Tests", "Remix IDE", "OpenZeppelin Contracts", "React.js 18", "Tailwind CSS", "Ethers.js v6", "Pinata IPFS"].map((tool) => (
                <span key={tool} className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-white/80">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* 12-Week Execution Timeline */}
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-white font-bold text-sm mb-3">12-Week Execution Timeline</h4>
            <div className="space-y-2 text-xs">
              {[
                { weeks: "Weeks 1–3", phase: "Requirements Gathering & Smart Contract Drafting", desc: "Define ERC-5192 interface, access controls, and compile Solidity ^0.8.20." },
                { weeks: "Weeks 4–5", phase: "Unit Testing & IPFS Pinning Scripts", desc: "Chai/Mocha unit test suite covering minting, transfer reverts, and Pinata integration." },
                { weeks: "Weeks 6–8", phase: "Frontend dApp UI Development", desc: "Build responsive React Bento Box dashboards for Issuer, Student, and Verifier." },
                { weeks: "Weeks 9–10", phase: "Testnet Deployment & End-to-End Testing", desc: "Deploy contracts to Sepolia and Polygon Amoy testnets; conduct integration validation." },
                { weeks: "Weeks 11–12", phase: "Technical Documentation & Metric Gathering", desc: "Gather gas benchmark metrics, finalize SDG impact reports, and prepare project delivery." },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[#5ed29c] font-bold text-xs shrink-0">{item.weeks}</span>
                    <span className="text-white font-semibold">{item.phase}</span>
                  </div>
                  <span className="text-white/60 text-xs mt-1 sm:mt-0 sm:text-right">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Multidimensional Feasibility Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-2">
                <CheckCircle2 size={16} />
                <span>Technical Feasibility</span>
              </div>
              <p className="text-white/60 leading-relaxed">
                Leverages battle-tested OpenZeppelin contracts and standardized EVM standards compatible with standard developer workstations.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-2">
                <CheckCircle2 size={16} />
                <span>Financial Feasibility</span>
              </div>
              <p className="text-white/60 leading-relaxed">
                Zero infrastructure costs using public EVM testnets (faucets) and IPFS free tiers, requiring no expensive cloud server clusters.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-2">
                <CheckCircle2 size={16} />
                <span>Legal Feasibility</span>
              </div>
              <p className="text-white/60 leading-relaxed">
                Full GDPR and FERPA compliance through zero on-chain personal data storage, protecting student privacy rights indefinitely.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "module-6",
      number: "06",
      icon: Sparkles,
      badge: "Future Trajectories",
      title: "Future Work & Advanced Trajectories",
      subtitle: "Zero-Knowledge Proofs for selective disclosure and W3C Decentralized Identifiers",
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-950/30 to-purple-950/20 border border-indigo-500/30">
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm mb-3">
                <KeyRound size={18} />
                <span>Zero-Knowledge Proofs (ZK-SNARKs)</span>
              </div>
              <p className="text-white/70 text-xs leading-relaxed mb-4">
                Enable graduates to selectively disclose and cryptographically prove academic achievements without revealing full transcripts, underlying personal details, or sensitive course grades.
              </p>
              <div className="p-3 rounded-lg bg-black/40 border border-indigo-500/20 text-xs space-y-1">
                <div className="font-mono text-indigo-300">Example Proof: GPA &gt; 3.5 OR Degree Completed</div>
                <p className="text-white/50 text-[11px]">
                  Employers verify mathematical certainty of qualifications while student keeps course transcripts completely private.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-br from-teal-950/30 to-emerald-950/20 border border-teal-500/30">
              <div className="flex items-center gap-2 text-teal-400 font-bold text-sm mb-3">
                <Globe size={18} />
                <span>W3C Decentralized Identifiers (DIDs)</span>
              </div>
              <p className="text-white/70 text-xs leading-relaxed mb-4">
                Integrate universal W3C DID standards (<code className="text-teal-300">did:ion</code>, <code className="text-teal-300">did:cheqd</code>) with Soulbound Tokens for cross-chain and cross-border identity interoperability across global credential exchanges.
              </p>
              <div className="p-3 rounded-lg bg-black/40 border border-teal-500/20 text-xs space-y-1">
                <div className="font-mono text-teal-300">Self-Sovereign Identity (SSI) Portability</div>
                <p className="text-white/50 text-[11px]">
                  Universal wallets that allow multi-chain credential proof across Ethereum, Polygon, Polkadot, and Solana.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="modules" className="relative z-10 w-full py-20 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12 text-left">
        <span
          className="text-[#5ed29c] font-bold tracking-widest uppercase mb-3 inline-block"
          style={{
            fontSize: "11px",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          Research & Academic Specification
        </span>
        <h2
          className="text-white font-extrabold uppercase tracking-tight text-3xl md:text-4xl lg:text-5xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          THE 6-MODULE DECENTRALIZED FRAMEWORK<span className="text-[#5ed29c]">.</span>
        </h2>
        <p className="text-white/60 text-sm max-w-3xl mt-3">
          Explore the end-to-end technical, cryptographic, and socio-economic foundations driving cryptographically anchored educational credentials for UN SDG 4.
        </p>
      </div>

      {/* Module Selector Bento Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-8">
        {modules.map((m, idx) => {
          const Icon = m.icon;
          const isActive = activeTab === idx;
          return (
            <button
              key={m.id}
              onClick={() => setActiveTab(idx)}
              className={`p-3.5 rounded-xl text-left transition-all duration-200 flex flex-col justify-between ${
                isActive
                  ? "bg-[#5ed29c]/10 border-[#5ed29c] text-white shadow-lg shadow-[#5ed29c]/10"
                  : "bg-white/[0.02] border-white/10 text-white/60 hover:bg-white/[0.05] hover:text-white"
              } border`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className={`text-[11px] font-mono font-bold ${isActive ? "text-[#5ed29c]" : "text-white/40"}`}>
                  MODULE {m.number}
                </span>
                <Icon size={16} className={isActive ? "text-[#5ed29c]" : "text-white/40"} />
              </div>
              <span className="text-xs font-semibold line-clamp-1 leading-snug">
                {m.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Module Content Display Box */}
      <div className="bento-glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden">
        {/* Top header of active module */}
        <div className="border-b border-white/10 pb-6 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#5ed29c]/10 text-[#5ed29c] border border-[#5ed29c]/20 font-bold">
                MODULE {modules[activeTab].number}
              </span>
              <span className="text-xs text-white/40">Decentralized Credential Specification</span>
            </div>
            <h3 className="text-white text-xl md:text-2xl font-bold tracking-tight">
              {modules[activeTab].title}
            </h3>
            <p className="text-white/60 text-xs md:text-sm mt-1">
              {modules[activeTab].subtitle}
            </p>
          </div>
        </div>

        {/* Dynamic content */}
        <div>{modules[activeTab].content}</div>
      </div>
    </section>
  );
}
