import type { Metadata } from "next";
import Link from "next/link";
import { works } from "@/data/works";

export const metadata: Metadata = {
  title: "Works — Portfolio",
};

export default function WorksPage() {
  return (
    <section className="container-wide pt-24 pb-20">
      <p className="text-sm tracking-widest uppercase text-ink/50 mb-6">
        Works
      </p>
      <h1 className="heading-display mb-16">これまでの仕事。</h1>

      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
        {works.map((w) => (
          <li key={w.slug} className="group">
            <Link href={`/works/${w.slug}`}>
              <div className="aspect-[4/5] mb-4 overflow-hidden bg-ink/5">
                <div
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  style={{ background: w.color }}
                />
              </div>
              <p className="text-xs uppercase tracking-widest text-ink/50">
                {w.year} · {w.category}
              </p>
              <h2 className="font-serif text-xl mt-1 group-hover:text-accent transition-colors">
                {w.title}
              </h2>
              <p className="mt-2 text-sm text-ink/70 leading-relaxed">
                {w.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
