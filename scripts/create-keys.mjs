// Creates the TESTNET deployer and drip keys and stores their recovery phrases
// in ../.env.local (git-ignored). Prints only the public addresses.
// Refuses to overwrite a phrase that is already set.
//
// Usage: node scripts/create-keys.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { GnoWallet } from "@gnolang/gno-js-client";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = join(root, ".env.local");
const gnokey = process.env.GNOKEY || "C:/Users/Capzz/tools/bin/gnokey.exe";

if (!existsSync(envPath)) copyFileSync(join(root, ".env.example"), envPath);
let env = readFileSync(envPath, "utf8");

function current(name) {
  const m = env.match(new RegExp(`^${name}=(.*)$`, "m"));
  return m ? m[1].trim() : "";
}

function newMnemonic() {
  // gnokey prints only the mnemonic; capture it, never echo it.
  const out = execFileSync(gnokey, ["generate"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  const words = out.split(/\s+/);
  if (words.length !== 24) throw new Error("unexpected gnokey output (expected 24 words)");
  return words.join(" ");
}

for (const [label, name] of [["deployer", "QUESTLINE_DEPLOYER_MNEMONIC"], ["drip", "QUESTLINE_DRIP_MNEMONIC"]]) {
  let mnemonic = current(name);
  if (!mnemonic) {
    mnemonic = newMnemonic();
    if (new RegExp(`^${name}=`, "m").test(env)) env = env.replace(new RegExp(`^${name}=.*$`, "m"), `${name}=${mnemonic}`);
    else env += `\n${name}=${mnemonic}\n`;
    writeFileSync(envPath, env);
  }
  const wallet = await GnoWallet.fromMnemonic(mnemonic);
  console.log(`${label}: ${await wallet.getAddress()}`);
}
