import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ratgeber | BEWO Group",
  description:
    "Wissen rund um Wohnen, Energie, Verbrauch und Pflege – verständlich erklärt im BEWO Group Ratgeber.",
};

const articles = [
  {
    title: "Pflegegrad 1",
    description:
      "Erfahren Sie, was Pflegegrad 1 bedeutet und welche Unterstützung infrage kommen kann.",
    href: "/pflegegrad-1",
    topic: "Pflege",
  },
  {
    title: "Pflegegrad 2",
    description:
      "Ein kompakter Überblick über Voraussetzungen und Leistungen bei Pflegegrad 2.",
    href: "/pflegegrad-2",
    topic: "Pflege",
  },
  {
    title: "Pflegegrad 3",
    description:
      "Informationen zu Pflegegrad 3, möglichen Leistungen und Unterstützung im Alltag.",
    href: "/pflegegrad-3",
    topic: "Pflege",
  },
  {
    title: "Pflegegrad 4",
    description:
      "Ein Überblick zu Voraussetzungen und Unterstützungsmöglichkeiten bei Pflegegrad 4.",
    href: "/pflegegrad-4",
    topic: "Pflege",
  },
  {
    title: "Pflegegrad 5",
    description:
      "Wissenswertes zu Pflegegrad 5 und besonderen Unterstützungsbedarfen.",
    href: "/pflegegrad-5",
    topic: "Pflege",
  },
  {
    title: "Pflegegrad beantragen",
    description:
      "Die wichtigsten Schritte von der Antragstellung bis zur Entscheidung.",
    href: "/pflegegrad-beantragen",
    topic: "Pflege",
  },
  {
    title: "Pflegegrad Widerspruch",
    description:
      "Orientierung zu Widerspruch, Fristen und möglichen nächsten Schritten.",
    href: "/pflegegrad-widerspruch",
    topic: "Pflege",
  },
  {
    title: "Heizkosten Wohnung",
    description:
      "Welche Faktoren die Heizkosten einer Wohnung beeinflussen können.",
    href: "/heizkosten-wohnung",
    topic: "Energie",
  },
  {
    title: "Heizkosten Haus",
    description:
      "Wissenswertes zu Einflussgrößen, Verbrauch und Sparmöglichkeiten im Haus.",
    href: "/heizkosten-haus",
    topic: "Energie",
  },
  {
    title: "Heizkosten 2026",
    description:
      "Orientierung zu Kostenentwicklung, Einflussfaktoren und Energiekostenplanung.",
    href: "/heizkosten-2026",
    topic: "Energie",
  },
  {
    title: "Heizkosten pro Quadratmeter",
    description:
      "Erfahren Sie, wie Wohnfläche und weitere Bedingungen Heizkosten je Quadratmeter beeinflussen.",
    href: "/heizkosten-pro-qm",
    topic: "Energie",
  },
  {
    title: "Heizkosten senken",
    description:
      "Ansätze für bewussteres Heizen und langfristige Einsparmöglichkeiten.",
    href: "/heizkosten-senken",
    topic: "Energie",
  },
  {
    title: "Stromverbrauch Haushalt",
    description:
      "Ein Überblick über Faktoren, die den Stromverbrauch im Haushalt beeinflussen.",
    href: "/stromverbrauch-haushalt",
    topic: "Energie",
  },
  {
    title: "Stromkosten pro Jahr",
    description:
      "Verstehen Sie, wie Verbrauch und Strompreis die jährlichen Kosten bestimmen.",
    href: "/stromkosten-pro-jahr",
    topic: "Energie",
  },
  {
    title: "Wasserverbrauch pro Person",
    description:
      "Einordnung des Wasserverbrauchs und praktische Ansätze zum Wassersparen.",
    href: "/wasserverbrauch-pro-person",
    topic: "Verbrauch",
  },
  {
    title: "Wasserkosten pro Quadratmeter",
    description:
      "Erfahren Sie, welche Faktoren Wasserkosten beeinflussen und wie sich Werte vergleichen lassen.",
    href: "/wasserkosten-pro-qm",
    topic: "Verbrauch",
  },
  {
    title: "Wasserverbrauch Familie",
    description:
      "Orientierung zum Wasserverbrauch im Familienhaushalt und möglichen Spartipps.",
    href: "/wasserverbrauch-familie",
    topic: "Verbrauch",
  },
  {
    title: "Wasserverbrauch 2 Personen",
    description:
      "Informationen zu Verbrauch, Kostenfaktoren und Einsparmöglichkeiten im Zweipersonenhaushalt.",
    href: "/wasserverbrauch-2-personen",
    topic: "Verbrauch",
  },
  {
    title: "Haushaltskosten berechnen",
    description:
      "Wichtige Kostenarten im Haushalt erkennen und den Überblick behalten.",
    href: "/haushaltskosten-berechnen",
    topic: "Verbrauch",
  },
  {
    title: "Verbrauch senken",
    description:
      "Ansätze zum bewussten Sparen von Energie und Wasser im Alltag.",
    href: "/verbrauch-senken",
    topic: "Verbrauch",
  },
];

export default function RatgeberPage() {
  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">
            BEWO Group · Bewusstes Wohnen mit Bedacht
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Ratgeber
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100 sm:text-xl">
            Wissen rund um Wohnen, Energie, Verbrauch und Pflege.
          </p>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.href}
              href={article.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-700">
                {article.topic}
              </span>
              <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-950">
                {article.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {article.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-800">
                Zum Ratgeber
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
