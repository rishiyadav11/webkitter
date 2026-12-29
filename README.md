# Webkitter

A browser wallet for Solana devnet and Ethereum Sepolia. Generate or import a recovery phrase, derive accounts from it, check balances and send test transactions.

![Webkitter](public/screenshot.png)

> **Testnet only.** Keys and the recovery phrase are stored unencrypted in the browser's local storage. Don't import a phrase that holds real funds.

## Run it

```bash
npm install
npm run dev
```

It uses public RPC endpoints by default. To use your own Sepolia endpoint, copy `.env.example` to `.env.local`.

## How accounts are derived

One BIP-39 phrase gives many accounts, and the same phrase gives the same addresses as other wallets:

| Chain | Path | Matches |
|---|---|---|
| Ethereum | `m/44'/60'/0'/0/i` (BIP-32, secp256k1) | MetaMask, Hardhat |
| Solana | `m/44'/501'/i'/0'` (SLIP-10, ed25519) | Phantom |

The two chains use different curves, so they can't share a derivation function. An earlier version ran Ethereum through the ed25519 one. It produced addresses that worked but that no other wallet could recover from the phrase.

The code is in [`lib/wallet.ts`](lib/wallet.ts).

## Tests

```bash
npm test
```

They compare derived addresses with Hardhat's published accounts and a known Solana address for the BIP-39 test phrase.
