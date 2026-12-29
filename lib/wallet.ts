import { Keypair } from "@solana/web3.js";
import { mnemonicToSeedSync } from "bip39";
import bs58 from "bs58";
import { derivePath } from "ed25519-hd-key";
import { HDNodeWallet } from "ethers";

export const SOLANA = "501";
export const ETHEREUM = "60";

export interface Wallet {
  publicKey: string;
  privateKey: string;
  mnemonic: string;
  path: string;
}

/**
 * Derives account `index` on the paths Phantom and MetaMask use, so a phrase
 * gives the same addresses here as it does there.
 */
export const deriveWallet = (
  chain: string,
  mnemonic: string,
  index: number
): Wallet => {
  if (chain === SOLANA) {
    const path = `m/44'/501'/${index}'/0'`;
    const { key } = derivePath(path, mnemonicToSeedSync(mnemonic).toString("hex"));
    const keypair = Keypair.fromSeed(Uint8Array.from(key));
    return {
      publicKey: keypair.publicKey.toBase58(),
      privateKey: bs58.encode(keypair.secretKey),
      mnemonic,
      path,
    };
  }

  if (chain === ETHEREUM) {
    // Ethereum keys are secp256k1, so they need BIP-32, not ed25519 derivation.
    const path = `m/44'/60'/0'/0/${index}`;
    const node = HDNodeWallet.fromPhrase(mnemonic, undefined, path);
    return {
      publicKey: node.address,
      privateKey: node.privateKey.slice(2),
      mnemonic,
      path,
    };
  }

  throw new Error(`Unsupported chain: ${chain}`);
};

export const isSolana = (wallet: Wallet) => wallet.path.startsWith("m/44'/501'");

/** Next unused account index. Counting wallets would reuse one after a delete. */
export const nextIndex = (wallets: Wallet[], chain: string): number => {
  const used = new Set(wallets.map((w) => w.publicKey));
  let index = 0;
  while (
    wallets.length > 0 &&
    used.has(deriveWallet(chain, wallets[0].mnemonic, index).publicKey)
  ) {
    index++;
  }
  return index;
};

export const solanaKeypair = (wallet: Wallet) =>
  Keypair.fromSecretKey(bs58.decode(wallet.privateKey));
