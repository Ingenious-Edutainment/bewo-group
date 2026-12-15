import Link from "next/link";
import FAQSection, { type FAQItem } from "./FAQSection";
import FAQSchema from "./FAQSchema";

type ArticleSection = {
  heading: string;
  body: string;
};

type RelatedLink = {
  title: string;
  href: string;
};

type ArticlePageProps = {
  title: string;
  intro: string;
  sections: ArticleSection[];
  relatedLinks: RelatedLink[];
  faqs?: FAQItem[];
};

export default function ArticlePage({
  title,
  intro,
  sections,
  relatedLinks,
  faqs,
}: ArticlePageProps) {
  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">
            BEWO Group · Ratgeber
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-blue-100">{intro}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          {sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2 className="text-xl font-bold tracking-tight text-slate-950">
                {heading}
              </h2>
              <p className="mt-3 leading-7 text-slate-700">{body}</p>
            </section>
          ))}
        </div>

        {faqs && faqs.length > 0 && (
          <>
            <FAQSection title="Häufige Fragen" items={faqs} />
            <FAQSchema items={faqs} />
          </>
        )}

        <section className="mt-10" aria-labelledby="related-content">
          <h2
            id="related-content"
            className="text-2xl font-extrabold tracking-tight text-slate-950"
          >
            Verwandte Inhalte
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {relatedLinks.map(({ title: linkTitle, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex min-h-16 items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-blue-900 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  {linkTitle}
                  <span
                    aria-hidden="true"
                    className="ml-4 transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
