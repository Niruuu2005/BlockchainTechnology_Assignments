# Assignment 4 - IPFS Integration (Pinata)

## Objective
Upload a file to IPFS and obtain CID using Pinata.

## What is IPFS?
IPFS (InterPlanetary File System) is a decentralized file storage protocol where content is addressed by its hash (CID), not by a server location.

## CID Explained
- CID is the content identifier generated from file data.
- Same file content gives same CID.
- CID can be retrieved through IPFS gateways.

## Service Used
- Pinata (`pinFileToIPFS` API)

## Setup
1. Add `PINATA_JWT` in `.env`.
2. Run:
```bash
npm run ipfs:upload -- <path_to_file>
```

## Output
The script prints:
- CID
- Gateway URL

## Optional On-Chain Extension
CID can be stored on-chain in a contract variable for full assignment extension.

## Required Proof Artifacts
- Upload success terminal output
- CID value
- Gateway URL opening file content
- Screenshot(s) in `assignment-4/screenshots/`

## Screenshots Checklist
- [ ] Upload success output
- [ ] CID shown in terminal
- [ ] Gateway link opened successfully
