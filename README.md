# Blockchain Lab Assignments

## Student Information
- Name: <Your Name>
- Roll Number: <Your Roll Number>

## Course
- Blockchain Lab

## Assignments Summary
1. Assignment 1: Implemented a basic smart contract for value, counter, and message storage.
2. Assignment 2: Deployed the contract to Polygon Amoy testnet.
3. Assignment 3: Built a simple web interface with MetaMask and ethers.js.
4. Assignment 4: Uploaded files to IPFS using Pinata and retrieved CIDs.
5. Assignment 5: Implemented a minimal DAO contract for proposal, voting, and execution.

## Tech Stack
- Solidity
- Hardhat
- Ethers.js
- MetaMask
- IPFS (Pinata)

## Repository Structure
- assignment-1: Contract basics
- assignment-2: Testnet deployment
- assignment-3: Frontend dApp
- assignment-4: IPFS integration
- assignment-5: DAO contract

## Setup
```bash
npm install
cp .env.example .env
# Update .env values for testnet and Pinata
```

## Common Commands
```bash
npm run compile
npm run test
npm run node
npm run deploy:a1:local
npm run deploy:a2:amoy
npm run ipfs:upload -- <path_to_file>
```

## Submission Checklist
- Add screenshots in each assignment's screenshots folder.
- Include deployed contract address and transaction hash in Assignment 2 README.
- Include proof of frontend transactions in Assignment 3 README.
- Include CID and gateway link in Assignment 4 README.
- Include DAO flow evidence in Assignment 5 README.
