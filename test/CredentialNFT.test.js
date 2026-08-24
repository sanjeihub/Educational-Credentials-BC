const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");

describe("CredentialNFT", function () {
  // ─── Fixtures ───────────────────────────────────────────────────
  async function deployFixture() {
    const [owner, issuer, student, verifier, other] = await ethers.getSigners();
    const CredentialNFT = await ethers.getContractFactory("CredentialNFT");
    const contract = await CredentialNFT.deploy();
    await contract.waitForDeployment();
    return { contract, owner, issuer, student, verifier, other };
  }

  async function mintedFixture() {
    const { contract, owner, issuer, student, verifier, other } = await loadFixture(deployFixture);

    // Approve issuer as sub-issuer
    await contract.approveIssuer(issuer.address);

    // Mint a credential
    const ipfsCID = "QmTestCID123";
    const studentId = "STU-2024-001";
    const degreeTitle = "Bachelor of Computer Science";
    const gradDate = "2024-06-15";

    const docHash = ethers.solidityPackedKeccak256(
      ["string", "string", "string"],
      [studentId, degreeTitle, gradDate]
    );

    const tx = await contract
      .connect(issuer)
      .safeMintSBT(student.address, ipfsCID, docHash, 0);
    const receipt = await tx.wait();

    // Extract tokenId from event
    const event = receipt.logs.find((log) => {
      try {
        return contract.interface.parseLog(log)?.name === "CredentialMinted";
      } catch { return false; }
    });
    const parsed = contract.interface.parseLog(event);
    const tokenId = parsed.args.tokenId;

    return { contract, owner, issuer, student, verifier, other, tokenId, docHash, ipfsCID };
  }

  // ─── Deployment ─────────────────────────────────────────────────
  describe("Deployment", function () {
    it("should set the correct name and symbol", async function () {
      const { contract } = await loadFixture(deployFixture);
      expect(await contract.name()).to.equal("CVerifier Credential");
      expect(await contract.symbol()).to.equal("CCRED");
    });

    it("should set deployer as owner", async function () {
      const { contract, owner } = await loadFixture(deployFixture);
      expect(await contract.owner()).to.equal(owner.address);
    });

    it("should support ERC-165 and ERC-5192 interface", async function () {
      const { contract } = await loadFixture(deployFixture);
      // ERC-165
      expect(await contract.supportsInterface("0x01ffc9a7")).to.be.true;
      // ERC-721
      expect(await contract.supportsInterface("0x80ac58cd")).to.be.true;
      // ERC-5192
      expect(await contract.supportsInterface("0xb45a3c0e")).to.be.true;
    });
  });

  // ─── Issuer Management ──────────────────────────────────────────
  describe("Issuer Management", function () {
    it("owner can approve an issuer", async function () {
      const { contract, owner, issuer } = await loadFixture(deployFixture);
      await contract.approveIssuer(issuer.address);
      expect(await contract.approvedIssuers(issuer.address)).to.be.true;
    });

    it("owner can revoke issuer approval", async function () {
      const { contract, owner, issuer } = await loadFixture(deployFixture);
      await contract.approveIssuer(issuer.address);
      await contract.revokeIssuerApproval(issuer.address);
      expect(await contract.approvedIssuers(issuer.address)).to.be.false;
    });

    it("non-owner cannot approve issuers", async function () {
      const { contract, other, issuer } = await loadFixture(deployFixture);
      await expect(
        contract.connect(other).approveIssuer(issuer.address)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  // ─── Minting ────────────────────────────────────────────────────
  describe("Minting (safeMintSBT)", function () {
    it("approved issuer can mint a credential", async function () {
      const { contract, issuer, student } = await loadFixture(deployFixture);
      await contract.approveIssuer(issuer.address);

      const tx = await contract
        .connect(issuer)
        .safeMintSBT(student.address, "QmCID", ethers.keccak256(ethers.toUtf8Bytes("test")), 0);

      await expect(tx)
        .to.emit(contract, "CredentialMinted")
        .withArgs(1, student.address, issuer.address, "QmCID", ethers.keccak256(ethers.toUtf8Bytes("test")), (v) => v > 0n, 0n);

      expect(await contract.totalCredentialsMinted()).to.equal(1);
    });

    it("owner can also mint directly", async function () {
      const { contract, owner, student } = await loadFixture(deployFixture);
      await contract.safeMintSBT(student.address, "QmCID", ethers.ZeroHash, 0);
      expect(await contract.totalCredentialsMinted()).to.equal(1);
    });

    it("unauthorized address cannot mint", async function () {
      const { contract, other, student } = await loadFixture(deployFixture);
      await expect(
        contract.connect(other).safeMintSBT(student.address, "QmCID", ethers.ZeroHash, 0)
      ).to.be.revertedWithCustomError(contract, "NotAuthorized");
    });

    it("cannot mint to zero address", async function () {
      const { contract, owner } = await loadFixture(deployFixture);
      await expect(
        contract.safeMintSBT(ethers.ZeroAddress, "QmCID", ethers.ZeroHash, 0)
      ).to.be.revertedWithCustomError(contract, "InvalidAddress");
    });

    it("increments token IDs sequentially", async function () {
      const { contract, owner, student } = await loadFixture(deployFixture);
      await contract.safeMintSBT(student.address, "Qm1", ethers.ZeroHash, 0);
      await contract.safeMintSBT(student.address, "Qm2", ethers.ZeroHash, 0);
      await contract.safeMintSBT(student.address, "Qm3", ethers.ZeroHash, 0);
      expect(await contract.totalCredentialsMinted()).to.equal(3);
    });
  });

  // ─── Soulbound Enforcement ──────────────────────────────────────
  describe("Soulbound (non-transferable)", function () {
    it("locked() returns true for minted tokens", async function () {
      const { contract, tokenId } = await loadFixture(mintedFixture);
      expect(await contract.locked(tokenId)).to.be.true;
    });

    it("transferFrom reverts", async function () {
      const { contract, student, verifier, tokenId } = await loadFixture(mintedFixture);
      await expect(
        contract.connect(student).transferFrom(student.address, verifier.address, tokenId)
      ).to.be.revertedWithCustomError(contract, "TokenLocked");
    });

    it("safeTransferFrom reverts", async function () {
      const { contract, student, verifier, tokenId } = await loadFixture(mintedFixture);
      await expect(
        contract.connect(student)["safeTransferFrom(address,address,uint256)"](
          student.address, verifier.address, tokenId
        )
      ).to.be.revertedWithCustomError(contract, "TokenLocked");
    });

    it("approve reverts", async function () {
      const { contract, student, verifier, tokenId } = await loadFixture(mintedFixture);
      await expect(
        contract.connect(student).approve(verifier.address, tokenId)
      ).to.be.revertedWithCustomError(contract, "TokenLocked");
    });

    it("setApprovalForAll reverts", async function () {
      const { contract, student, verifier } = await loadFixture(mintedFixture);
      await expect(
        contract.connect(student).setApprovalForAll(verifier.address, true)
      ).to.be.revertedWithCustomError(contract, "TokenLocked");
    });
  });

  // ─── Verification ───────────────────────────────────────────────
  describe("Verification", function () {
    it("getCredential returns correct data", async function () {
      const { contract, issuer, student, tokenId, docHash, ipfsCID } = await loadFixture(mintedFixture);
      const cred = await contract.getCredential(tokenId);
      expect(cred.student).to.equal(student.address);
      expect(cred.issuer).to.equal(issuer.address);
      expect(cred.ipfsCID).to.equal(ipfsCID);
      expect(cred.documentHash).to.equal(docHash);
      expect(cred.revoked).to.be.false;
    });

    it("isCredentialValid returns true for fresh credential", async function () {
      const { contract, tokenId } = await loadFixture(mintedFixture);
      expect(await contract.isCredentialValid(tokenId)).to.be.true;
    });

    it("verifyDocumentHash matches for correct hash", async function () {
      const { contract, tokenId, docHash } = await loadFixture(mintedFixture);
      expect(await contract.verifyDocumentHash(tokenId, docHash)).to.be.true;
    });

    it("verifyDocumentHash fails for wrong hash", async function () {
      const { contract, tokenId } = await loadFixture(mintedFixture);
      const wrongHash = ethers.keccak256(ethers.toUtf8Bytes("wrong"));
      expect(await contract.verifyDocumentHash(tokenId, wrongHash)).to.be.false;
    });
  });

  // ─── Revocation ─────────────────────────────────────────────────
  describe("Revocation", function () {
    it("issuer can revoke a credential", async function () {
      const { contract, issuer, tokenId } = await loadFixture(mintedFixture);
      await expect(contract.connect(issuer).revokeCredential(tokenId))
        .to.emit(contract, "CredentialRevoked");
      expect(await contract.isCredentialValid(tokenId)).to.be.false;
    });

    it("cannot revoke an already revoked credential", async function () {
      const { contract, issuer, tokenId } = await loadFixture(mintedFixture);
      await contract.connect(issuer).revokeCredential(tokenId);
      await expect(
        contract.connect(issuer).revokeCredential(tokenId)
      ).to.be.revertedWithCustomError(contract, "AlreadyRevoked");
    });

    it("revoked credential reports correct state", async function () {
      const { contract, issuer, tokenId } = await loadFixture(mintedFixture);
      await contract.connect(issuer).revokeCredential(tokenId);
      const cred = await contract.getCredential(tokenId);
      expect(cred.revoked).to.be.true;
    });
  });
});
