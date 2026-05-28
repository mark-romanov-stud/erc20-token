import { network } from "hardhat";

const { ethers } = await network.connect();

async function main() {
  const [deployer] = await ethers.getSigners();
  const initialSupply = ethers.parseEther("1000000");

  console.log("Deploying contract with account:", deployer.address);

  const myToken = await ethers.deployContract("MyToken", [initialSupply]);
  await myToken.waitForDeployment();

  console.log("MyToken deployed to:", await myToken.getAddress());
  console.log("Initial supply:", ethers.formatEther(initialSupply), "MTK");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
