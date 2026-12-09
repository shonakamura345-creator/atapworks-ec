import type { Metadata } from "next";
import Link from "next/link";
import { columns } from "../data/columns";

export const metadata: Metadata = {
  title: "建築の疑問コラム | Sho建築士（一級建築士・中村奨）",
  description:
    "「建物はなぜ倒れないの？」「耐震と免震はどう違う？」など、身のまわりの建築の疑問に、一級建築士のSho建築士がやさしく答えるコラムです。",
  alternates: { canonical: "/column" },
};

export default function ColumnIndexPage() {
  const list = [...columns].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <main className="min-h-screen bg-base">
      <div className="mx-auto max-w-4xl px-6 pt-28 pb-24">
        <Link href="/" className="text-sm text-ink-sub hover:text-ink">
          ← トップに戻る
        </Link>
        <div className="eyebrow mt-8">COLUMN</div>
        <h1 className="font-head text-3xl md:text-4xl font-bold text-ink mt-3">建築の疑問コラム</h1>
        <p className="mt-6 text-sm md:text-base leading-relaxed text-ink">
          身のまわりの建物について、ふと気になった疑問に一級建築士のSho建築士が答えます。
        </p>
        <ul className="mt-12 space-y-4">
          {list.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/column/${c.slug}`}
                className="block rounded-2xl bg-surface border-soft shadow-soft px-6 py-5 transition-opacity hover:opacity-80"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-num text-sm font-bold text-ocean">{c.published.replaceAll("-", ".")}</span>
                  <span className="text-xs text-ink-sub">{c.theme}</span>
                </div>
                <h2 className="mt-2 font-head text-lg font-bold text-ink">{c.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-sub">{c.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
