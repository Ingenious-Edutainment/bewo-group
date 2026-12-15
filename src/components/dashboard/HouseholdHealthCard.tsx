import { getHouseholdHealth, healthGradeLabels } from "../../utils/householdHealthEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

export default function HouseholdHealthCard({ input }: { input: UviInput | null }) {
  const health = input ? getHouseholdHealth(input, generateTimelineEntries(input)) : null;
  return (
    <section aria-labelledby="health-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Orientierung</p>
      <h2 id="health-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Household Health</h2>
      {!health ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für einen Health Score.</p> : (
        <>
          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-blue-950">
            <p className="text-2xl font-extrabold">Health Score {health.score} / 100</p>
            <p className="mt-1 font-bold">Klasse {health.grade} · {healthGradeLabels[health.grade]}</p>
            <div role="progressbar" aria-label="Household Health Score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={health.score} className="mt-3 h-3 overflow-hidden rounded-full bg-blue-200">
              <div className="h-full rounded-full bg-blue-700" style={{ width: `${health.score}%` }} />
            </div>
          </div>
          <ul className="mt-4 list-inside list-disc space-y-1 text-sm leading-6 text-slate-700">
            {health.insights.map((insight) => <li key={insight}>{insight}</li>)}
          </ul>
          <HealthMethod />
        </>
      )}
    </section>
  );
}

export function HealthMethod() {
  return <p className="mt-4 text-xs leading-5 text-slate-600">
    Vereinfachter Mittelwert aus sechs gleich gewichteten Kriterien: UVI; monatliche Gesamtkosten
    (bis 1.500 / 3.000 €); Kosten pro Person und Monat (bis 250 / 500 €); jährliche Gesamtkosten pro m²
    (bis 200 / 350 €); Trend; Smart-Meter-Datenqualität. Kostenkriterien erhalten 100 / 50 / 0 Punkte.
    Ohne echte Verlaufseinträge erhält der Trend 50 Punkte; bei steigendem / stabilem / fallendem UVI
    100 / 50 / 0. Ohne Messwerte erhält Datenqualität 50, bei teilweisen 75, bei vollständigen 100 Punkte.
    Die Timeline-Demo zählt nicht als echte Historie. Die Einstufung ist keine wissenschaftliche
    oder einkommensbezogene Bewertung der finanziellen Belastbarkeit.
  </p>;
}
