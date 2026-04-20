const fs = require("fs");
const path = require("path");
const hre = require("hardhat");

async function main() {
  const ContractFactory = await hre.ethers.getContractFactory("SimpleStorageA2");
  const contract = await ContractFactory.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  const deploymentTx = contract.deploymentTransaction();
  const txHash = deploymentTx ? deploymentTx.hash : "";

  console.log(`Network: ${hre.network.name}`);
  console.log("SimpleStorageA2 deployed at:", address);
  console.log("Deployment tx hash:", txHash);

  const artifact = await hre.artifacts.readArtifact("SimpleStorageA2");
  const output = {
    network: hre.network.name,
    contractName: "SimpleStorageA2",
    address,
    txHash,
    abi: artifact.abi
  };

  const outputPath = path.join(__dirname, "..", "assignment-3", "frontend", "contract-config.json");
  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
  console.log("Frontend config written to:", outputPath);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
