/**
 * pinToIPFS.js
 *
 * Uploads credential metadata JSON to IPFS via Pinata.
 *
 * Usage:
 *   node scripts/pinToIPFS.js \
 *     --studentId "STU-2024-001" \
 *     --degree "Bachelor of Computer Science" \
 *     --gradDate "2024-06-15" \
 *     --studentName "Jane Doe" \
 *     --institution "MIT" \
 *     --gpa "3.85"
 *
 * Environment variables (from .env):
 *   PINATA_API_KEY, PINATA_SECRET_KEY
 */

const axios = require("axios");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const PINATA_API_URL = "https://api.pinata.cloud/pinning";

function parseArgs() {
  const args = process.argv.slice(2);
  const params = {};
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].replace(/^--/, "");
    params[key] = args[i + 1];
  }
  return params;
}

async function pinJSONToIPFS(jsonData, name) {
  const apiKey = process.env.PINATA_API_KEY;
  const secretKey = process.env.PINATA_SECRET_KEY;

  if (!apiKey || !secretKey) {
    throw new Error(
      "PINATA_API_KEY and PINATA_SECRET_KEY must be set in .env"
    );
  }

  const response = await axios.post(
    `${PINATA_API_URL}/pinJSONToIPFS`,
    {
      pinataContent: jsonData,
      pinataMetadata: {
        name: name || `credential-${Date.now()}`,
      },
    },
    {
      headers: {
        "Content-Type": "application/json",
        pinata_api_key: apiKey,
        pinata_secret_api_key: secretKey,
      },
    }
  );

  return response.data;
}

async function main() {
  const params = parseArgs();

  // Build credential metadata
  const metadata = {
    "@context": [
      "https://www.w3.org/2018/credentials/v1",
      "https://www.w3.org/2018/credentials/examples/v1",
    ],
    type: ["VerifiableCredential", "EducationalCredential"],
    credentialSubject: {
      id: params.studentId || "UNKNOWN",
      studentName: params.studentName || "Unknown",
      degree: params.degree || "Unknown Degree",
      graduationDate: params.gradDate || "Unknown",
      institution: params.institution || "Unknown Institution",
      gpa: params.gpa || null,
    },
    issuanceDate: new Date().toISOString(),
    credentialStatus: {
      type: "RevocationList2020",
    },
  };

  console.log("📤  Uploading credential metadata to IPFS via Pinata...");
  console.log(JSON.stringify(metadata, null, 2));

  const result = await pinJSONToIPFS(
    metadata,
    `credential-${params.studentId || "unknown"}-${Date.now()}`
  );

  console.log(`\n✅  Uploaded successfully!`);
  console.log(`   IPFS CID: ${result.IpfsHash}`);
  console.log(`   Pin size: ${result.PinSize} bytes`);
  console.log(`   Timestamp: ${result.Timestamp}`);

  // Save to deployments folder
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const logEntry = {
    studentId: params.studentId,
    degree: params.degree,
    ipfsCID: result.IpfsHash,
    pinnedAt: new Date().toISOString(),
  };

  const logPath = path.join(deploymentsDir, "ipfs-pins.json");
  let logs = [];
  if (fs.existsSync(logPath)) {
    logs = JSON.parse(fs.readFileSync(logPath, "utf-8"));
  }
  logs.push(logEntry);
  fs.writeFileSync(logPath, JSON.stringify(logs, null, 2));
  console.log(`\n📝  Pin log saved to deployments/ipfs-pins.json`);
}

main().catch((err) => {
  console.error("❌  Failed:", err.message);
  process.exit(1);
});
