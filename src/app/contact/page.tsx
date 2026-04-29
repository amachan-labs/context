import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Portfolio",
};

export default function ContactPage() {
  return (
    <section className="container-narrow pt-24 pb-24">
      <p className="text-sm tracking-widest uppercase text-ink/50 mb-6">
        Contact
      </p>
      <h1 className="heading-display mb-10">お問い合わせ。</h1>

      <p className="text-lg leading-relaxed text-ink/80 mb-12">
        ご相談、ご依頼、雑談まで、どんな内容でもお気軽にどうぞ。
        週に一度まとめて返信しているため、少しお時間をいただくことがあります。
      </p>

      <dl className="space-y-8 text-ink/80">
        <div className="grid grid-cols-[100px_1fr] gap-6 items-baseline">
          <dt className="text-xs uppercase tracking-widest text-ink/50">
            Email
          </dt>
          <dd>
            <a href="mailto:hello@example.com" className="link-underline">
              hello@example.com
            </a>
          </dd>
        </div>
        <div className="grid grid-cols-[100px_1fr] gap-6 items-baseline">
          <dt className="text-xs uppercase tracking-widest text-ink/50">
            Social
          </dt>
          <dd className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="link-underline">
              X (Twitter)
            </a>
            <a href="#" className="link-underline">
              Instagram
            </a>
            <a href="#" className="link-underline">
              GitHub
            </a>
          </dd>
        </div>
        <div className="grid grid-cols-[100px_1fr] gap-6 items-baseline">
          <dt className="text-xs uppercase tracking-widest text-ink/50">
            Location
          </dt>
          <dd>千葉 / オンライン</dd>
        </div>
      </dl>

      <div className="mt-16 pt-10 border-t border-ink/10 text-sm text-ink/60 leading-relaxed">
        <p>
          ご依頼の際は、概要・スケジュール感・ご予算の目安を添えていただけると、
          スムーズに進められます。
        </p>
      </div>
    </section>
  );
}
