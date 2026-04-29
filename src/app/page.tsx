import Link from "next/link";
import { works } from "@/data/works";

export default function Home() {
  const featured = works.slice(0, 3);

  return (
    <>
      <section className="container-wide pt-24 md:pt-36 pb-20">
        <p className="text-sm tracking-widest uppercase text-ink/50 mb-6">
          Portfolio — 2026
        </p>
        <h1 className="heading-display max-w-4xl">
          静かに考え、
          <br />
          まっすぐ作る。
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
          独立した思考と、丁寧な手仕事。
          論理と直観のあいだで、ものごとの本質を見つめ、
          形にしていく仕事を集めています。
        </p>
        <div className="mt-10 flex gap-6 text-sm">
          <Link href="/works" className="link-underline">
            作品を見る →
          </Link>
          <Link href="/contact" className="link-underline">
            お問い合わせ
          </Link>
        </div>
      </section>

      <section className="container-wide py-20 border-t border-ink/10">
        <div className="flex items-end justify-between mb-12">
          <h2 className="heading-section">Selected Works</h2>
          <Link href="/works" className="text-sm link-underline">
            すべて見る
          </Link>
        </div>
        <ul className="grid md:grid-cols-3 gap-8">
          {featured.map((w) => (
            <li key={w.slug} className="group">
              <Link href={`/works/${w.slug}`}>
                <div className="aspect-[4/5] bg-ink/5 mb-4 overflow-hidden">
                  <div
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    style={{ background: w.color }}
                  />
                </div>
                <p className="text-xs uppercase tracking-widest text-ink/50">
                  {w.year} · {w.category}
                </p>
                <h3 className="font-serif text-lg mt-1 group-hover:text-accent transition-colors">
                  {w.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-narrow py-20 border-t border-ink/10">
        <h2 className="heading-section mb-6">About</h2>
        <p className="text-lg leading-relaxed text-ink/80">
          論理と分析を軸に、複雑な問題をシンプルな形に整理することを得意としています。
          抽象的な概念を扱いながらも、最終的には誰かの手に渡る確かなものを残すこと。
          それが仕事の一貫した関心です。
        </p>
        <Link href="/about" className="mt-8 inline-block link-underline text-sm">
          詳しく読む →
        </Link>
      </section>
    </>
  );
}
