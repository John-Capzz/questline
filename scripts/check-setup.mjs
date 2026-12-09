// Checks the founder's setup without printing any secret:
//  1. testnet balances of the deployer and drip keys on Onyx
//  2. that GROQ_API_KEY and GEMINI_API_KEY work (lists models, one tiny request each)
//
// Usage (repo root): node --env-file=.env.local scripts/check-setup.mjs
import { GnoJSONRPCProvider, GnoWallet } from "@gnolang/gno-js-client";

const rpc = process.env.NEXT_PUBLIC_GNO_RPC || "https://rpc.onyx.testnets.gno.land:443";
const provider = await GnoJSONRPCProvider.create(rpc);

console.log("== Onyx balances");
for (const [label, name] of [["deployer", "QUESTLINE_DEPLOYER_MNEMONIC"], ["drip", "QUESTLINE_DRIP_MNEMONIC"]]) {
  const m = process.env[name];
  if (!m) { console.log(`${label}: ${name} missing`); continue; }
  const w = await GnoWallet.fromMnemonic(m);
  const addr = await w.getAddress();
  const ugnot = await provider.getBalance(addr, "ugnot");
  console.log(`${label} ${addr}: ${Number(ugnot) / 1e6} GNOT`);
}

const ask = "Reply with exactly: ok";

async function groq() {
  const key = process.env.GROQ_API_KEY;
  if (!key) return "GROQ_API_KEY missing";
  const h = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const list = await fetch("https://api.groq.com/openai/v1/models", { headers: h });
  if (!list.ok) return `key rejected or service error (HTTP ${list.status})`;
  const ids = (await list.json()).data.map((m) => m.id);
  console.log("groq models:", ids.join(", "));
  const model = process.env.GROQ_MODEL || ids.find((id) => /gpt-oss-120b/.test(id)) || ids.find((id) => /llama|qwen|gpt-oss/.test(id));
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST", headers: h,
    body: JSON.stringify({ model, messages: [{ role: "user", content: ask }], max_tokens: 200 }),
  });
  const body = await r.json();
  if (!r.ok) return `chat failed with ${model} (HTTP ${r.status}): ${body.error?.message ?? ""}`;
  return `OK with ${model}: "${body.choices[0].message.content?.trim()}"`;
}

async function gemini() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return "GEMINI_API_KEY missing";
  const h = { "x-goog-api-key": key, "Content-Type": "application/json" };
  const list = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: h });
  if (!list.ok) return `key rejected or service error (HTTP ${list.status})`;
  const models = (await list.json()).models
    .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
    .map((m) => m.name.replace("models/", ""));
  console.log("gemini models:", models.filter((m) => /flash/.test(m)).join(", "));
  const candidates = process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL]
    : models.filter((m) => /flash/.test(m) && !/image|tts|audio|live|preview|exp/.test(m));
  for (const model of candidates.slice(0, 4)) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: h,
      body: JSON.stringify({ contents: [{ parts: [{ text: ask }] }] }),
    });
    const body = await r.json();
    if (r.ok) return `OK with ${model}: "${body.candidates?.[0]?.content?.parts?.[0]?.text?.trim()}"`;
    console.log(`  ${model}: HTTP ${r.status} ${body.error?.status ?? ""}`);
  }
  return "no model answered";
}

console.log("== AI guide providers");
console.log("groq:", await groq().catch((e) => "error: " + e.message));
console.log("gemini:", await gemini().catch((e) => "error: " + e.message));
