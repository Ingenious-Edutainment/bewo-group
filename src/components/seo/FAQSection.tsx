export type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  title: string;
  items: FAQItem[];
};

export default function FAQSection({ title, items }: FAQSectionProps) {
  return (
    <section className="mt-10" aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className="text-2xl font-extrabold tracking-tight text-slate-950"
      >
        {title}
      </h2>
      <div className="mt-5 space-y-3">
        {items.map(({ question, answer }) => (
          <details
            key={question}
            className="group rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 marker:hidden">
              {question}
              <span
                aria-hidden="true"
                className="shrink-0 text-xl text-blue-800 transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
