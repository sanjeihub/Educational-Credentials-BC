/**
 * Contract configuration — ABI, addresses, and network info.
 *
 * After deploying the contract, paste the deployment output here
 * or load it dynamically from deployments/<network>.json.
 */

// Minimal ABI for the functions the frontend needs
export const CREDENTIAL_NFT_ABI = [
  // ERC-721 metadata
  "function name() view returns (string)",
  "function symbol() view returns (string)",

  // ERC-5192
  "function locked(uint256 tokenId) view returns (bool)",
  "function supportsInterface(bytes4 interfaceId) view returns (bool)",

  // Minting
  "function safeMintSBT(address student, string ipfsCID, bytes32 documentHash, uint256 expiryAt) returns (uint256)",

  // Verification
  "function getCredential(uint256 tokenId) view returns (tuple(address student, address issuer, string ipfsCID, bytes32 documentHash, uint256 issuedAt, uint256 expiryAt, bool revoked))",
  "function isCredentialValid(uint256 tokenId) view returns (bool)",
  "function verifyDocumentHash(uint256 tokenId, bytes32 documentHash) view returns (bool)",
  "function ownerOf(uint256 tokenId) view returns (address)",

  // Revocation
  "function revokeCredential(uint256 tokenId)",

  // Issuer management
  "function approveIssuer(address issuer)",
  "function revokeIssuerApproval(address issuer)",
  "function approvedIssuers(address) view returns (bool)",
  "function totalCredentialsMinted() view returns (uint256)",

  // Owner
  "function owner() view returns (address)",

  // Events
  "event CredentialMinted(uint256 indexed tokenId, address indexed student, address indexed issuer, string ipfsCID, bytes32 documentHash, uint256 issuedAt, uint256 expiryAt)",
  "event CredentialRevoked(uint256 indexed tokenId, address indexed revokedBy, uint256 timestamp)",
];

// Default contract address — loads from environment or fallback defaults
export const CONTRACT_ADDRESSES = {
  hardhat: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  localhost: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  sepolia: import.meta.env.VITE_CONTRACT_ADDRESS_SEPOLIA || "",
  amoy: import.meta.env.VITE_CONTRACT_ADDRESS_AMOY || "",
};


// Network chain IDs
export const NETWORKS = {
  hardhat: { chainId: 31337, name: "Hardhat Local" },
  localhost: { chainId: 31337, name: "Localhost" },
  sepolia: { chainId: 11155111, name: "Sepolia Testnet" },
  amoy: { chainId: 80002, name: "Polygon Amoy" },
};

// RPC URLs for reading contract state without MetaMask
export const RPC_URLS = {
  sepolia: import.meta.env.VITE_SEPOLIA_RPC_URL || "",
  amoy: import.meta.env.VITE_AMOY_RPC_URL || "",
};

// Pinata configuration (for IPFS uploads)
// ⚠️ SECURITY: Only the public API key is exposed to the client.
// The secret key must NEVER be in VITE_* env vars — it would be
// visible in the browser's JS bundle via view-source.
// IPFS pinning should be done server-side via scripts/pinToIPFS.js
// or through a backend API endpoint.
export const PINATA_CONFIG = {
  apiKey: import.meta.env.VITE_PINATA_API_KEY || "",
  // secretKey is intentionally NOT exposed to the client
};
