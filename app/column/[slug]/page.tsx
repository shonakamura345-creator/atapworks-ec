import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { columns, getColumn, type ColumnBlock, type ColumnCta } from "../../data/columns";

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://atapworks.co.jp";

export function generateStaticParams() {
  return columns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getColumn(slug);
  if (!c) return {};
  return {
    title: `${c.title} | Sho建築士`,
    description: c.description,
    alternates: { canonical: `/column/${c.slug}` },
    openGraph: { title: c.title, description: c.description, type: "article", url: `${siteUrl}/column/${c.slug}` },
  };
}

function Block({ b }: { b: ColumnBlock }) {
  switch (b.type) {
    case "answer":
      return (
        <div className="rounded-2xl bg-surface border-soft shadow-soft px-6 py-5">
          <div className="text-xs font-bold text-ocean">先に答え</div>
          <p className="mt-2 text-base leading-relaxed text-ink">{b.text}</p>
        </div>
      );
    case "h2":
      return <h2 className="font-head text-xl md:text-2xl font-bold text-ink pt-6">{b.text}</h2>;
    case "ul":
      return (
        <ul className="list-disc pl-5 space-y-2 text-base leading-relaxed text-ink">
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    default:
      return <p className="text-base leading-loose text-ink">{b.text}</p>;
  }
}

const ctas: Record<ColumnCta, { lead: string; label: string; href: string; external?: boolean }> = {
  book: {
    lead: "建物のしくみを、身近な物理で読み解く本を書きました。",
    label: "著書『建物は物理学である』を見る",
    href: "/#goods",
  },
  line: {
    lead: "建築のこぼれ話やイベントのお知らせを公式LINEでお届けしています。",
    label: "公式LINEを友だち追加する",
    href: "https://lin.ee/nnqRfjX",
    external: true,
  },
  talks: {
    lead: "学校での出張授業や講演、建築ツアーのご依頼を受け付けています。",
    label: "講演・出張授業の実績を見る",
    href: "/works/talks",
  },
};

export default async function ColumnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getColumn(slug);
  if (!c) notFound();
  const cta = ctas[c.cta];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.description,
    datePublished: c.published,
    dateModified: c.updated ?? c.published,
    inLanguage: "ja",
    mainEntityOfPage: `${siteUrl}/column/${c.slug}`,
    author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: "中村奨（Sho建築士）", jobTitle: "一級建築士", url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <main className="min-h-screen bg-base">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-3xl px-6 pt-28 pb-24">
        <Link href="/column" className="text-sm text-ink-sub hover:text-ink">
          ← コラム一覧へ
        </Link>
        <div className="eyebrow mt-8">COLUMN ／ {c.theme}</div>
        <h1 className="font-head text-2xl md:text-4xl font-bold text-ink mt-3 leading-snug">{c.title}</h1>
        <div className="mt-4 text-xs text-ink-sub">
          {c.published.replaceAll("-", ".")} 公開
          {c.updated ? ` ／ ${c.updated.replaceAll("-", ".")} 更新` : ""} ／ 文：Sho建築士（一級建築士・中村奨）
        </div>
        <div className="mt-10 space-y-5">
          {c.body.map((b, i) => (
            <Block key={i} b={b} />
          ))}
        </div>

        <section className="mt-16 rounded-3xl bg-surface border-soft shadow-soft px-8 py-10">
          <p className="text-sm leading-relaxed text-ink-sub">{cta.lead}</p>
          <Link
            href={cta.href}
            {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-5 inline-flex items-center gap-1.5 btn-ocean px-6 py-3 text-sm font-semibold"
          >
            {cta.label}
            <span aria-hidden>→</span>
          </Link>
          <div className="mt-8 border-t border-black/10 pt-6 text-sm leading-relaxed text-ink-sub">
            <div className="font-bold text-ink">この記事を書いた人</div>
            <p className="mt-2">
              Sho建築士（中村奨）。一級建築士。明治大学建築学科を卒業後、住宅メーカー・建設コンサルタント・工務店で設計と現場を経験。建築の面白さをSNSで発信し、著書に『建物は物理学である』。
              <Link href="/about" className="text-ocean underline ml-1">プロフィール</Link>
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
