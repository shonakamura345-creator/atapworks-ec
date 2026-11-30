import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { schoolTalks, bookEvents, tours, type TalkRecord } from "../../data/talks";

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://atapworks.co.jp";

export const metadata: Metadata = {
  title: "講演・出張授業・建築ツアーの実績 | Sho建築士（一級建築士・中村奨）",
  description:
    "一級建築士・Sho建築士（中村奨）がこれまでに行った、小学校の模型授業、高校・大学での講演、建築学生と巡る国内外の建築ツアーの実績です。学校・自治体・企業からのご依頼を受け付けています。",
  alternates: {
    canonical: "/works/talks",
  },
};

function toEvent(r: TalkRecord, kind: "talk" | "tour") {
  return {
    "@type": kind === "talk" ? "EducationEvent" : "Event",
    name: r.title,
    startDate: r.iso,
    ...(r.isoEnd ? { endDate: r.isoEnd } : {}),
    description: r.text,
    ...(r.place ? { location: { "@type": "Place", name: r.place } } : {}),
    performer: { "@type": "Person", name: "中村奨（Sho建築士）", jobTitle: "一級建築士" },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Sho建築士 講演・出張授業・建築ツアーの実績",
  url: `${siteUrl}/works/talks`,
  itemListElement: [
    ...schoolTalks.map((r) => toEvent(r, "talk")),
    ...tours.map((r) => toEvent(r, "tour")),
  ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
};

function RecordList({ items }: { items: TalkRecord[] }) {
  return (
    <ol className="space-y-4">
      {items.map((r) => (
        <li
          key={`${r.iso}-${r.title}`}
          className="rounded-2xl bg-surface border-soft shadow-soft px-6 py-5"
        >
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-num text-sm font-bold text-ocean">{r.date}</span>
            <span className="font-head text-base font-bold text-ink">{r.title}</span>
            {r.audience && (
              <span className="text-xs text-ink-sub">対象：{r.audience}</span>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-sub">{r.text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function TalksPage() {
  return (
    <main className="min-h-screen bg-base">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-6 pt-28 pb-24">
        <Link href="/#works" className="text-sm text-ink-sub hover:text-ink">
          ← トップに戻る
        </Link>

        <div className="eyebrow mt-8">WORKS</div>
        <h1 className="font-head text-3xl md:text-4xl font-bold text-ink mt-3">
          講演・出張授業・建築ツアーの実績
        </h1>
        <p className="mt-6 text-sm md:text-base leading-relaxed text-ink">
          一級建築士・Sho建築士（中村奨）は、小学校の模型授業から高校・大学での講演、建築学生と歩く海外建築ツアーまで、建築を「見て・つくって・歩いて」わかる場をつくってきました。このページでは、これまでに行った授業・講演・ツアーを1件ずつ紹介します。学校・自治体・企業の方からのご相談は、ページ下のボタンからお受けしています。
        </p>

        <div className="relative mt-10 aspect-[16/8] w-full overflow-hidden rounded-3xl">
          <Image
            src="/works/school.jpg"
            alt="小学校の体育館での建築授業"
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            style={{ objectPosition: "50% 58%" }}
            priority
          />
        </div>

        <section className="mt-16">
          <h2 className="font-head text-2xl font-bold text-ink mb-6">
            出張授業・講演
          </h2>
          <RecordList items={schoolTalks} />
          <div className="mt-4 rounded-2xl bg-surface border-soft shadow-soft px-6 py-5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-num text-sm font-bold text-ocean">{bookEvents.date}</span>
              <span className="font-head text-base font-bold text-ink">出版記念トークイベント</span>
              <span className="text-xs text-ink-sub">対象：一般</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-sub">{bookEvents.text}</p>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-head text-2xl font-bold text-ink mb-6">
            建築ツアー・建築ウォーク
          </h2>
          <RecordList items={tours} />
        </section>

        <section className="mt-16 rounded-3xl bg-surface border-soft shadow-soft px-8 py-10">
          <h2 className="font-head text-2xl font-bold text-ink">ご依頼について</h2>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-ink-sub list-disc pl-5">
            <li>学校での出張授業（模型授業・建築士の仕事の話）</li>
            <li>大学・専門学校での講演、就職ガイダンス</li>
            <li>自治体・企業向けの講演、建築ツアーの企画と案内</li>
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-ink-sub">
            日時・対象・ご予算などが決まっていなくても大丈夫です。まずはお気軽にご相談ください。
          </p>
          <dl className="mt-5 space-y-1 text-sm leading-relaxed text-ink">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold">相談先</dt>
              <dd>株式会社ATAP Works（担当：中村奨）</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold">メール</dt>
              <dd>
                <a href="mailto:info.shokenchikushi@gmail.com" className="text-ocean underline break-all">
                  info.shokenchikushi@gmail.com
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold">フォーム</dt>
              <dd>下のボタンから、トップページのお問い合わせフォームへ進めます。</dd>
            </div>
          </dl>
          <Link
            href="/#contact"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-ocean px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            講演・授業・ツアーを相談する
            <span aria-hidden>→</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
