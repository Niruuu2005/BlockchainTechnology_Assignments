const hre = require("hardhat");

async function main() {
  const ContractFactory = await hre.ethers.getContractFactory("SimpleStorageA1");
  const contract = await ContractFactory.deploy();
  await contract.waitForDeployment();

  console.log("SimpleStorageA1 deployed on localhost");
  console.log("Contract address:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
