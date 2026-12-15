import AdPlaceholder from "../advertising/AdPlaceholder";
import Link from "next/link";

type CategoryLandingPageProps = {
  title: string;
  description: string;
  introduction?: string;
  topics: {
    title: string;
    description: string;
    href?: string;
    linkLabel?: string;
  }[];
  futureCalculators: string[];
};

export default function CategoryLandingPage({
  title,
  description,
  introduction,
  topics,
  futureCalculators,
}: CategoryLandingPageProps) {
  return (
    <main className="flex-1">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-900 via-slate-950 to-slate-950"
        />
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">
            BEWO Group · Bewusstes Wohnen mit Bedacht
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100 sm:text-xl">
            {description}
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
              {title} bei BEWO
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Gut informiert entscheiden
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              {introduction ?? description}
            </p>
          </div>

          <div className="mt-10">
            <AdPlaceholder slotName="category-landing-in-content" />
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Themenübersicht
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {topics.map((topic, index) => (
                <article
                  key={topic.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-blue-200 hover:shadow-md"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-blue-100 text-sm font-extrabold text-blue-800">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-950">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {topic.description}
                  </p>
                  {topic.href && topic.linkLabel && (
                    <a
                      href={topic.href}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue-800 underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                    >
                      {topic.linkLabel}
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {futureCalculators.length > 0 && (
        <>
          <section className="bg-slate-50 px-5 py-14 sm:px-8 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
                  In Vorbereitung
                </p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  Zukünftige Rechner
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  Die folgenden Rechner und Auswertungen sind geplant und
                  werden nach und nach ergänzt.
                </p>
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {futureCalculators.map((calculator) => (
                  <li
                    key={calculator}
                    className="flex min-h-16 items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-800"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full bg-green-600"
                    />
                    {calculator}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="bg-blue-800 px-5 py-12 text-white sm:px-8 sm:py-16">
            <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-200">
                  Wir arbeiten daran
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {title}: bald verfügbar
                </h2>
              </div>
              <button
                type="button"
                disabled
                className="inline-flex w-fit cursor-not-allowed items-center rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white opacity-90"
              >
                Bald verfügbar
              </button>
            </div>
          </section>
        </>
      )}
      <section className="bg-slate-50 px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-3xl border border-blue-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">Persönliche Haushaltsanalyse</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">
            Erhalten Sie Ihren UVI, eine Einordnung anhand interner Benchmark-Klassen,
            Strategieempfehlungen und vereinfachte Szenarioanalysen.
          </p>
          <Link href="/haushalts-dashboard" className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-white hover:bg-blue-900">Zum Dashboard</Link>
        </div>
      </section>
    </main>
  );
}
