import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "@/data/works";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return { title: `${work.title} — Portfolio` };
}

export default async function WorkDetail({ params }: Props) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const idx = works.findIndex((w) => w.slug === slug);
  const next = works[(idx + 1) % works.length];

  return (
    <article>
      <div
        className="w-full aspect-[16/9] md:aspect-[16/7]"
        style={{ background: work.color }}
      />
      <section className="container-narrow pt-16 pb-16">
        <p className="text-sm tracking-widest uppercase text-ink/50 mb-4">
          {work.year} · {work.category}
        </p>
        <h1 className="heading-display mb-8">{work.title}</h1>
        <p className="text-xl leading-relaxed text-ink/80 mb-12 font-serif">
          {work.summary}
        </p>

        <div className="space-y-6 text-ink/80 leading-relaxed">
          {work.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-8 mt-16 pt-10 border-t border-ink/10 text-sm">
          {work.role && (
            <div>
              <p className="text-ink/50 uppercase tracking-widest mb-2">
                Role
              </p>
              <p>{work.role}</p>
            </div>
          )}
          {work.tools && (
            <div>
              <p className="text-ink/50 uppercase tracking-widest mb-2">
                Tools
              </p>
              <p>{work.tools.join(" · ")}</p>
            </div>
          )}
        </div>

        <div className="mt-20 flex items-center justify-between text-sm">
          <Link href="/works" className="link-underline">
            ← Works
          </Link>
          <Link
            href={`/works/${next.slug}`}
            className="link-underline text-right"
          >
            Next: {next.title} →
          </Link>
        </div>
      </section>
    </article>
  );
}
