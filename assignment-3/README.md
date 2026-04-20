# Assignment 3 - Web + MetaMask Interaction

## Objective
Create a minimal frontend to interact with `SimpleStorageA2` using MetaMask and ethers.js.

## Features
- Connect wallet
- Set value
- Increment counter
- Set message
- Read current contract state

## Files
- `assignment-3/frontend/index.html`
- `assignment-3/frontend/style.css`
- `assignment-3/frontend/app.js`
- `assignment-3/frontend/contract-config.json`

## Setup
1. Deploy Assignment 2 contract first:
```bash
npm run deploy:a2:amoy
```
This updates `contract-config.json` with contract address and ABI.

2. Start a local static server from `assignment-3/frontend`.
Example (Node):
```bash
npx serve .
```

3. Open the URL and click **Connect Wallet**.

## MetaMask + ABI Explanation
- MetaMask provides `window.ethereum` for account access and transaction signing.
- `contract-config.json` stores deployed address + ABI.
- `ethers.Contract(address, abi, signer)` is used to call contract functions.

## Required Proof Artifacts
- Wallet connected screenshot
- Transaction confirmation screenshots for setValue, incrementCounter, and setMessage
- Final state display screenshot

## Screenshots Checklist
- [ ] Wallet connection successful
- [ ] setValue transaction confirmed
- [ ] incrementCounter transaction confirmed
- [ ] setMessage transaction confirmed
- [ ] State refresh output visible
