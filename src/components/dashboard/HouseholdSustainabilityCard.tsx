import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import { getHouseholdSustainability, sustainabilityLabels } from "../../utils/householdSustainabilityEngine";
import type { UviInput } from "../../utils/uviEngine";

export function SustainabilityDetails({ result }: { result: ReturnType<typeof getHouseholdSustainability> }) {
  return <>
    <h3 className="mt-4 font-bold">Zukunftsfähigkeit</h3>
    <ul className="mt-2 space-y-1 text-sm leading-6">
      <li>Nachhaltigkeit: Score {result.score}/100 – vereinfachte Orientierung.</li>
      <li>Digitalisierung: Smart Meter konzeptionell vorbereitet, nicht verbunden.</li>
      <li>Datenqualität: {result.quality === "no-data" ? "Keine Smart-Meter-Messwerte" : result.quality === "partial" ? "Teilweise Messwerte" : "Vollständige Messwerte"}.</li>
    </ul>
    <h3 className="mt-4 font-bold">Top Chancen</h3>
    {result.opportunities.length ? <ul className="mt-2 list-inside list-disc text-sm leading-6">{result.opportunities.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mt-2 text-sm">In den drei direkten Kriterien liegt keine Kennzahl oberhalb der niedrigen internen Schwelle.</p>}
    <h3 className="mt-4 font-bold">Hinweise</h3>
    <ul className="mt-2 list-inside list-disc text-sm leading-6">{result.insights.map((item) => <li key={item}>{item}</li>)}</ul>
    <p className="mt-4 text-xs leading-5 text-slate-600">
      Kein CO₂-Wert und keine wissenschaftliche Nachhaltigkeitsbewertung: Sechs gleich gewichtete Kriterien
      umfassen Energiekosten pro m²/Jahr (bis 50 / 90 €), Wasserverbrauch pro Person/Jahr
      (bis 40 / 50 m³), Wohnfläche pro Person (bis 40 / 60 m²), UVI, Health und Risk.
      Die ersten drei erhalten 100 / 50 / 0 Punkte; Kosten hängen auch von Tarifen ab.
      UVI, Health und Risk überschneiden sich und enthalten Kosten sowie teils neutrale
      Annahmen bei fehlenden Daten. Der vorbereitete Smart Meter verändert den Score nicht.
    </p>
  </>;
}

export default function HouseholdSustainabilityCard({ input, annualWaterM3 }: { input: UviInput | null; annualWaterM3: number | null }) {
  const result = input && annualWaterM3 !== null ? getHouseholdSustainability(input, annualWaterM3, generateTimelineEntries(input)) : null;
  return <section aria-labelledby="sustainability-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Orientierung</p>
    <h2 id="sustainability-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Sustainability Score</h2>
    {!result ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für einen Sustainability Score.</p> : <>
      <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-5 text-green-950">
        <p className="text-2xl font-extrabold">Sustainability Score {result.score} / 100</p>
        <p className="mt-1 font-bold">Klasse {result.grade} · {sustainabilityLabels[result.grade]}</p>
      </div>
      <SustainabilityDetails result={result} />
    </>}
  </section>;
}
