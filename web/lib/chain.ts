"use client";
// Browser-side access to the Gno chain: reading realms and signing transactions
// with the user's testnet practice key. Nothing here talks to our server.
import { GnoJSONRPCProvider, GnoWallet } from "@gnolang/gno-js-client";
import { generateEntropy, TransactionEndpoint } from "@gnolang/tm2-js-client";
import { Bip39 } from "@cosmjs/crypto";
import { RPC_URL, QUESTLINE, NS } from "./config";

const KEY_STORAGE = "questline.practiceKey.v1";
const COMMIT = TransactionEndpoint.BROADCAST_TX_COMMIT;

let providerPromise: Promise<GnoJSONRPCProvider> | null = null;
export function provider() {
  if (!providerPromise) providerPromise = GnoJSONRPCProvider.create(RPC_URL);
  return providerPromise;
}

// ---------- practice key ----------

export function storedPhrase(): string | null {
  try { return localStorage.getItem(KEY_STORAGE); } catch { return null; }
}

export async function createPracticeKey(): Promise<string> {
  const phrase = Bip39.encode(generateEntropy()).toString();
  localStorage.setItem(KEY_STORAGE, phrase);
  return phrase;
}

export function forgetPracticeKey() {
  localStorage.removeItem(KEY_STORAGE);
  walletCache = null;
}

let walletCache: { phrase: string; wallet: GnoWallet } | null = null;
export async function wallet(): Promise<GnoWallet> {
  const phrase = storedPhrase();
  if (!phrase) throw new Error("No practice key yet");
  if (walletCache?.phrase === phrase) return walletCache.wallet;
  const w = await GnoWallet.fromMnemonic(phrase);
  w.connect(await provider());
  walletCache = { phrase, wallet: w };
  return w;
}

export async function address(): Promise<string | null> {
  if (!storedPhrase()) return null;
  return (await wallet()).getAddress();
}

export async function balanceGnot(addr: string): Promise<number> {
  const p = await provider();
  return Number(await p.getBalance(addr, "ugnot")) / 1e6;
}

// ---------- results ----------

/** Turns a Gno return value like `("PASS\n..." string)` into a JS string. */
export function unquote(raw: string): string {
  // Go-quoted strings escape newlines, so no dotAll flag is needed.
  const m = raw.match(/^\("((?:[^"\\]|\\.)*)" string\)/);
  if (!m) return raw;
  try { return JSON.parse(`"${m[1]}"`); } catch { return m[1]; }
}

export type TxOutcome = {
  hash: string;
  /** Error message the realm function returned (the transaction still succeeded). */
  returnedError?: string;
  /** Return value, decoded when it is a string. */
  value?: string;
  gasUsed?: string;
};

function decode(res: any): TxOutcome {
  const b64 = res?.deliver_tx?.ResponseBase?.Data ?? res?.deliver_tx?.data ?? "";
  const raw = b64 ? atob(b64).trim() : "";
  const gasUsed = res?.deliver_tx?.ResponseBase?.GasUsed ?? res?.deliver_tx?.GasUsed;
  // A returned error looks like: (&(struct{("message" string)} errors.errorString) *errors.errorString)
  if (/\*errors\.|errors\.errorString/.test(raw)) {
    const msg = raw.match(/\("((?:[^"\\]|\\.)*)" string\)/);
    return { hash: res.hash, returnedError: msg ? unquote(msg[0]) : raw, gasUsed };
  }
  return { hash: res.hash, value: raw && raw !== "(undefined)" ? unquote(raw) : undefined, gasUsed };
}

