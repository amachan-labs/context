import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Portfolio",
};

const principles = [
  {
    title: "分析的に、しかし直観的に",
    body: "複雑なものをまず構造で捉え、そのあとで余白と感覚で整える。論理だけでも、感覚だけでも辿り着けない場所を目指しています。",
  },
  {
    title: "本質を残し、装飾を削る",
    body: "あたらしさよりも、十年後も古びない造形を。仕事の中心には、必要なものだけを丁寧に置くという素朴な指針があります。",
  },
  {
    title: "独立した思考を保つ",
    body: "流行や合意よりも、自分の目で見て妥当だと思えるかを大切にしています。流されないことは冷たさではなく、相手への誠実さの形だと考えています。",
  },
];

const timeline = [
  { year: "2023", text: "独立。屋号を置かず、個人名義で活動を開始。" },
  { year: "2021", text: "デザインスタジオにて、ブランディングと情報設計を担当。" },
  { year: "2018", text: "受託開発会社でフロントエンドエンジニアとして従事。" },
  { year: "2014", text: "美術系大学を卒業。専攻はビジュアルコミュニケーション。" },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-narrow pt-24 pb-16">
        <p className="text-sm tracking-widest uppercase text-ink/50 mb-6">
          About
        </p>
        <h1 className="heading-display">考え方について。</h1>
        <p className="mt-10 text-lg leading-relaxed text-ink/80">
          ひとりで黙々と考える時間と、誰かのために手を動かす時間。
          そのふたつを行き来しながら、Webサイト、ブランディング、編集の仕事をしています。
          飾り立てるよりも、伝えたいことの輪郭を慎重になぞるような仕事を心がけています。
        </p>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          複雑な情報を整理することと、ひとつの素材をじっと観察すること。
          一見遠いふたつの作業が、自分の中ではいつも同じ場所からきています。
        </p>
      </section>

      <section className="container-narrow py-16 border-t border-ink/10">
        <h2 className="heading-section mb-10">仕事の指針</h2>
        <ul className="space-y-10">
          {principles.map((p) => (
            <li key={p.title}>
              <h3 className="font-serif text-xl mb-3 text-accent">
                {p.title}
              </h3>
              <p className="leading-relaxed text-ink/80">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-narrow py-16 border-t border-ink/10">
        <h2 className="heading-section mb-10">これまで</h2>
        <ul className="space-y-6">
          {timeline.map((t) => (
            <li
              key={t.year}
              className="grid grid-cols-[80px_1fr] gap-6 items-baseline"
            >
              <span className="font-serif text-accent">{t.year}</span>
              <span className="text-ink/80">{t.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-narrow py-16 border-t border-ink/10">
        <h2 className="heading-section mb-6">扱う領域</h2>
        <div className="grid sm:grid-cols-2 gap-8 text-ink/80">
          <div>
            <h3 className="font-serif text-lg mb-3">デザイン</h3>
            <ul className="space-y-1 text-sm">
              <li>ブランドアイデンティティ</li>
              <li>Webサイト設計</li>
              <li>エディトリアル</li>
              <li>パッケージ</li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-lg mb-3">実装</h3>
            <ul className="space-y-1 text-sm">
              <li>Next.js / React</li>
              <li>TypeScript</li>
              <li>Astro / SvelteKit</li>
              <li>静的サイト生成全般</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
