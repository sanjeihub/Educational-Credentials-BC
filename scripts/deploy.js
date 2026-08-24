const hre = require("hardhat");

async function main() {
  console.log("Deploying CredentialNFT...");

  const CredentialNFT = await hre.ethers.getContractFactory("CredentialNFT");
  const contract = await CredentialNFT.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log(`CredentialNFT deployed to: ${address}`);
  console.log(`Network: ${hre.network.name}`);

  // On test networks, auto-approve the deployer's address
  // (the deployer is already the owner and can mint directly)
  console.log("Deployer is the owner and can mint credentials.");
  console.log("Use approveIssuer() to delegate minting to sub-issuers.");

  // Write deployment info for frontend
  const fs = require("fs");
  const deploymentInfo = {
    contractAddress: address,
    network: hre.network.name,
    deployer: (await hre.ethers.getSigners())[0].address,
    deployedAt: new Date().toISOString(),
  };

  const dir = "./deployments";
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    `${dir}/${hre.network.name}.json`,
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log(`Deployment info saved to ${dir}/${hre.network.name}.json`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
