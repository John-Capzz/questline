// Tops up a new practice key with free TESTNET coins from the drip key.
// The drip key's recovery phrase is a server-only env var; it never reaches the browser.
import { GnoJSONRPCProvider, GnoWallet } from "@gnolang/gno-js-client";
import { TransactionEndpoint } from "@gnolang/tm2-js-client";
import { RPC_URL, isAddress } from "@/lib/config";
import { allow, clientIp } from "@/lib/ratelimit";

const AMOUNT = Number(process.env.QUESTLINE_DRIP_AMOUNT_UGNOT || 3_000_000);
const MAX_EXISTING_UGNOT = 500_000; // only top up keys that are (nearly) empty

let dripPromise: Promise<{ wallet: GnoWallet; provider: GnoJSONRPCProvider }> | null = null;
function drip() {
  if (!dripPromise) {
    dripPromise = (async () => {
      const phrase = process.env.QUESTLINE_DRIP_MNEMONIC;
      if (!phrase) throw new Error("drip not configured");
      const provider = await GnoJSONRPCProvider.create(RPC_URL);
      const wallet = await GnoWallet.fromMnemonic(phrase);
      wallet.connect(provider);
      return { wallet, provider };
    })();
    dripPromise.catch(() => (dripPromise = null));
  }
  return dripPromise;
}

export async function POST(req: Request) {
  let body: { address?: unknown };
  try { body = await req.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  const address = typeof body.address === "string" ? body.address.trim() : "";
  if (!isAddress(address)) return Response.json({ error: "That isn't a valid Gno address." }, { status: 400 });

  const ip = clientIp(req);
  if (!allow(`drip:ip:${ip}`, 5, 24 * 3600_000) || !allow(`drip:addr:${address}`, 2, 24 * 3600_000)) {
    return Response.json({ error: "Top-up limit reached for today. Try again tomorrow." }, { status: 429 });
  }

  try {
    const { wallet, provider } = await drip();
    const current = Number(await provider.getBalance(address, "ugnot"));
    if (current > MAX_EXISTING_UGNOT) {
      return Response.json({ error: "This key already has testnet coins.", balanceUgnot: current }, { status: 409 });
    }
    const gp = await provider.getGasPrice();
    const perGas = gp ? gp.amount / gp.gas : 0.001;
    const gasWanted = 10_000_000; // a first transfer to a new account used ~1.24M gas on Onyx
    const res = await wallet.transferFunds(address, new Map([["ugnot", AMOUNT]]), TransactionEndpoint.BROADCAST_TX_COMMIT, {
      gas_wanted: BigInt(gasWanted),
      gas_fee: `${Math.ceil(gasWanted * perGas * 1.2)}ugnot`,
    });
    return Response.json({ hash: res.hash, amountUgnot: AMOUNT });
  } catch (e: any) {
    const msg = String(e?.log || e?.message || e);
    console.error("drip failed:", msg.slice(0, 300));
    if (/not configured/.test(msg)) return Response.json({ error: "Top-ups aren't set up on this server yet." }, { status: 503 });
    return Response.json({ error: "The top-up didn't go through. Please try again in a moment." }, { status: 502 });
  }
}
