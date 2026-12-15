import Link from "next/link";
import { getScoreExplainability, type ScoreExplanation } from "../../utils/scoreExplainabilityEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

const categories = [
  { direction: "positiv", title: "Positive Faktoren" },
  { direction: "negativ", title: "Negative Faktoren" },
  { direction: "neutral", title: "Neutrale Faktoren" },
] as const;
const faq = ["uvi", "health", "risk", "sustainability", "dna"];
const format = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2, signDisplay: "exceptZero" });

export function ScoreExplainabilityDetails({ explanations }: { explanations: ScoreExplanation[] }) {
  return <>
    <p className="mt-4 text-sm leading-6 text-slate-600">
      Die Einflüsse stellen vereinfachte Interpretationen der Bewertungslogik dar. Vergleichsbasis sind
      50 Punkte je Faktor: Der angezeigte Beitrag ist (Faktorwert − 50) geteilt durch die Anzahl der Faktoren.
      Die Summe der ungerundeten Beiträge plus 50 ergibt den Score vor Rundung; angezeigte Beiträge sind auf
      höchstens zwei Dezimalstellen gerundet. Hoch/Mittel/Niedrig beschreibt
      die Abweichung vom Vergleichswert (ab 40 / ab 15 / darunter), nicht die Gewichtung: Alle direkten
      Faktoren innerhalb eines Scores sind gleich gewichtet. Die Scores überschneiden sich; Beiträge sind
      keine unabhängigen Ursachen oder Prognosen. Höher ist auch beim Risk Score günstiger.
      Bei Schwellenwerten gelten bis zur ersten Grenze 100, bis zur zweiten 50 und darüber 0 Punkte;
      angezeigte Eingabewerte sind gerundet, die Berechnung verwendet ungerundete Werte.
      Fehlende Messdaten und reale Historie werden neutral bewertet, nicht als negative Messung.
    </p>
    <div className="mt-5 grid gap-5">
      {explanations.map((item, index) => <section key={item.title} className="min-w-0 rounded-2xl border border-slate-200 p-4 sm:p-5">
        <h3 className="text-lg font-bold">{item.title} · {item.score}/100</h3>
        {item.profileReason && <p className="mt-2 text-sm leading-6"><strong>Haushaltstyp:</strong> {item.profileReason}</p>}
        <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
        {categories.map((category) => {
          const drivers = item.drivers.filter((driver) => driver.direction === category.direction);
          return <div key={category.direction} className="mt-4">
            <h4 className="text-sm font-bold">{category.title}</h4>
            {drivers.length ? <ul className="mt-2 space-y-2">{drivers.map((driver) => <li key={driver.id} className="rounded-xl bg-slate-50 p-3 text-sm leading-6">
              <p className="font-semibold">{driver.label} · {driver.points}/100</p>
              <p>Beitrag: {format.format(driver.contribution)} Punkte · Einfluss: {driver.influence}</p>
              {driver.detail && <p className="text-slate-600">{driver.detail}</p>}
            </li>)}</ul> : <p className="mt-1 text-sm text-slate-600">Keine Faktoren in dieser Gruppe.</p>}
          </div>;
        })}
        <Link href={`/knowledge-center#${faq[index]}`} className="mt-4 inline-block text-sm font-bold text-blue-700 underline underline-offset-4">Wie werden Scores erklärt? · {item.title}</Link>
      </section>)}
    </div>
  </>;
}

export default function ScoreExplainabilityCard({ input, annualWaterM3 }: { input: UviInput | null; annualWaterM3: number | null }) {
  const explanations = input && annualWaterM3 !== null ? getScoreExplainability(input, annualWaterM3, generateTimelineEntries(input)) : null;
  return <section aria-labelledby="explainability-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Transparenz</p>
    <h2 id="explainability-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Warum dieser Score?</h2>
    {!explanations ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für die Score-Erklärungen.</p> : <ScoreExplainabilityDetails explanations={explanations} />}
  </section>;
}
