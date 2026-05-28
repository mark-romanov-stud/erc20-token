import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("MyToken", function () {
  const initialSupply = ethers.parseEther("1000000");

  async function deployTokenFixture() {
    const [owner, recipient, spender] = await ethers.getSigners();
    const token = await ethers.deployContract("MyToken", [initialSupply]);

    return { token, owner, recipient, spender };
  }

  it("deploys with the correct metadata and initial supply", async function () {
    const { token, owner } = await deployTokenFixture();

    expect(await token.name()).to.equal("MyToken");
    expect(await token.symbol()).to.equal("MTK");
    expect(await token.totalSupply()).to.equal(initialSupply);
    expect(await token.balanceOf(owner.address)).to.equal(initialSupply);
  });

  it("allows only the owner to mint tokens", async function () {
    const { token, owner, recipient } = await deployTokenFixture();
    const mintAmount = ethers.parseEther("250");

    await expect(token.mint(recipient.address, mintAmount))
      .to.emit(token, "Transfer")
      .withArgs(ethers.ZeroAddress, recipient.address, mintAmount);

    expect(await token.balanceOf(recipient.address)).to.equal(mintAmount);
    expect(await token.totalSupply()).to.equal(initialSupply + mintAmount);
    expect(await token.owner()).to.equal(owner.address);

    await expect(
      token.connect(recipient).mint(recipient.address, mintAmount),
    )
      .to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount")
      .withArgs(recipient.address);
  });

  it("transfers tokens between accounts and updates balances", async function () {
    const { token, owner, recipient } = await deployTokenFixture();
    const transferAmount = ethers.parseEther("1000");

    await expect(token.transfer(recipient.address, transferAmount))
      .to.emit(token, "Transfer")
      .withArgs(owner.address, recipient.address, transferAmount);

    expect(await token.balanceOf(owner.address)).to.equal(
      initialSupply - transferAmount,
    );
    expect(await token.balanceOf(recipient.address)).to.equal(transferAmount);
  });

  it("reverts when an account transfers more than its balance", async function () {
    const { token, owner, recipient } = await deployTokenFixture();
    const unavailableAmount = 1n;

    await expect(
      token.connect(recipient).transfer(owner.address, unavailableAmount),
    )
      .to.be.revertedWithCustomError(token, "ERC20InsufficientBalance")
      .withArgs(recipient.address, 0n, unavailableAmount);
  });

  it("tracks approvals and delegated transfers", async function () {
    const { token, owner, recipient, spender } = await deployTokenFixture();
    const allowance = ethers.parseEther("50");

    await token.approve(spender.address, allowance);
    await token
      .connect(spender)
      .transferFrom(owner.address, recipient.address, allowance);

    expect(await token.balanceOf(recipient.address)).to.equal(allowance);
    expect(await token.allowance(owner.address, spender.address)).to.equal(0n);
  });
});
