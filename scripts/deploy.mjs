// Deploys Questline's realms to the Onyx TESTNET from the deployer key.
//
//   node --env-file=.env.local scripts/deploy.mjs            # dry run: shows the plan, sends nothing
//   node --env-file=.env.local scripts/deploy.mjs --send     # deploys
//
// What it does:
//  - rewrites the placeholder namespace r/qlns/ to r/<deployer address>/
//  - deploys voterb, pollref, questline in that order (questline imports the others)
//  - skips a realm that is already on-chain
//  - waits until each realm answers Render (the gpao oracle enables new packages)
//  - appends tx hashes to deployments/onyx.json (public data only)
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { GnoJSONRPCProvider, GnoWallet } from "@gnolang/gno-js-client";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const RPC = process.env.NEXT_PUBLIC_GNO_RPC || "https://rpc.onyx.testnets.gno.land:443";
const CHAIN_ID = process.env.NEXT_PUBLIC_GNO_CHAIN_ID || "onyx-1";
const ORDER = ["voterb", "pollref", "questline"];

// ---------- helpers shared with e2e-onyx.mjs ----------

export async function connect(mnemonic) {
  const provider = await GnoJSONRPCProvider.create(RPC);
  const status = await provider.getStatus?.();
  const network = status?.node_info?.network;
  if (network && network !== CHAIN_ID) throw new Error(`RPC is on ${network}, expected ${CHAIN_ID}`);
  const wallet = await GnoWallet.fromMnemonic(mnemonic);
  wallet.connect(provider);
  return { provider, wallet, address: await wallet.getAddress() };
}

/** Fee for gasWanted at the chain's current gas price, plus 20% headroom. */
export async function feeFor(provider, gasWanted) {
  const gp = await provider.getGasPrice();
  const perGas = gp ? gp.amount / gp.gas : 0.001;
  const amount = Math.ceil(Number(gasWanted) * perGas * 1.2);
  return { gas_wanted: BigInt(gasWanted), gas_fee: `${Math.max(amount, 1)}ugnot` };
}

/** Reads a realm folder as a MemPackage, rewriting the placeholder namespace. */
export function readPackage(dir, path, ns) {
  const files = readdirSync(dir)
    .filter((f) => (f.endsWith(".gno") && !f.endsWith("_test.gno") && !f.endsWith("_filetest.gno")) || f === "gnomod.toml")
    .map((name) => {
      let body = readFileSync(join(dir, name), "utf8").replaceAll("r/qlns/", `r/${ns}/`);
      if (name === "gnomod.toml") body = body.replace(/^module = ".*"$/m, `module = "${path}"`);
      return { name, body };
    })
    // The chain rejects a package whose files aren't sorted by name ("has unsorted files").
    .sort((a, b) => (a.name < b.name ? -1 : 1));
  const pkgName = files.find((f) => f.name.endsWith(".gno")).body.match(/^package (\w+)/m)[1];
  return { name: pkgName, path, files };
}

export async function isDeployed(provider, path) {
  try { await provider.getFileContent(path); return true; } catch { return false; }
}

/** True for errors from the network rather than from the chain. Safe to retry reads. */
export const isNetworkError = (e) => /ENOTFOUND|ECONNRESET|ETIMEDOUT|EAI_AGAIN|fetch failed|socket hang up/i.test(e?.message || String(e));

export async function waitForRealm(provider, path, timeoutMs = 180_000) {
  const start = Date.now();
  let last = "";
  for (;;) {
    try {
      await provider.getRenderOutput(path, "");
      return Date.now() - start;
    } catch (e) {
      last = (e?.log || e?.message || String(e)).slice(0, 200);
      // A realm without a Render function answers NoRenderDeclError: it is loaded and callable.
      if (/NoRenderDecl/.test(last)) return Date.now() - start;
    }
    if (Date.now() - start > timeoutMs) throw new Error(`${path} not callable after ${timeoutMs / 1000}s (last error: ${last})`);
    await new Promise((r) => setTimeout(r, 3000));
  }
}

export function txSummary(res) {
  return {
    hash: res.hash,
    height: res.height,
    gasUsed: res.deliver_tx?.ResponseBase?.GasUsed ?? res.deliver_tx?.gas_used ?? res.deliver_tx?.GasUsed,
    gasWanted: res.deliver_tx?.ResponseBase?.GasWanted ?? res.deliver_tx?.gas_wanted ?? res.deliver_tx?.GasWanted,
  };
}

export function record(entry) {
  const dir = join(root, "deployments");
  if (!existsSync(dir)) mkdirSync(dir);
  const file = join(dir, "onyx.json");
  const log = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
  log.push({ at: new Date().toISOString(), chain: CHAIN_ID, ...entry });
  writeFileSync(file, JSON.stringify(log, null, 2) + "\n");
}

// ---------- main ----------

if (import.meta.url === `file:///${process.argv[1].replaceAll("\\", "/")}` || process.argv[1].endsWith("deploy.mjs")) {
  const send = process.argv.includes("--send");
  const m = process.env.QUESTLINE_DEPLOYER_MNEMONIC;
  if (!m) throw new Error("QUESTLINE_DEPLOYER_MNEMONIC missing (run with --env-file=.env.local)");
  const { provider, wallet, address } = await connect(m);
  const before = await provider.getBalance(address, "ugnot");
  console.log(`deployer ${address}: ${Number(before) / 1e6} GNOT  (${send ? "SENDING" : "dry run"})`);
  const gp = await provider.getGasPrice();
  console.log("chain gas price:", gp ? `${gp.amount}${gp.denom} per ${gp.gas} gas` : "unknown");

  for (const name of ORDER) {
    const path = `gno.land/r/${address}/${name}`;
    const pkg = readPackage(join(root, "realms", "r", "qlns", name), path, address);
    const bytes = pkg.files.reduce((n, f) => n + f.body.length, 0);
    if (await isDeployed(provider, path)) { console.log(`= ${path} already deployed`); continue; }
    const fee = await feeFor(provider, 30_000_000);
    console.log(`+ ${path}  ${pkg.files.length} files, ${bytes} bytes, fee ${fee.gas_fee}`);
    if (!send) continue;
    const res = await wallet.deployPackage(pkg, "broadcast_tx_commit", undefined, new Map([["ugnot", 20_000_000]]), fee);
    const tx = txSummary(res);
    console.log(`  tx ${tx.hash} at height ${tx.height}, gas used ${tx.gasUsed}`);
    const waited = await waitForRealm(provider, path);
    console.log(`  callable after ${(waited / 1000).toFixed(1)}s`);
    record({ action: "deploy", path, ...tx, callableAfterMs: waited });
  }
  if (send) {
    const after = await provider.getBalance(address, "ugnot");
    console.log(`spent ${(Number(before) - Number(after)) / 1e6} GNOT; balance ${Number(after) / 1e6} GNOT`);
  }
}
