import { getHouseholdBenchmark } from "../../utils/householdBenchmarkEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";
import type { BenchmarkResult } from "../../utils/householdBenchmarkEngine";

type Benchmark = BenchmarkResult;

export function BenchmarkDetails({ benchmark }: { benchmark: Benchmark }) {
  return <>
    <p className="mt-3 text-sm leading-6">{benchmark.classification}</p>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      <section className="min-w-0 rounded-xl bg-green-50 p-4">
        <h3 className="font-bold text-green-950">Größte Stärken</h3>
        <ul className="mt-2 space-y-3">{benchmark.strengths.map((factor) => <li key={factor.id} className="min-w-0 text-sm">
          <div className="flex flex-wrap justify-between gap-1"><span>{factor.label}</span><strong>{factor.score}/100</strong></div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-green-100" role="progressbar" aria-label={`${factor.label} interne Bewertung`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={factor.score}>
            <div className="h-full rounded-full bg-green-700" style={{ width: `${factor.score}%` }} />
          </div>
        </li>)}</ul>
      </section>
      <section className="min-w-0 rounded-xl bg-amber-50 p-4">
        <h3 className="font-bold text-amber-950">Größte Potenziale</h3>
        <ul className="mt-2 space-y-3">{benchmark.potentials.map((factor) => <li key={factor.id} className="min-w-0 text-sm">
          <div className="flex flex-wrap justify-between gap-1"><span>{factor.label}</span><strong>{factor.score}/100</strong></div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-amber-100" role="progressbar" aria-label={`${factor.label} internes Potenzial`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={factor.score}>
            <div className="h-full rounded-full bg-amber-600" style={{ width: `${factor.score}%` }} />
          </div>
        </li>)}</ul>
      </section>
    </div>
    <h3 className="mt-4 font-bold">Benchmark Insights</h3>
    <ul className="mt-2 list-inside list-disc text-sm leading-6">{benchmark.insights.map((insight) => <li key={insight}>{insight}</li>)}</ul>
    <p className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
      Die Benchmark-Einstufung basiert auf internen Referenzwerten und stellt keinen Vergleich mit einer realen Bevölkerungsgruppe dar.
      BEWO verwendet ausschließlich interne Referenzklassen und keine realen Bevölkerungsdaten oder Durchschnittswerte.
      Stärken und Potenziale sind die drei höchsten bzw. niedrigsten Werte der fünf ausgewählten BEWO-Bewertungen.
      Bewertet wird deren gleich gewichteter Mittelwert: Spitzenklasse ab 90, Überdurchschnittlich ab 75,
      Durchschnittlich ab 50, Verbesserungsfähig ab 10, darunter Deutlich verbesserungsfähig.
      Die Werte überschneiden sich und sind keine wissenschaftliche oder amtliche Vergleichsstatistik.
    </p>
  </>;
}

export default function HouseholdBenchmarkCard({ input, annualWaterM3 }: { input: UviInput | null; annualWaterM3: number | null }) {
  const benchmark = input && annualWaterM3 !== null ? getHouseholdBenchmark(input, annualWaterM3, generateTimelineEntries(input)) : null;
  return <section aria-labelledby="benchmark-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO interne Einordnung</p>
    <h2 id="benchmark-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Personal Benchmark</h2>
    {!benchmark ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für den Personal Benchmark.</p> : <>
      <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-blue-950">
        <p className="text-2xl font-extrabold">{benchmark.benchmarkClass}</p>
        <p className="mt-1 text-sm">Interner Referenzwert {benchmark.score}/100</p>
      </div>
      <BenchmarkDetails benchmark={benchmark} />
    </>}
  </section>;
}
