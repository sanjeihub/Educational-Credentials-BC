// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title CredentialNFT
 * @notice ERC-721 + ERC-5192 (Minimal Soulbound Token) for academic credentials.
 *
 *  Key invariants
 *  ──────────────
 *  • Tokens are non-transferable — transfer / safeTransferFrom revert.
 *  • Only the issuing authority (contract owner or approved issuer) can mint.
 *  • Each token carries an IPFS CID pointing to encrypted metadata and a
 *    keccak-256 document hash for on-chain verification.
 *  • Tokens can be revoked by the issuer; revocation is permanent and
 *    publicly auditable.
 *
 *  ERC-5192 interface detection (EIP-165):
 *    supportsInterface(0xb45a3c0e) → true
 */
contract CredentialNFT is ERC721, Ownable {
    using Counters for Counters.Counter;

    // ─── ERC-5192 interface ID ───────────────────────────────────────
    bytes4 private constant _ERC5192_INTERFACE_ID = 0xb45a3c0e;

    // ─── State ───────────────────────────────────────────────────────
    Counters.Counter private _tokenIdCounter;

    struct Credential {
        address student;          // Soul-bound holder
        address issuer;           // Address that minted the credential
        string  ipfsCID;          // IPFS CID for off-chain metadata
        bytes32 documentHash;     // keccak-256(StudentID || DegreeTitle || GradDate)
        uint256 issuedAt;         // Block timestamp of issuance
        uint256 expiryAt;         // 0 = no expiry
        bool    revoked;
    }

    mapping(uint256 => Credential) public credentials;

    // ─── Events ──────────────────────────────────────────────────────
    event CredentialMinted(
        uint256 indexed tokenId,
        address indexed student,
        address indexed issuer,
        string  ipfsCID,
        bytes32 documentHash,
        uint256 issuedAt,
        uint256 expiryAt
    );

    event CredentialRevoked(
        uint256 indexed tokenId,
        address indexed revokedBy,
        uint256 timestamp
    );

    // ─── Errors ──────────────────────────────────────────────────────
    error NotAuthorized();
    error InvalidAddress();
    error CredentialRevoked_(uint256 tokenId);
    error TokenLocked();
    error AlreadyRevoked(uint256 tokenId);
    error CredentialExpired(uint256 tokenId);

    // ─── Modifiers ───────────────────────────────────────────────────
    modifier onlyIssuer() {
        if (msg.sender != owner() && !approvedIssuers[msg.sender])
            revert NotAuthorized();
        _;
    }

    // Approved sub-issuers (e.g. department registrars)
    mapping(address => bool) public approvedIssuers;

    // ─── Constructor ─────────────────────────────────────────────────
    constructor() ERC721("CVerifier Credential", "CCRED") Ownable() {}

    // ─────────────────────────────────────────────────────────────────
    //  ERC-165 — interface detection
    // ─────────────────────────────────────────────────────────────────
    function supportsInterface(bytes4 interfaceId)
        public view override(ERC721) returns (bool)
    {
        return
            interfaceId == _ERC5192_INTERFACE_ID || super.supportsInterface(interfaceId);
    }

    // ─────────────────────────────────────────────────────────────────
    //  ERC-5192 — locked state query
    // ─────────────────────────────────────────────────────────────────
    /// @notice Returns true for every minted token (souls are non-transferable).
    function locked(uint256 tokenId) public view returns (bool) {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        return true;
    }

    // ─────────────────────────────────────────────────────────────────
    //  Soulbound enforcement — override transfer functions
    // ─────────────────────────────────────────────────────────────────
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal override {
        // Allow minting (from == address(0)) and burning (to == address(0))
        if (from != address(0) && to != address(0)) {
            revert TokenLocked();
        }
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }

    // Extra safety — override the public transfer functions directly
    function transferFrom(address, address, uint256) public pure override {
        revert TokenLocked();
    }

    function safeTransferFrom(address, address, uint256) public pure override {
        revert TokenLocked();
    }

    function safeTransferFrom(address, address, uint256, bytes memory)
        public pure override
    {
        revert TokenLocked();
    }

    function approve(address, uint256) public pure override {
        revert TokenLocked();
    }

    function setApprovalForAll(address, bool) public pure override {
        revert TokenLocked();
    }

    // ─────────────────────────────────────────────────────────────────
    //  Minting — Soulbound credential issuance
    // ─────────────────────────────────────────────────────────────────
    /**
     * @notice Mint a new soulbound credential to a student.
     * @param student       The student's wallet address (soul-bound holder).
     * @param ipfsCID       IPFS CID pointing to the credential metadata JSON.
     * @param documentHash  keccak-256(StudentID ‖ DegreeTitle ‖ GraduationDate).
     * @param expiryAt      Unix timestamp when credential expires (0 = never).
     */
    function safeMintSBT(
        address student,
        string  calldata ipfsCID,
        bytes32 documentHash,
        uint256 expiryAt
    ) external onlyIssuer returns (uint256) {
        if (student == address(0)) revert InvalidAddress();

        _tokenIdCounter.increment();
        uint256 newTokenId = _tokenIdCounter.current();

        _safeMint(student, newTokenId);

        credentials[newTokenId] = Credential({
            student:      student,
            issuer:       msg.sender,
            ipfsCID:      ipfsCID,
            documentHash: documentHash,
            issuedAt:     block.timestamp,
            expiryAt:     expiryAt,
            revoked:      false
        });

        emit CredentialMinted(
            newTokenId,
            student,
            msg.sender,
            ipfsCID,
            documentHash,
            block.timestamp,
            expiryAt
        );

        return newTokenId;
    }

    // ─────────────────────────────────────────────────────────────────
    //  Verification helpers
    // ─────────────────────────────────────────────────────────────────

    /// @notice Check whether a credential is currently valid (not revoked, not expired).
    function isCredentialValid(uint256 tokenId) external view returns (bool) {
        Credential storage c = credentials[tokenId];
        if (c.revoked) return false;
        if (c.expiryAt != 0 && block.timestamp > c.expiryAt) return false;
        return true;
    }

    /// @notice Returns the full credential struct for off-chain inspection.
    function getCredential(uint256 tokenId)
        external view
        returns (Credential memory)
    {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        return credentials[tokenId];
    }

    /// @notice Convenience: verify document hash matches on-chain record.
    function verifyDocumentHash(uint256 tokenId, bytes32 documentHash)
        external view returns (bool)
    {
        Credential storage c = credentials[tokenId];
        return c.documentHash == documentHash;
    }

    // ─────────────────────────────────────────────────────────────────
    //  Revocation
    // ─────────────────────────────────────────────────────────────────
    /// @notice Revoke a credential. Irreversible once executed.
    function revokeCredential(uint256 tokenId) external onlyIssuer {
        Credential storage c = credentials[tokenId];
        if (c.revoked) revert AlreadyRevoked(tokenId);
        if (_ownerOf(tokenId) == address(0)) revert InvalidAddress();

        c.revoked = true;
        emit CredentialRevoked(tokenId, msg.sender, block.timestamp);
    }

    // ─────────────────────────────────────────────────────────────────
    //  Issuer management
    // ─────────────────────────────────────────────────────────────────
    function approveIssuer(address issuer) external onlyOwner {
        if (issuer == address(0)) revert InvalidAddress();
        approvedIssuers[issuer] = true;
    }

    function revokeIssuerApproval(address issuer) external onlyOwner {
        approvedIssuers[issuer] = false;
    }

    // ─────────────────────────────────────────────────────────────────
    //  View helpers
    // ─────────────────────────────────────────────────────────────────
    function totalCredentialsMinted() external view returns (uint256) {
        return _tokenIdCounter.current();
    }
}
