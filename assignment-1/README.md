# Assignment 1 - Smart Contract Basics

## Objective
Implement a basic Solidity contract that stores and updates:
- A numeric value
- A counter
- A text message

## Contract
File: `assignment-1/contract.sol`
Contract: `SimpleStorageA1`

## Functions
- `setValue(uint256 _value)`: Updates `value`.
- `incrementCounter()`: Increments `counter` by 1.
- `setMessage(string memory _msg)`: Updates `message`.
- `getState()`: Returns `(value, counter, message)`.

## How to Run
```bash
npm install
npm run compile
npm run node
npm run deploy:a1:local
```

## Required Proof Artifacts
- Compilation success output
- Local deployment log (address shown)
- Screenshot(s) in `assignment-1/screenshots/`

## Screenshots Checklist
- [ ] Compile success in terminal
- [ ] Local deploy output with contract address
