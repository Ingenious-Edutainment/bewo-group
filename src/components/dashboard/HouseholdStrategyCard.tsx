import { getHouseholdStrategy } from "../../utils/householdStrategyEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

type Strategy = ReturnType<typeof getHouseholdStrategy>;

export function StrategyDetails({ strategy }: { strategy: Strategy }) {
  return <>
    <p className="mt-2 text-sm leading-6">{strategy.summary}</p>
    <h3 className="mt-4 font-bold">12-Monats-Ziel</h3>
    <p className="mt-2 text-sm leading-6">{strategy.goal}</p>
    <h3 className="mt-4 font-bold">Roadmap</h3>
    <ol className="mt-2 space-y-2 text-sm leading-6">{strategy.roadmap.map((step) =>
      <li key={step.timeframe}><strong>{step.timeframe} · {step.category}:</strong> {step.action}</li>)}</ol>
    <h3 className="mt-4 font-bold">Größte Chancen</h3>
    <ul className="mt-2 list-inside list-disc text-sm leading-6">{strategy.opportunities.map((item) => <li key={item}>{item}</li>)}</ul>
    <h3 className="mt-4 font-bold">Wichtigste Risiken und Unsicherheiten</h3>
    <ul className="mt-2 list-inside list-disc text-sm leading-6">{strategy.risks.map((item) => <li key={item}>{item}</li>)}</ul>
    <p className="mt-4 text-xs leading-5 text-slate-600">
      Grundlage: UVI {strategy.context.uvi}, Health {strategy.context.health}, Risk {strategy.context.risk},
      Sustainability {strategy.context.sustainability}; DNA-Profil {strategy.context.dnaProfile},
      Advisor {strategy.context.advisorScore}/100. Es entsteht kein neuer Score.
      Risk unter 50 führt zu „Risiken senken“; liegen alle vier Basiswerte bei mindestens 80 und
      Messdaten sind unvollständig, gilt „Digitale Vorbereitung“, ab mindestens 65 sonst „Ausgewogene Optimierung“.
      Andernfalls bestimmt der niedrigste Basiswert den Schwerpunkt; bei Gleichstand gilt die Reihenfolge
      Risk, Health, UVI, Sustainability. Die Roadmap folgt den ersten drei Advisor-Empfehlungen und ist
      eine unverbindliche Reihenfolge, kein verbindlicher Zeitplan. Chancen und Ziele sind nicht garantiert.
      Allgemeine Risiken sind mögliche Unsicherheiten, keine festgestellten Schäden. Fehlende Messwerte und
      der Demo-Verlauf sind keine realen Beobachtungen; die Bewertungen überschneiden sich und sind nicht wissenschaftlich.
      Es gibt keine Geräteanbindung oder Speicherung.
    </p>
  </>;
}

export default function HouseholdStrategyCard({ input, annualWaterM3 }: { input: UviInput | null; annualWaterM3: number | null }) {
  const strategy = input && annualWaterM3 !== null ? getHouseholdStrategy(input, annualWaterM3, generateTimelineEntries(input)) : null;
  return <section aria-labelledby="strategy-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Orientierung</p>
    <h2 id="strategy-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Personal Strategy</h2>
    {!strategy ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für eine persönliche Strategie.</p> : <>
      <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-5 text-green-950">
        <p className="font-bold">Strategieprofil: {strategy.profile}</p>
      </div>
      <StrategyDetails strategy={strategy} />
    </>}
  </section>;
}