/** Explains a failed transaction in plain English, keeping the chain's own message. */
export function explainTxError(e: unknown): string {
  const msg = String((e as any)?.log || (e as any)?.message || e);
  if (/insufficient|InsufficientFunds/i.test(msg)) return "Your practice key ran out of testnet coins. Use “Top up” on your key card, then try again.";
  if (/account is not initialized|UnknownAddress/i.test(msg)) return "Your practice key has no testnet coins yet. Wait for the top-up to arrive, then try again.";
  if (/OutOfGas/i.test(msg)) return "The transaction ran out of gas. Try again; if it keeps happening, your code may loop for too long.";
  if (/panic/i.test(msg)) return "Your code panicked, so the chain undid the whole transaction. In Gno, a realm called by another realm should return an error instead of panicking.\n\nChain message: " + firstLine(msg);
  return "The chain refused the transaction.\n\nChain message: " + firstLine(msg);
}
/** Keeps the useful part of a chain error: the error type and its message trace. */
const firstLine = (s: string) => {
  const trace = s.match(/\d+\s+\/\S+ - (.+)/);
  const type = s.match(/Data: [&*]?([\w.]+)/);
  if (trace || type) return [type?.[1], trace?.[1]].filter(Boolean).join(": ").slice(0, 600);
  return s.split("\n").filter((l) => l.trim()).slice(0, 3).join("\n").slice(0, 600);
};

async function fee(gasWanted: number) {
  const gp = await (await provider()).getGasPrice();
  const perGas = gp ? gp.amount / gp.gas : 0.001;
  return { gas_wanted: BigInt(gasWanted), gas_fee: `${Math.max(1, Math.ceil(gasWanted * perGas * 1.2))}ugnot` };
}

// ---------- transactions ----------

export async function call(path: string, fn: string, args: string[] = [], gas = 15_000_000): Promise<TxOutcome> {
  const w = await wallet();
  const res = await w.callMethod(path, fn, args, COMMIT, undefined, new Map([["ugnot", 3_000_000]]), await fee(gas));
  return decode(res);
}

export async function deployApp(name: string, path: string, source: string): Promise<TxOutcome> {
  const w = await wallet();
  const pkg = {
    name,
    path,
    // The chain rejects a package whose files aren't sorted by name ("has unsorted files").
    files: [
      { name: `${name}.gno`, body: source },
      { name: "gnomod.toml", body: `module = "${path}"\ngno = "0.9"\n` },
    ].sort((a, b) => (a.name < b.name ? -1 : 1)),
  };
  const res = await w.deployPackage(pkg as any, COMMIT, undefined, new Map([["ugnot", 5_000_000]]), await fee(25_000_000));
  return decode(res);
}

// ---------- reads ----------

export async function render(path: string, args = ""): Promise<string> {
  return (await provider()).getRenderOutput(path, args);
}

export async function exists(path: string): Promise<boolean> {
  try { await (await provider()).getFileContent(path); return true; } catch { return false; }
}

/** Waits until a new realm can be called (about 35 s on Onyx). */
export async function waitUntilLive(path: string, onTick?: (seconds: number) => void, timeoutMs = 240_000) {
  const start = Date.now();
  for (;;) {
    try { await render(path); return; } catch (e: any) {
      if (/NoRenderDecl/.test(String(e?.log || e?.message || e))) return;
    }
    const s = Math.round((Date.now() - start) / 1000);
    onTick?.(s);
    if (Date.now() - start > timeoutMs) throw new Error("Your app is taking unusually long to go live. Refresh the page in a minute.");
    await new Promise((r) => setTimeout(r, 3000));
  }
}

export type Progress = {
  explored: boolean;
  realm: string;
  verified: boolean;
  verifiedAt: number;
  lastResult: string;
  checks: number;
};

export async function progress(addr: string): Promise<Progress> {
  const raw = await (await provider()).evaluateExpression(QUESTLINE, `Progress("${addr}")`);
  return JSON.parse(unquote(raw.trim()));
}

/** First unused app name in the user's namespace: poll, poll2, poll3, ... */
export async function nextAppName(addr: string): Promise<string> {
  for (let i = 1; i < 50; i++) {
    const name = i === 1 ? "poll" : `poll${i}`;
    if (!(await exists(`gno.land/r/${addr}/${name}`))) return name;
  }
  throw new Error("Too many app versions");
}

export const QUESTLINE_IMPORT = `${NS}/questline`;
