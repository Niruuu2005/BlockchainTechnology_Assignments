# Assignment 2 - Polygon Amoy Deployment

## Objective
Deploy the smart contract to Polygon Amoy testnet using Hardhat.

## Contract
File: `assignment-2/contract.sol`
Contract: `SimpleStorageA2`

## Prerequisites
- Funded testnet wallet (Polygon Amoy faucet)
- `.env` with:
  - `AMOY_RPC_URL`
  - `PRIVATE_KEY`

## How to Deploy
```bash
npm install
npm run compile
npm run deploy:a2:amoy
```

## Required Proof Artifacts
- Deployed contract address
- Deployment transaction hash
- Polygon explorer transaction link
- Screenshot(s) in `assignment-2/screenshots/`

## Fill After Deployment
- Contract Address: `<paste_here>`
- Tx Hash: `<paste_here>`
- Explorer Link: `https://amoy.polygonscan.com/tx/<paste_here>`

## Screenshots Checklist
- [ ] Terminal deployment success output
- [ ] Explorer page showing deployment transaction
