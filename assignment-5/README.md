# Assignment 5 - Minimal DAO Contract

## Objective
Implement a simple DAO workflow with proposal creation, voting (yes/no), and execution.

## Contract
File: `assignment-5/dao.sol`
Contract: `SimpleDAO`

## Data Model
```solidity
struct Proposal {
    string description;
    uint256 yesVotes;
    uint256 noVotes;
    bool executed;
}
```

## Functions
- `createProposal(string description)`
- `vote(uint256 proposalId, bool support)`
- `executeProposal(uint256 proposalId)`
- `getProposalCount()`
- `getProposal(uint256 proposalId)`

## Workflow
1. Create proposal.
2. Vote yes/no once per wallet.
3. Execute proposal (marks it executed).
4. Passed if `yesVotes > noVotes`.

## Demo Commands (Hardhat Console)
```bash
npx hardhat console --network localhost
```
Then call contract methods to show proposal lifecycle.

## Required Proof Artifacts
- Proposal creation proof
- Voting proof
- Execution proof
- Screenshot(s) in `assignment-5/screenshots/`

## Screenshots Checklist
- [ ] Proposal created event/transaction
- [ ] Vote transaction(s)
- [ ] Execute transaction and executed status
