import type { Metadata } from "next";
import Link from "next/link";
import FAQSection from "../../components/seo/FAQSection";
import FAQSchema from "../../components/seo/FAQSchema";

export const metadata: Metadata = {
  title: "UVI Hub | BEWO Group",
  description: "Erfahren Sie, wie der BEWO Universal Value Index Haushaltskosten einordnet und das Dashboard unterstützt.",
};

const questions = [
  { question: "Was ist der UVI?", answer: "Der BEWO Universal Value Index ordnet ausgewählte Haushaltskosten auf einer Skala von 0 bis 100 nach internen Schwellen ein. Höhere Werte sind im Modell günstiger." },
  { question: "Wie wird der UVI berechnet?", answer: "Fünf gleich gewichtete Kriterien erhalten jeweils 0, 50 oder 100 Punkte. Der gerundete Mittelwert ergibt den UVI und wird einer Klasse von A bis E zugeordnet." },
  { question: "Welche Faktoren beeinflussen den UVI?", answer: "Wohnkosten pro Quadratmeter, Gesamtkosten pro Person, der Energie- und Wasserkostenanteil sowie die gesamten monatlichen Kosten fließen ein." },
  { question: "Wie hängen Kosten, Nachhaltigkeit und Risiko zusammen?", answer: "Health, Risk und Sustainability nutzen den UVI und weitere Kosten- oder Ressourcenindikatoren. Sie überschneiden sich, messen aber weder finanzielle Sicherheit noch tatsächliche CO₂-Emissionen vollständig." },
  { question: "Warum ist der UVI eine Grundlage des Dashboards?", answer: "Der UVI bündelt ausgewählte Kostenkennzahlen und fließt in weitere BEWO Bewertungen und Empfehlungen ein. Andere Module berücksichtigen zusätzliche Faktoren." },
];

export default function UviPage() {
  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">BEWO Group · Haushaltsanalyse</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">BEWO UVI Hub</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-blue-100">Verstehen Sie, wie der Universal Value Index Ihre Haushaltsanalyse unterstützt.</p>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-blue-100">
            Dieser BEWO UVI ist ein eigenes Bewertungsmodell und nicht die gesetzliche uVi.
          </p>
          <Link
            href="/wissen/unterjaehrige-verbrauchsinformation"
            className="mt-3 inline-block font-semibold text-white underline underline-offset-4"
          >
            Informationen zur unterjährigen Verbrauchsinformation (uVi)
          </Link>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <FAQSchema items={questions} />
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-slate-950">Was ist der UVI?</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">{questions[0].answer}</p>
          <h2 className="mt-6 text-xl font-bold text-slate-950">Wie wird der UVI berechnet?</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">
            Wohnkosten pro m² und Jahr (Schwellen 200 / 350 €), Gesamtkosten pro Person und Monat
            (250 / 500 €), Energieanteil (10 / 20 %), Wasseranteil (3 / 7 %) und monatliche
            Gesamtkosten (1.500 / 3.000 €) zählen gleich viel. Bis zur ersten Schwelle werden
            100 Punkte, bis zur zweiten 50 und darüber 0 Punkte vergeben. Der gerundete
            Mittelwert ergibt den UVI.
          </p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">
            Der UVI ist eine vereinfachte interne Orientierung, kein amtlicher oder wissenschaftlicher
            Vergleich. Einkommen und regionale Umstände werden nicht vollständig berücksichtigt.
            Kostenanteile können sich auch durch Änderungen anderer Kosten verschieben.
          </p>
          <h2 className="mt-6 text-xl font-bold text-slate-950">Kosten, Nachhaltigkeit und Risiko</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">{questions[3].answer}</p>
          <h2 className="mt-6 text-xl font-bold text-slate-950">Grundlage des Dashboards</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">{questions[4].answer}</p>
        </section>
        <FAQSection title="Häufige Fragen zum UVI" items={questions} />
        <section className="mt-10 rounded-3xl border border-blue-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-slate-950">Ihre persönliche Haushaltsanalyse</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">Entdecken Sie den UVI und weitere Einordnungen anhand Ihrer Angaben.</p>
          <Link href="/haushalts-dashboard" className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-white hover:bg-blue-900">Zum Haushalts-Dashboard</Link>
        </section>
      </div>
    </main>
  );
}
