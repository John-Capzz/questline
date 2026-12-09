"use client";
import { useCallback, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import * as chain from "@/lib/chain";
import { POLLREF, QUESTLINE, NS, webUrl } from "@/lib/config";
import { QUESTS, type QuestId } from "@/content/quests";
import { STARTER_POLL } from "@/content/starter";
import { Guide } from "./Guide";
import { Button, ChainPanel, Status, TxHash } from "./ui";

const DRAFT_KEY = "questline.pollDraft.v1";
const starter = () => STARTER_POLL.replaceAll("gno.land/r/qlns/", `${NS}/`);

type Notice = { tone: "sage" | "danger" | "sun"; title: string; body: string; hash?: string } | null;

export function Journey() {
  const [ready, setReady] = useState(false);
  const [addr, setAddr] = useState<string | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [prog, setProg] = useState<chain.Progress | null>(null);
  const [open, setOpen] = useState<QuestId>("understand");
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [log, setLog] = useState<string[]>([]);
  const [code, setCode] = useState("");
  const [report, setReport] = useState<string | null>(null);
  const [showPhrase, setShowPhrase] = useState(false);

  const note = (s: string) => setLog((l) => [...l.slice(-9), s]);

  const refresh = useCallback(async (a: string) => {
    const [b, p] = await Promise.all([chain.balanceGnot(a).catch(() => null), chain.progress(a).catch(() => null)]);
    setBalance(b);
    if (p) {
      setProg(p);
      setOpen(!p.explored ? "understand" : !p.realm || !p.verified ? (p.realm ? "verify" : "build") : "verify");
    }
    return { b, p };
  }, []);

  useEffect(() => {
    (async () => {
      setCode(localStorage.getItem(DRAFT_KEY) || starter());
      const a = await chain.address().catch(() => null);
      setAddr(a);
      if (a) await refresh(a);
      setReady(true);
    })();
  }, [refresh]);

  useEffect(() => { if (ready && code) localStorage.setItem(DRAFT_KEY, code); }, [code, ready]);

  async function run(label: string, fn: () => Promise<void>) {
    setBusy(label);
    setNotice(null);
    try { await fn(); } catch (e) {
      const msg = chain.explainTxError(e);
      setNotice({ tone: "danger", title: "That didn't work", body: msg });
      note(`${label}: failed. ${msg}`);
    } finally { setBusy(null); }
  }

  // ---------- practice key ----------

  async function topUp(a: string) {
    setBusy("Asking for free testnet coins…");
    const res = await fetch("/api/drip", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ address: a }) });
    const data = await res.json();
    if (!res.ok && res.status !== 409) throw new Error(data.error || "Top-up failed");
    if (data.hash) note(`Top-up transaction ${data.hash}`);
    for (let i = 0; i < 20; i++) {
      const b = await chain.balanceGnot(a).catch(() => 0);
      if (b > 0) { setBalance(b); return; }
      await new Promise((r) => setTimeout(r, 3000));
    }
  }

  const createKey = () => run("Create practice key", async () => {
    setBusy("Creating your practice key…");
    await chain.createPracticeKey();
    const a = (await chain.address())!;
    setAddr(a);
    await topUp(a);
    await refresh(a);
    setNotice({ tone: "sage", title: "Your practice key is ready", body: "It holds free testnet coins for your transactions. It lives only in this browser." });
  });

  // ---------- Quest 1 ----------

  const vote = (option: number) => run("Vote", async () => {
    setBusy("Sending your vote to the Town Square poll…");
    const v = await chain.call(POLLREF, "Vote", [String(option)]);
    note(`Vote: ${v.returnedError ? "refused: " + v.returnedError : "accepted"} (tx ${v.hash})`);
    if (v.returnedError && !/already voted/.test(v.returnedError)) {
      setNotice({ tone: "danger", title: "The poll refused your vote", body: v.returnedError, hash: v.hash });
      return;
    }
    setBusy("Asking Questline to check your vote…");
    const c = await chain.call(QUESTLINE, "CompleteExplore");
    note(`CompleteExplore: ${c.returnedError ? "refused: " + c.returnedError : "done"} (tx ${c.hash})`);
    if (c.returnedError) { setNotice({ tone: "danger", title: "Not complete yet", body: c.returnedError, hash: c.hash }); return; }
    await refresh(addr!);
    setNotice({ tone: "sage", title: "Quest 1 complete, verified by the chain", body: "The Questline realm saw your vote in the Town Square poll and recorded it.", hash: c.hash });
  });

  // ---------- Quest 2 ----------

  const deploy = () => run("Deploy", async () => {
    const a = addr!;
    setBusy("Finding a free name for your app…");
    const name = await chain.nextAppName(a);
    const path = `gno.land/r/${a}/${name}`;
    const source = code.replace(/^package \w+/m, `package ${name}`);
    setBusy(`Deploying ${path}…`);
    const d = await chain.deployApp(name, path, source);
    note(`Deployed ${path} (tx ${d.hash})`);
    await chain.waitUntilLive(path, (s) => setBusy(`Deployed. Your app is going live on the chain… ${s}s (usually about 35s)`));
    setBusy("Registering your app with Questline…");
    const r = await chain.call(path, "Register");
    note(`Register ${path}: ${r.returnedError ? "refused: " + r.returnedError : "done"} (tx ${r.hash})`);
    if (r.returnedError) { setNotice({ tone: "danger", title: "Questline refused the registration", body: r.returnedError, hash: r.hash }); return; }
    await refresh(a);
    setReport(null);
    setNotice({ tone: "sage", title: "Quest 2 complete: your app is live", body: `Your app is at ${path}. Questline recorded that you deployed it. Now let the chain check it.`, hash: r.hash });
  });

  // ---------- Quest 3 ----------

  const prove = () => run("Prove", async () => {
    setBusy("The chain is testing your app: create a poll, vote, vote again, vote as someone else…");
    const res = await chain.call(prog!.realm, "Prove");
    const text = res.value || res.returnedError || "(no result)";
    setReport(text);
    note(`Prove ${prog!.realm}: ${text.split("\n")[0]} (tx ${res.hash})`);
    await refresh(addr!);
    setNotice(text.startsWith("PASS")
      ? { tone: "sage", title: "Quest 3 passed. Your app is verified on-chain.", body: "The Questline realm called your functions for real and recorded the result.", hash: res.hash }
      : { tone: "danger", title: "Not yet: the chain found a problem", body: "See the checks below. Fix your code in Quest 2, deploy again, then come back.", hash: res.hash });
  });

  // ---------- render ----------

  if (!ready) return <div className="mx-auto max-w-6xl px-4 py-16 text-muted">Loading your progress from the chain…</div>;

  const done = { understand: !!prog?.explored, build: !!prog?.realm, verify: !!prog?.verified };
  const unlocked = { understand: !!addr, build: done.understand, verify: done.build };
  const poor = balance !== null && balance < 0.3;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6 min-w-0">
        <div>
          <p className="text-sm font-medium text-thread-ink">Project</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">Community Poll</h1>
        </div>

        {/* Practice key */}
        <section className="rounded-[24px] bg-card border border-line p-5">
          {!addr ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-semibold">First, a practice key</div>
                <p className="text-sm text-muted max-w-lg">It signs your transactions on the Gno.land testnet. We make it in your browser and top it up with free test coins. No wallet or sign-up.</p>
              </div>
              <Button onClick={createKey} disabled={!!busy}>Create my practice key</Button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <div className="min-w-0">
                <div className="font-semibold">Your testnet practice key</div>
                <div className="font-mono text-xs break-all text-muted">{addr}</div>
                <div className="text-xs mt-1">{balance === null ? "Balance unknown" : `${balance.toFixed(2)} test GNOT`}{poor && " · running low"}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {poor && <Button variant="quiet" disabled={!!busy} onClick={() => run("Top up", async () => { await topUp(addr); })}>Top up</Button>}
                <Button variant="quiet" onClick={() => setShowPhrase((s) => !s)}>{showPhrase ? "Hide" : "Export"} recovery phrase</Button>
              </div>
              {showPhrase && (
                <div className="w-full rounded-xl bg-sun-soft p-3 text-xs">
                  <div className="font-semibold mb-1">Recovery phrase (testnet only, keep it private)</div>
                  <div className="font-mono break-words">{chain.storedPhrase()}</div>
                  <div className="mt-1 text-muted">You can import it into a Gno wallet such as Adena to keep using this key.</div>
                </div>
              )}
            </div>
          )}
        </section>

        {busy && <ChainPanel tone="sun" title="Working…">{busy}</ChainPanel>}
        {notice && !busy && (
          <ChainPanel tone={notice.tone} title={notice.title}>
            {notice.body}
            <TxHash hash={notice.hash} />
          </ChainPanel>
        )}

        {/* The thread of quests */}
        <ol className="space-y-4">
          {QUESTS.map((q) => (
            <li key={q.id} className={`rounded-[24px] border ${open === q.id ? "border-ink bg-card" : "border-line bg-card/60"} p-5`}>
              <button
                className="w-full flex items-start justify-between gap-3 text-left disabled:cursor-not-allowed"
                disabled={!unlocked[q.id]}
                onClick={() => setOpen(q.id)}
                aria-expanded={open === q.id}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">Quest {q.number}</div>
                  <div className="font-display text-xl font-bold">{q.title}</div>
                </div>
                <Status done={done[q.id]} active={unlocked[q.id] && !done[q.id]} />
              </button>
              {open === q.id && unlocked[q.id] && (
                <div className="mt-4 space-y-4">
                  <p>{q.objective}</p>
                  <details className="text-sm text-muted">
                    <summary className="cursor-pointer">What you&apos;ll learn</summary>
                    <ul className="list-disc pl-5 mt-2 space-y-1">{q.youWillLearn.map((l) => <li key={l}>{l}</li>)}</ul>
                    <p className="mt-2">{q.whyItMatters}</p>
                  </details>
                  {q.id === "understand" && <QuestUnderstand onVote={vote} busy={!!busy} done={done.understand} />}
                  {q.id === "build" && (
                    <QuestBuild code={code} setCode={setCode} onDeploy={deploy} busy={!!busy} realm={prog?.realm} onReset={() => setCode(starter())} />
                  )}
                  {q.id === "verify" && prog?.realm && (
                    <QuestVerify realm={prog.realm} onProve={prove} busy={!!busy} report={report} verified={done.verify} addr={addr!} />
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="lg:sticky lg:top-20 lg:self-start space-y-4">
        <Guide questId={open} code={open === "build" ? code : undefined} chainResults={log.join("\n")} />
      </div>
    </div>
  );
}

function QuestUnderstand({ onVote, busy, done }: { onVote: (i: number) => void; busy: boolean; done: boolean }) {
  const [page, setPage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { chain.render(POLLREF).then(setPage).catch(() => setError("Couldn't load the poll from the chain. Refresh to try again.")); }, [busy]);
  const options = (page || "").split("\n").map((l) => l.match(/^- (\d+)\. (.+?): \d+ votes?$/)).filter(Boolean) as RegExpMatchArray[];
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line p-4">
        <div className="flex flex-wrap justify-between gap-2 text-xs text-muted mb-2">
          <span>Live from <span className="font-mono">{POLLREF}</span></span>
          <span className="flex gap-3">
            <a className="underline" href={webUrl(POLLREF)} target="_blank" rel="noreferrer">Open on Gno.land</a>
            <a className="underline" href={webUrl(POLLREF, "$source&file=pollref.gno")} target="_blank" rel="noreferrer">View the code</a>
          </span>
        </div>
        {error ? <p className="text-danger text-sm">{error}</p> : page === null ? <p className="text-sm text-muted">Loading…</p> : (
          <div className="realm-md text-sm"><ReactMarkdown>{page}</ReactMarkdown></div>
        )}
      </div>
      {!done && options.length > 0 && (
        <div>
          <p className="text-sm font-medium mb-2">Cast your vote (a real transaction signed by your practice key):</p>
          <div className="flex flex-wrap gap-2">
            {options.map((m) => <Button key={m[1]} variant="quiet" disabled={busy} onClick={() => onVote(Number(m[1]))}>{m[2]}</Button>)}
          </div>
        </div>
      )}
    </div>
  );
}

function QuestBuild({ code, setCode, onDeploy, busy, realm, onReset }: {
  code: string; setCode: (s: string) => void; onDeploy: () => void; busy: boolean; realm?: string; onReset: () => void;
}) {
  return (
    <div className="space-y-3">
      {realm && (
        <ChainPanel title="Your registered app">
          <a className="underline font-mono break-all" href={webUrl(realm)} target="_blank" rel="noreferrer">{realm}</a>
          {"\n"}Deploying again creates a new version (Gno code can&apos;t be changed after it&apos;s deployed) and points Questline at it.
        </ChainPanel>
      )}
      <div className="rounded-2xl overflow-hidden border border-line">
        <div className="flex justify-between items-center bg-ink text-paper px-4 py-2 text-xs">
          <span className="font-mono">poll.gno</span>
          <button onClick={onReset} className="underline opacity-80 hover:opacity-100">Reset to starter code</button>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          aria-label="Your poll app code"
          className="w-full h-[460px] font-mono text-[13px] leading-5 p-4 bg-[#fffdf8] outline-none resize-y"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={onDeploy} disabled={busy}>Deploy my app</Button>
        <span className="text-xs text-muted">Deploys to gno.land/r/&lt;your address&gt;/poll, then registers it with Questline.</span>
      </div>
    </div>
  );
}

function QuestVerify({ realm, onProve, busy, report, verified, addr }: {
  realm: string; onProve: () => void; busy: boolean; report: string | null; verified: boolean; addr: string;
}) {
  const lines = (report || "").split("\n").filter((l) => /^(ok|FAIL) /.test(l));
  return (
    <div className="space-y-3">
      <p className="text-sm">The chain will test <a className="underline font-mono break-all" href={webUrl(realm)} target="_blank" rel="noreferrer">{realm}</a>.</p>
      <Button onClick={onProve} disabled={busy}>Ask the chain to check my app</Button>
      {report && (
        <ChainPanel tone={report.startsWith("PASS") ? "sage" : "danger"} title={report.startsWith("PASS") ? "Checks passed" : "Checks"}>
          {lines.length ? (
            <ul className="space-y-1">
              {lines.map((l, i) => (
                <li key={i} className="flex gap-2"><span>{l.startsWith("ok") ? "✓" : "✗"}</span><span>{l.replace(/^(ok|FAIL)\s+/, "")}</span></li>
              ))}
            </ul>
          ) : report}
        </ChainPanel>
      )}
      {verified && (
        <ChainPanel title="Project complete">
          Your Community Poll app is live and verified by the chain.{"\n"}
          <a className="underline" href={webUrl(realm)} target="_blank" rel="noreferrer">Open your app</a>
          {" · "}
          <a className="underline" href={webUrl(QUESTLINE, `:u/${addr}`)} target="_blank" rel="noreferrer">Your on-chain Questline record</a>
        </ChainPanel>
      )}
    </div>
  );
}
