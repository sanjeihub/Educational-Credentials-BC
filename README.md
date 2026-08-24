#  CVerifier — Cryptographically Anchored Educational Credentials

A decentralized application (dApp) for issuing, storing, and verifying tamper-proof academic credentials on the Ethereum blockchain. Built with **ERC-5192 Soulbound Tokens** — non-transferable NFTs that prevent credential fraud and enable instant, fee-free verification worldwide.

**Aligned with UN Sustainable Development Goal 4: Quality Education**
- Target 4.3 — Equal access to higher education
- Target 4.4 — Relevant skills for employment

(METAMASK NOT INCLUDED YET)

## Key Features

| Feature | Description |
|---------|-------------|
| **Soulbound Tokens (ERC-5192)** | Credentials are non-transferable — students can't sell or trade degrees |
| **Instant Verification** | Employers verify credentials on-chain in seconds, no third parties needed |
| **Zero Verification Fees** | Public blockchain means no中间商 or verification service costs |
| **Tamper-Proof** | Immutable on-chain record with Keccak-256 document hashing |
| **GDPR/FERPA Compliant** | Personal data stored on IPFS, only hashes on-chain |
| **IPFS Metadata** | Credential details stored on IPFS via Pinata for decentralized access |
| **Multi-Portal UI** | Separate interfaces for Issuers, Students, and Verifiers |



## Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    PRESENTATION TIER                      │
│               React.js + Tailwind CSS                     │
│  ┌──────────┐   ┌──────────┐   ┌──────────┐             │
│  │  Issuer   │   │ Student  │   │ Verifier │             │
│  │  Portal   │   │  Portal  │   │  Portal  │             │
│  └──────────┘   └──────────┘   └──────────┘             │
└──────────────────────────────────────────────────────────┘
                          │
                  Ethers.js + MetaMask
                          │
┌──────────────────────────────────────────────────────────┐
│                  APPLICATION / API TIER                   │
│            Wallet Management & Contract Calls             │
└──────────────────────────────────────────────────────────┘
                    │                          │
          ┌────────┴────────┐        ┌────────┴────────┐
          │   IPFS (Pinata)  │        │  EVM Blockchain  │
          │  Off-Chain Data  │        │  Smart Contract  │
          │  Credential JSON │        │  ERC-5192 SBT    │
          └─────────────────┘        └─────────────────┘
```

### Cryptographic Formulas

- **Document Hash:** `H_doc = Keccak-256(StudentID ‖ DegreeTitle ‖ GraduationDate)`
- **Digital Signature:** secp256k1 ECDSA (`ecrecover`) for institutional provenance
- **Token State:** `locked()` → always `true` (soulbound enforcement)

---

## Project Structure

```
cverifier/
├── contracts/
│   └── CredentialNFT.sol          # ERC-5192 Soulbound smart contract
├── test/
│   └── CredentialNFT.test.js      # 23 unit tests (Chai/Mocha)
├── scripts/
│   ├── deploy.js                  # Hardhat deployment script
│   └── pinToIPFS.js               # Pinata IPFS metadata uploader
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Landing page
│   │   ├── config.js              # Contract ABI + network config
│   │   ├── hooks/useWallet.js     # MetaMask connection hook
│   │   └── pages/
│   │       ├── IssuerPortal.jsx   # Mint credentials
│   │       ├── StudentPortal.jsx  # View credentials
│   │       └── VerifierPortal.jsx # Verify credentials
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
├── hardhat.config.js              # Hardhat configuration
├── .env.example                   # Environment template
└── package.json
```


## Tests

```bash
npx hardhat test
```

```
CredentialNFT
  Deployment
    ✔ should set the correct name and symbol
    ✔ should set deployer as owner
    ✔ should support ERC-165 and ERC-5192 interface
  Issuer Management
    ✔ owner can approve an issuer
    ✔ owner can revoke issuer approval
    ✔ non-owner cannot approve issuers
  Minting (safeMintSBT)
    ✔ approved issuer can mint a credential
    ✔ owner can also mint directly
    ✔ unauthorized address cannot mint
    ✔ cannot mint to zero address
    ✔ increments token IDs sequentially
  Soulbound (non-transferable)
    ✔ locked() returns true for minted tokens
    ✔ transferFrom reverts
    ✔ safeTransferFrom reverts
    ✔ approve reverts
    ✔ setApprovalForAll reverts
  Verification
    ✔ getCredential returns correct data
    ✔ isCredentialValid returns true for fresh credential
    ✔ verifyDocumentHash matches for correct hash
    ✔ verifyDocumentHash fails for wrong hash
  Revocation
    ✔ issuer can revoke a credential
    ✔ cannot revoke an already revoked credential
    ✔ revoked credential reports correct state

23 passing
```

## Security Model

| Concern | Solution |
|---------|----------|
| Credential selling | ERC-5192 Soulbound — transfers revert automatically |
| Data privacy (GDPR) | PII stored on IPFS, only hashes on-chain |
| Key exposure | Pinata secret key is server-side only, never in browser bundle |
| Contract tampering | OpenZeppelin audited libraries, immutable on-chain state |
| Revocation | Permanent `isRevoked` flag, publicly auditable |

## SDG 4 Alignment

This project directly supports the UN Sustainable Development Goals:

- **Target 4.3** — By eliminating verification fees and delays, credentials become accessible to graduates in developing nations who previously couldn't afford international credential verification.
- **Target 4.4** — Tamper-proof credentials ensure that employers can trust qualifications, reducing skill-matching friction in the global labor market.



## Tech Stack

| Layer | Technology |
|-------|-----------|
| Smart Contract | Solidity 0.8.20, OpenZeppelin 4.x, ERC-5192 |
| Development | Hardhat 2.x, Chai/Mocha, Ethers.js v6 |
| Frontend | React 18, Vite, Tailwind CSS |
| Wallet | MetaMask, EIP-1193 |
| Storage | IPFS via Pinata |
| Testnet | Sepolia, Polygon Amoy |



## Contract Functions

### Minting
```solidity
function safeMintSBT(
    address student,
    string calldata ipfsCID,
    bytes32 documentHash,
    uint256 expiryAt
) external returns (uint256)
```

### Verification
```solidity
function locked(uint256 tokenId) view returns (bool)         // Always true
function isCredentialValid(uint256 tokenId) view returns (bool)
function verifyDocumentHash(uint256 tokenId, bytes32 hash) view returns (bool)
function getCredential(uint256 tokenId) view returns (Credential)
```

### Revocation
```solidity
function revokeCredential(uint256 tokenId) external  // Owner/issuer only
```

##  Future Work

- **Zero-Knowledge Proofs (ZK-SNARKs)** — Selective disclosure (e.g., prove GPA > 3.5 without revealing full transcript)
- **W3C Decentralized Identifiers (DIDs)** — Cross-chain identity interoperability
- **Backend Pinning API** — Express server for secure IPFS pinning proxy
- **QR Code Sharing** — Scannable verification links for in-person credential checks



## License

MIT License — see [LICENSE](LICENSE)




