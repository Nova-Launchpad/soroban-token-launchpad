# Nova Launch | Fair Token Launchpad 

> A decentralized fair-launch platform for the Stellar/Soroban ecosystem, featuring built-in MEV and sniper-bot protections.

[![Built with Soroban](https://img.shields.io/badge/Built_with-Soroban-orange.svg)](https://soroban.stellar.org/)
[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-ef4444.svg)](https://turbo.build/)

Web3 token launches are notoriously broken. Sniper bots and whales buy up the supply in the very first block, dumping on retail users later. **Nova Launch** fixes this by introducing the **Dynamic Contribution Cap**.

During the initial phase of any presale (e.g., the first 100 ledgers), the Soroban smart contract enforces a strict mathematical maximum allocation per wallet. This guarantees a broad, decentralized distribution of tokens and completely neutralizes whale manipulation.

##  Architecture (Monorepo)
* `packages/contracts` (Rust): The core presale factory and dynamic anti-bot cap logic.
* `packages/launch-ui` (Next.js 14): A sleek, optimized user interface for project discovery and token purchasing.

## Quick Start
```bash
rustup target add wasm32-unknown-unknown
npm install
npm run build
npm run dev
```
## Contributing
See CONTRIBUTING.md for workflows, PR templates, and good first issues.