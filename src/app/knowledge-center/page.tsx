import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import FAQSchema from "../../components/seo/FAQSchema";
import { knowledgeAreas } from "../../data/knowledgeCenter";
import AdPlaceholder from "../../components/advertising/AdPlaceholder";

export const metadata: Metadata = {
  title: "Knowledge Center | BEWO Group",
  description: "Antworten zum BEWO Universal Value Index (UVI), zur unterjährigen Verbrauchsinformation (uVi), Haushaltsbewertungen, Strategie und Smart-Meter-Vorbereitung.",
  alternates: { canonical: "/knowledge-center" },
};

export default function KnowledgeCenterPage() {
  const questions = knowledgeAreas.flatMap((area) => area.questions);
  return (
    <main className="mx-auto w-full max-w-7xl min-w-0 px-5 py-12 sm:px-8 sm:py-16">
      <FAQSchema items={questions} />
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Wissen &amp; Orientierung</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">BEWO Knowledge Center</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">Verstehen Sie die Bewertungen, ihre Berechnung und ihre Grenzen – von den BEWO Grundlagen bis zur digitalen Vorbereitung.</p>
        <p className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
          BEWO liefert Orientierung und keine Finanzberatung. Die Ergebnisse ersetzen keine professionelle Energieberatung.
          Die Scores sind vereinfachte interne Einordnungen und keine wissenschaftlichen oder amtlichen Bewertungen.
        </p>
        <Link href="/haushalts-dashboard" className="mt-6 inline-block font-bold text-blue-700 underline underline-offset-4">Zum Haushalts-Dashboard</Link>
      </div>
      <aside className="mt-8 rounded-2xl border border-blue-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-extrabold text-slate-950">Partnernetzwerk</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">
          Entdecken Sie digitale Projekte und Plattformen, die unsere Werte rund
          um Transparenz, Wissensvermittlung und fundierte Entscheidungen teilen.
        </p>
        <Link href="/partnernetzwerk" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-blue-800 px-4 py-2 text-sm font-bold text-white hover:bg-blue-900">
          Zum Partnernetzwerk
        </Link>
      </aside>
      <AdPlaceholder slotName="knowledge-top-banner" className="mt-8" />
      <nav aria-label="Wissensbereiche" className="mt-10 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-bold text-slate-950">Wissensbereiche</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {knowledgeAreas.map((area) => <li key={area.id}><a href={`#${area.id}`} className="inline-block rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50">{area.title}</a></li>)}
        </ul>
      </nav>
      <div className="mt-10 grid gap-8">
        {knowledgeAreas.map((area, index) => (
          <Fragment key={area.id}>
            <section id={area.id} aria-labelledby={`${area.id}-title`} className="min-w-0 scroll-mt-32 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
              <h2 id={`${area.id}-title`} className="text-2xl font-extrabold text-slate-950">{area.title}</h2>
              {area.subtitle && <p className="mt-1 text-sm font-semibold text-blue-800">{area.subtitle}</p>}
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{area.description}</p>
              {area.cta && (
                <Link href={area.cta.href} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-blue-800 px-4 py-2 text-sm font-bold text-white hover:bg-blue-900">
                  {area.cta.label}
                </Link>
              )}
              <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                {area.questions.map((item) => (
                  <details key={item.question} className="group py-4">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold leading-6 text-slate-900">
                      <span>{item.question}</span><span aria-hidden="true" className="shrink-0 text-xl text-blue-700 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
            {index === 4 && <AdPlaceholder slotName="knowledge-after-area-5" />}
          </Fragment>
        ))}
      </div>
      <AdPlaceholder slotName="knowledge-bottom" className="mt-8" />
    </main>
  );
}
