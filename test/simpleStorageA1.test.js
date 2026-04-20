const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleStorageA1", function () {
  it("sets value and message, increments counter", async function () {
    const Factory = await ethers.getContractFactory("SimpleStorageA1");
    const contract = await Factory.deploy();
    await contract.waitForDeployment();

    await (await contract.setValue(42)).wait();
    await (await contract.incrementCounter()).wait();
    await (await contract.setMessage("hello blockchain")).wait();

    expect(await contract.value()).to.equal(42);
    expect(await contract.counter()).to.equal(1);
    expect(await contract.message()).to.equal("hello blockchain");
  });
});
