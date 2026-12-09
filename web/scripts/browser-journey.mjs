// Walks the full Questline journey in a real (headless) browser against a running app,
// using the real Onyx testnet. Spends ~3 GNOT from the drip key (via /api/drip).
//
//   BASE_URL=http://localhost:3123 node scripts/browser-journey.mjs [screenshotDir]
import { chromium } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = process.env.BASE_URL || "http://localhost:3123";
const NS = process.env.NEXT_PUBLIC_QUESTLINE_NS || "gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd";
const shots = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", ".journey-shots");
mkdirSync(shots, { recursive: true });

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const fixed = readFileSync(join(repo, "realms/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollfixed/poll.gno"), "utf8")
  .replace(/^\/\/ GENERATED.*\n/, "")
  .replace(/^package pollfixed$/m, "package poll")
  .replaceAll("gno.land/r/qlns/", `${NS}/`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const consoleErrors = [];
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
page.on("pageerror", (e) => consoleErrors.push(String(e)));

const t0 = Date.now();
const log = (s) => console.log(`[${((Date.now() - t0) / 1000).toFixed(0)}s] ${s}`);
async function waitFor(text, timeout) {
  const ok = page.getByText(text, { exact: false }).first();
  const bad = page.getByText("That didn't work").first();
  const result = await Promise.race([
    ok.waitFor({ timeout }).then(() => "ok"),
    bad.waitFor({ timeout }).then(() => "bad"),
  ]);
  if (result === "bad") {
    const panel = await bad.locator("..").innerText();
    await page.screenshot({ path: join(shots, "failure.png"), fullPage: true });
    throw new Error("App showed an error:\n" + panel);
  }
}

try {
  await page.goto(`${BASE}/build`);
  await page.getByRole("button", { name: "Create my practice key" }).click();
  log("creating practice key");
  await waitFor("Your practice key is ready", 120_000);
  log("key ready: " + (await page.locator(".font-mono").first().innerText()));
  await page.screenshot({ path: join(shots, "1-key.png"), fullPage: true });

  await page.getByRole("button", { name: "Tools for builders" }).click();
  log("voting");
  await waitFor("Quest 1 complete, verified by the chain", 120_000);
  log("Quest 1 complete");
  await page.screenshot({ path: join(shots, "2-quest1.png"), fullPage: true });

  await page.locator('textarea[aria-label="Your poll app code"]').fill(fixed);
  await page.getByRole("button", { name: "Deploy my app" }).click();
  log("deploying app");
  await waitFor("Quest 2 complete: your app is live", 300_000);
  log("Quest 2 complete");
  await page.screenshot({ path: join(shots, "3-quest2.png"), fullPage: true });

  await page.getByRole("button", { name: "Ask the chain to check my app" }).click();
  log("proving");
  await waitFor("Quest 3 passed", 180_000);
  log("Quest 3 passed");
  await page.screenshot({ path: join(shots, "4-quest3.png"), fullPage: true });
  console.log("JOURNEY PASSED");
} catch (e) {
  console.log("JOURNEY FAILED:", e.message);
  process.exitCode = 1;
} finally {
  if (consoleErrors.length) console.log("browser console errors:\n" + consoleErrors.slice(0, 10).join("\n"));
  await browser.close();
}
