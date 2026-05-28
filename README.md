# ERC-20 Token Assignment

This folder contains a Hardhat project for an OpenZeppelin-based ERC-20 token.

## Deliverables

- Contract: `contracts/MyToken.sol`
- Deployment script: `scripts/deploy.js`
- Tests: `test/MyToken.js`

## Commands

```bash
npm install
npm run compile
npm test
```

To deploy to a local Hardhat node:

```bash
npx hardhat node
npm run deploy:local
```

To deploy to Sepolia, set `SEPOLIA_RPC_URL` and `SEPOLIA_PRIVATE_KEY`, then run:

```bash
npm run deploy:sepolia
```

## Deployment Evidence

Sepolia deployment was executed with `npm run deploy:sepolia`.

- Testnet contract address: `0x9A762347D16C072ed0E5584F61dF6b59319c514d`
- Block explorer link: https://sepolia.etherscan.io/address/0x9A762347D16C072ed0E5584F61dF6b59319c514d
- Deployment transaction link: https://sepolia.etherscan.io/tx/0x2ac59b645d4c5db60f319fc173bacd171e364701ed18cb0a9ddd6a6f4872de8f

## Screenshots

![Sepolia Deployment](./screenshots/sepolia-deployment.png)
