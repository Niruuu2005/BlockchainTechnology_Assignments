const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleDAO", function () {
  it("creates, votes, and executes a proposal", async function () {
    const [owner, voter] = await ethers.getSigners();

    const Factory = await ethers.getContractFactory("SimpleDAO");
    const dao = await Factory.deploy();
    await dao.waitForDeployment();

    await (await dao.createProposal("Add lab attendance bonus")).wait();

    await (await dao.connect(owner).vote(0, true)).wait();
    await (await dao.connect(voter).vote(0, false)).wait();
    await (await dao.executeProposal(0)).wait();

    const proposal = await dao.getProposal(0);
    expect(proposal[0]).to.equal("Add lab attendance bonus");
    expect(proposal[1]).to.equal(1);
    expect(proposal[2]).to.equal(1);
    expect(proposal[3]).to.equal(true);
  });
});
