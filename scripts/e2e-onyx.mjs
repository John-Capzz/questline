// Runs one real learner journey on the Onyx TESTNET, end to end:
//   new random practice key -> drip funds it -> Quest 1 (vote + CompleteExplore)
//   -> Quest 2 (deploy fixed poll app + Register) -> Quest 3 (Prove) -> read Progress.
// Every step is a real transaction; hashes, gas and timings go to deployments/onyx.json.
//
//   node --env-file=.env.local scripts/e2e-onyx.mjs
import { join } from "node:path";
import { GnoWallet } from "@gnolang/gno-js-client";
import { root, connect, feeFor, readPackage, waitForRealm, txSummary, record, isNetworkError } from "./deploy.mjs";

const DRIP_UGNOT = Number(process.env.QUESTLINE_DRIP_AMOUNT_UGNOT || 2_000_000);
const COMMIT = "broadcast_tx_commit";

const drip = await connect(process.env.QUESTLINE_DRIP_MNEMONIC);
const deployer = await connect(process.env.QUESTLINE_DEPLOYER_MNEMONIC);
const ns = deployer.address;
const QUESTLINE = `gno.land/r/${ns}/questline`;
const POLLREF = `gno.land/r/${ns}/pollref`;
const provider = drip.provider;

const learner = await GnoWallet.createRandom();
learner.connect(provider);
const addr = await learner.getAddress();
console.log("learner practice key:", addr);

const steps = [];
function decodeData(res) {
  const b64 = res.deliver_tx?.ResponseBase?.Data ?? res.deliver_tx?.data;
  return b64 ? Buffer.from(b64, "base64").toString("utf8") : "";
}
let stopped = false;
async function step(label, fn) {
  if (stopped) return null;
  const t = Date.now();
  try {
    let res;
    for (let attempt = 1; ; attempt++) {
      try { res = await fn(); break; } catch (e) {
        // Network errors happen before the tx reaches the chain, so retrying can't double-send.
        if (!isNetworkError(e) || attempt === 3) throw e;
        console.log(`     network error (${e.message.slice(0, 80)}), retrying in 5s`);
        await new Promise((r) => setTimeout(r, 5000));
      }
    }
    const tx = res?.hash ? txSummary(res) : {};
    const data = res?.hash ? decodeData(res) : res;
    console.log(`ok   ${label}  ${tx.hash ?? ""} gas ${tx.gasUsed ?? "-"}  ${((Date.now() - t) / 1000).toFixed(1)}s`);
    if (data) console.log("     ->", String(data).replace(/\n/g, "\n        "));
    steps.push({ label, ok: true, ...tx, result: String(data ?? "") });
    return res;
  } catch (e) {
    const msg = e?.log || e?.message || String(e);
    console.log(`FAIL ${label}: ${msg.slice(0, 400)}`);
    steps.push({ label, ok: false, error: msg.slice(0, 1000) });
    stopped = true; // later quests depend on this one
    return null;
  }
}
const call = async (path, fn, args = []) =>
  learner.callMethod(path, fn, args, COMMIT, undefined, new Map([["ugnot", 3_000_000]]), await feeFor(provider, 10_000_000));

// 0. Fund the practice key from the drip key.
await step(`drip ${DRIP_UGNOT / 1e6} GNOT`, async () =>
  drip.wallet.transferFunds(addr, new Map([["ugnot", DRIP_UGNOT]]), COMMIT, await feeFor(provider, 10_000_000))); // a first transfer to a new account used >1.2M gas on Onyx

// 1. Quest 1. First try CompleteExplore before voting, to see how a returned error surfaces.
await step("Quest 1: CompleteExplore before voting (should be refused)", () => call(QUESTLINE, "CompleteExplore"));
await step("Quest 1: vote in the Town Square poll", () => call(POLLREF, "Vote", ["1"]));
await step("Quest 1: CompleteExplore", () => call(QUESTLINE, "CompleteExplore"));

// 2. Quest 2: deploy the fixed starter as the learner's own poll app, then Register.
const appPath = `gno.land/r/${addr}/poll`;
const pkg = readPackage(join(root, "realms", "r", "g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5", "pollfixed"), appPath, ns);
pkg.name = "poll";
pkg.files = pkg.files.map((f) => ({ ...f, body: f.body.replace(/^package pollfixed$/m, "package poll") }));
const deployed = await step(`Quest 2: deploy ${appPath}`, async () =>
  learner.deployPackage(pkg, COMMIT, undefined, new Map([["ugnot", 5_000_000]]), await feeFor(provider, 20_000_000)));
if (deployed) {
  await step("Quest 2: wait until the app is callable", async () => {
    const ms = await waitForRealm(provider, appPath);
    return `callable after ${(ms / 1000).toFixed(1)}s`;
  });
}
await step("Quest 2: Register", () => call(appPath, "Register"));

// 3. Quest 3: Prove.
await step("Quest 3: Prove", () => call(appPath, "Prove"));

// Read the result back from the chain (always, even after a failure).
stopped = false;
await step("read Progress", () => provider.evaluateExpression(QUESTLINE, `Progress("${addr}")`));
const left = Number(await provider.getBalance(addr, "ugnot"));
const funded = steps[0]?.ok ? DRIP_UGNOT : 0;
console.log(`learner funded ${funded / 1e6} GNOT, spent ${(funded - left) / 1e6}, left ${left / 1e6}`);
record({ action: "e2e", learner: addr, app: appPath, fundedUgnot: funded, spentUgnot: funded - left, steps });
