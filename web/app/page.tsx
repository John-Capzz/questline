import Link from "next/link";
import { QUESTS } from "@/content/quests";
import { QUESTLINE, webUrl } from "@/lib/config";

const STEPS = [
  { label: "Explore", text: "Read a live poll realm, open its code, and cast a real vote.", tone: "bg-sun-soft" },
  { label: "Build", text: "Fix a real bug in your own poll app, then deploy it to your own address.", tone: "bg-lavender-soft" },
  { label: "Verify", text: "The chain calls your app as two different voters and records the result.", tone: "bg-sage-soft" },
];

export default function Home() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:pt-24">
        <p className="text-sm font-medium text-thread-ink mb-4">A guided builder for Gno.land</p>
        <h1 className="font-display font-extrabold tracking-tight text-5xl sm:text-7xl leading-[1.02] max-w-4xl">
          Build a real app.
          <br />
          <span className="text-thread">One quest</span> at a time.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted max-w-2xl">
          In about 30 minutes you&apos;ll have your own Community Poll app live on Gno.land. Not a tutorial sandbox:
          real code, deployed to your own address, checked by the chain itself.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/build" className="rounded-full bg-thread text-white px-6 py-3 font-semibold hover:bg-thread-ink">
            Start the Community Poll project
          </Link>
          <a href={webUrl(QUESTLINE)} className="rounded-full border border-line bg-card px-6 py-3 font-semibold hover:border-ink">
            See who has built one
          </a>
        </div>
        <p className="mt-4 text-sm text-muted">No wallet, no account, no money. We make a free testnet practice key in your browser.</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.label} className={`rounded-[24px] ${s.tone} p-6`}>
              <div className="font-display text-sm font-bold uppercase tracking-wider text-muted">Quest {i + 1}</div>
              <div className="font-display text-2xl font-bold mt-1">{s.label}</div>
              <p className="mt-2 text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">Only the chain decides when you&apos;ve passed</h2>
            <p className="mt-3 text-muted">
              Your progress isn&apos;t a checkbox in our database. It&apos;s stored in the Questline realm on Gno.land.
              Quest 3 runs your live functions from another realm, with real caller identities, and writes the result
              on-chain for anyone to check.
            </p>
            <p className="mt-3 text-muted">
              A Quest Guide answers your questions along the way. It explains; it never marks anything complete.
            </p>
          </div>
          <ol className="space-y-3">
            {QUESTS.map((q) => (
              <li key={q.id} className="rounded-2xl border border-line p-4">
                <div className="font-semibold">{q.number}. {q.title}</div>
                <div className="text-sm text-muted mt-1">{q.objective}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
