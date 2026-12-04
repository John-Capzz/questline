# Deployment

Status: **Planned.** Nothing is deployed yet.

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
| `ANTHROPIC_API_KEY` | Server | AI guide. Optional: the app falls back to offline hints without it |
| `QUESTLINE_DRIP_MNEMONIC` | Server | **Testnet-only** key that tops up practice keys |
| `QUESTLINE_DRIP_AMOUNT_UGNOT` | Server | Amount per drip |
| `NEXT_PUBLIC_GNO_RPC` | Public | RPC URL |
| `NEXT_PUBLIC_GNO_CHAIN_ID` | Public | `onyx-1` |
| `NEXT_PUBLIC_QUESTLINE_NS` | Public | Deployer namespace, e.g. `gno.land/r/g1...` |

## Realm deployment (to be scripted in Phase 2)

1. Fund the deployer testnet key at https://faucet.gno.land. This needs a captcha, so the founder does it.
2. Deploy, in this order: `voterb`, then `pollref`, then `questline`. `questline` imports the other two.
3. Wait for automatic gpao approval. Check each package's status at https://gpas.onyx.testnets.gno.land.
4. Smoke test: read each realm's Render page, then run `scripts/e2e-onyx.mjs`.

## Web app

The plan is Vercel (decision D5):

- set the environment variables in the Vercel project settings;
- `npm run build` must pass before each deploy.

## Troubleshooting

To be filled in from real issues as they happen.
