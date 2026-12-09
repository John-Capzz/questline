"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import type { QuestId } from "@/content/quests";

type Answer = { source: string; answer: string; note?: string; question: string };

export function Guide({ questId, code, chainResults }: { questId: QuestId; code?: string; chainResults: string }) {
  const [question, setQuestion] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [busy, setBusy] = useState(false);

  async function ask(q: string) {
    if (!q.trim() || busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questId, question: q, code, chainResults }),
      });
      const data = await res.json();
      setAnswers((a) => [{ question: q, source: data.source || "offline", answer: data.answer || data.error || "No answer.", note: data.note }, ...a].slice(0, 6));
      setQuestion("");
    } catch {
      setAnswers((a) => [{ question: q, source: "offline", answer: "The guide couldn't be reached. Check your connection.", }, ...a]);
    } finally {
      setBusy(false);
    }
  }

  const sourceLabel = (s: string) => (s === "offline" ? "Built-in hints" : `Guide · AI (${s})`);

  return (
    <aside className="rounded-[24px] bg-lavender-soft p-5">
      <div className="font-display font-bold text-lg">Quest Guide</div>
      <p className="text-sm text-muted mt-1">Ask anything about this quest. The guide explains; only the chain marks progress. Don&apos;t paste secrets: questions are sent to a free AI service.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {["Explain this step", "Give me a hint", "What does cur.Previous() mean?"].map((s) => (
          <button key={s} onClick={() => ask(s)} disabled={busy} className="rounded-full bg-card border border-line px-3 py-1 text-xs hover:border-lavender">
            {s}
          </button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(question); }} className="mt-3 flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={1000}
          placeholder="Ask the guide…"
          aria-label="Ask the guide"
          className="flex-1 min-w-0 rounded-full border border-line bg-card px-4 py-2 text-sm focus:outline-lavender"
        />
        <button disabled={busy || !question.trim()} className="rounded-full bg-lavender text-white px-4 py-2 text-sm font-semibold disabled:opacity-50">
          {busy ? "…" : "Ask"}
        </button>
      </form>
      <div className="mt-4 space-y-3">
        {answers.map((a, i) => (
          <div key={i} className="rounded-2xl bg-card p-4 text-sm">
            <div className="text-xs text-muted mb-1">You asked: {a.question}</div>
            <div className="text-xs font-semibold text-lavender mb-2">{sourceLabel(a.source)}</div>
            {a.note && <div className="text-xs text-muted mb-2">{a.note}</div>}
            <div className="realm-md [&_code]:font-mono [&_code]:text-[0.85em] [&_pre]:bg-paper [&_pre]:p-3 [&_pre]:rounded-xl [&_pre]:overflow-x-auto">
              <ReactMarkdown>{a.answer}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
