import assert from "node:assert/strict";
import { test } from "node:test";
import { deriveWallet, ETHEREUM, nextIndex, SOLANA, solanaKeypair } from "../lib/wallet";

// Published test phrases. Never use them for real funds.
const HARDHAT = "test test test test test test test test test test test junk";
const BIP39 = `${"abandon ".repeat(11)}about`;

test("Ethereum addresses match Hardhat's published accounts", () => {
  assert.equal(deriveWallet(ETHEREUM, HARDHAT, 0).publicKey, "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266");
  assert.equal(deriveWallet(ETHEREUM, HARDHAT, 1).publicKey, "0x70997970C51812dc3A010C7d01b50e0d17dc79C8");
});

test("Solana address matches the known one for the BIP-39 test phrase", () => {
  assert.equal(deriveWallet(SOLANA, BIP39, 0).publicKey, "HAgk14JpMQLgt6rVgv7cBQFJWFto5Dqxi472uT3DKpqk");
});

test("a stored Solana key can be turned back into a signer", () => {
  const wallet = deriveWallet(SOLANA, BIP39, 2);
  assert.equal(solanaKeypair(wallet).publicKey.toBase58(), wallet.publicKey);
});

test("deleting a wallet frees its index instead of duplicating another", () => {
  const [a, , c] = [0, 1, 2].map((i) => deriveWallet(ETHEREUM, HARDHAT, i));
  assert.equal(nextIndex([], ETHEREUM), 0);
  assert.equal(nextIndex([a, c], ETHEREUM), 1);
});

test("rejects an unknown chain", () => {
  assert.throws(() => deriveWallet("0", HARDHAT, 0), /Unsupported chain/);
});
