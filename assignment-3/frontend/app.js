let provider;
let signer;
let contract;

const txStatus = document.getElementById("txStatus");
const walletStatus = document.getElementById("walletStatus");
const stateOutput = document.getElementById("stateOutput");

async function loadConfig() {
  const response = await fetch("contract-config.json");
  if (!response.ok) {
    throw new Error("Missing contract-config.json. Run Assignment 2 deploy first.");
  }
  return response.json();
}

async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask not found. Please install MetaMask.");
    return;
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });
  provider = new ethers.BrowserProvider(window.ethereum);
  signer = await provider.getSigner();

  const config = await loadConfig();
  contract = new ethers.Contract(config.address, config.abi, signer);

  walletStatus.textContent = `Wallet: ${await signer.getAddress()}`;
  txStatus.textContent = "Connected. Ready to send transactions.";
}

async function setValue() {
  const value = Number(document.getElementById("valueInput").value);
  if (Number.isNaN(value)) {
    alert("Enter a valid number.");
    return;
  }

  txStatus.textContent = "Submitting setValue transaction...";
  const tx = await contract.setValue(value);
  await tx.wait();
  txStatus.textContent = `setValue confirmed: ${tx.hash}`;
}

async function incrementCounter() {
  txStatus.textContent = "Submitting incrementCounter transaction...";
  const tx = await contract.incrementCounter();
  await tx.wait();
  txStatus.textContent = `incrementCounter confirmed: ${tx.hash}`;
}

async function setMessage() {
  const message = document.getElementById("messageInput").value;
  txStatus.textContent = "Submitting setMessage transaction...";
  const tx = await contract.setMessage(message);
  await tx.wait();
  txStatus.textContent = `setMessage confirmed: ${tx.hash}`;
}

async function refreshState() {
  const value = await contract.value();
  const counter = await contract.counter();
  const message = await contract.message();
  stateOutput.textContent = `Value: ${value.toString()} | Counter: ${counter.toString()} | Message: ${message}`;
}

document.getElementById("connectBtn").addEventListener("click", connectWallet);
document.getElementById("setValueBtn").addEventListener("click", setValue);
document.getElementById("incrementBtn").addEventListener("click", incrementCounter);
document.getElementById("setMessageBtn").addEventListener("click", setMessage);
document.getElementById("refreshBtn").addEventListener("click", refreshState);
