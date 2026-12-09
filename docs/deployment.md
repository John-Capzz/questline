# Deployment

Status: **Realms deployed to Onyx (9 Dec 2026). Web app deployed to Vercel (9 Dec 2026): https://questline-chi-one.vercel.app**

| Realm | Path | Deploy tx |
| --- | --- | --- |
| voterb | `gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd/voterb` | `A2DC4BDE36B849BB0BBBB2161871AAA34E9AE07339EBFE2D4E298CAAE9D3FC85` |
| pollref | `gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd/pollref` | `F81E835334EB2F44F61F09BCD5C5B214539D3AC375C3DCF46143D92F8316B724` |
| questline | `gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd/questline` | `A6564B27615A3A237F874BBF498BD2F42EC95F5F32AB30D0C5D1A96ED4892539` |

All transactions are logged in `deployments/onyx.json`. View: https://onyx.testnets.gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd/questline

**Changing a deployed realm:** Gno packages are immutable. A changed realm must be deployed at a new path (e.g. `questline2`) and the web app pointed at it; progress in the old realm stays there.

## Network

| Setting | Value |
| --- | --- |
| Chain ID | `onyx-1` |
| RPC | `https://rpc.onyx.testnets.gno.land:443` |
| Explorer | `https://onyx.testnets.gno.land` |

These were verified live on 3 Dec 2026. Check them again before each deploy, because the testnet can be reset.

## Environment variables (names only; values never go into the repo or chat)

| Name | Where | Purpose |
| --- | --- | --- |
| `QUESTLINE_DEPLOYER_MNEMONIC` | Founder's machine only (`.env.local`) | **Testnet-only** key the deploy script uses to publish our realms. Never set it on the host |
| `GROQ_API_KEY` | Server | AI guide, first choice (free tier). Optional |
| `GEMINI_API_KEY` | Server | AI guide, fallback (free tier). Optional. With neither key the app shows offline hints |
| `QUESTLINE_DRIP_MNEMONIC` | Server | **Testnet-only** key that tops up practice keys |
| `QUESTLINE_DRIP_AMOUNT_UGNOT` | Server | Amount per drip |
| `NEXT_PUBLIC_GNO_RPC` | Public | RPC URL |
| `NEXT_PUBLIC_GNO_CHAIN_ID` | Public | `onyx-1` |
| `NEXT_PUBLIC_QUESTLINE_NS` | Public | Deployer namespace, e.g. `gno.land/r/g1...` |

## Realm deployment

Scripted: `node --env-file=.env.local scripts/deploy.mjs` (dry run) then `--send`. It skips realms already on-chain. Then `node --env-file=.env.local scripts/e2e-onyx.mjs` runs one real learner journey (uses ~2 GNOT from the drip key). `scripts/check-setup.mjs` checks balances and the AI keys.

Manual steps the script follows:

1. Fund the deployer testnet key at https://faucet.gno.land. This needs a captcha, so the founder does it.
2. Deploy, in this order: `voterb`, then `pollref`, then `questline`. `questline` imports the other two.
3. Wait for automatic gpao approval. Check each package's status at https://gpas.onyx.testnets.gno.land.
4. Smoke test: read each realm's Render page, then run `scripts/e2e-onyx.mjs`.

## Web app

Deployed on Vercel (decision D5), project `questline` under the founder's account, root directory `web/`.

- Redeploy: `cd web && npx vercel deploy --prod --yes`.
- Env vars set in Vercel (production and preview): `NEXT_PUBLIC_GNO_RPC`, `NEXT_PUBLIC_GNO_CHAIN_ID`, `NEXT_PUBLIC_QUESTLINE_NS`, `QUESTLINE_DRIP_AMOUNT_UGNOT`, `QUESTLINE_DRIP_MNEMONIC`, `GROQ_API_KEY`, `GEMINI_API_KEY`. The deployer key is **not** on Vercel.
- Before each deploy:

- set the environment variables in the Vercel project settings;
- `npm run build` must pass before each deploy.

## Troubleshooting

To be filled in from real issues as they happen.
