import { getHouseholdAdvisor } from "../../utils/householdAdvisorEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

type Advisor = ReturnType<typeof getHouseholdAdvisor>;
const priorityLabels = { hoch: "Höchste Priorität", mittel: "Mittlere Priorität", niedrig: "Niedrige Priorität" } as const;

export function AdvisorDetails({ advisor }: { advisor: Advisor }) {
  return <>
    <h3 className="mt-4 font-bold">Top Empfehlung</h3>
    <p className="mt-2 text-sm leading-6">{advisor.actions[0].action}</p>
    <h3 className="mt-4 font-bold">Empfohlene nächste Schritte</h3>
    <ol className="mt-2 space-y-3 text-sm leading-6">
      {advisor.actions.map((action) => <li key={action.category} className="rounded-xl border border-slate-200 p-3">
        <p className="font-bold">{priorityLabels[action.priority]} · {action.category}</p>
        <p>{action.action}</p>
        <p className="text-slate-600">{action.basis}</p>
        <p className="mt-1"><strong>Möglicher Nutzen:</strong> {action.benefit}</p>
      </li>)}
    </ol>
    <p className="mt-4 text-xs leading-5 text-slate-600">
      Der Advisor Score ist der gerundete Mittelwert aus UVI, Health, Risk, Sustainability und DNA.
      Die Werte überschneiden sich; DNA bündelt bereits die anderen vier. Die Einordnung ist keine unabhängige
      oder wissenschaftliche Bewertung. Für Energie und Wasser zählt der jeweils niedrigere vorhandene Indikator,
      für Kosten der niedrigste UVI-Kostenindikator und für Nachhaltigkeit der Sustainability Score:
      unter 50 Punkte bedeutet hohe, unter 80 mittlere, sonst niedrige Priorität. Fehlende oder teilweise
      Smart-Meter-Daten erhalten mittlere, vollständige Daten niedrige Priorität. Die Vorbereitung einer
      Geräteanbindung ist niedrig priorisiert. Bei gleicher Priorität gilt die angezeigte Kategorienreihenfolge
      Energie, Wasser, Kosten, Datenqualität, Smart-Meter-Readiness, Nachhaltigkeit; höchstens fünf werden angezeigt.
      Der Nutzen ist qualitative Orientierung, keine garantierte Einsparung oder Punktänderung.
      Eine Geräteanbindung oder Speicherung erfolgt nicht.
    </p>
  </>;
}

export default function HouseholdAdvisorCard({ input, annualWaterM3 }: { input: UviInput | null; annualWaterM3: number | null }) {
  const advisor = input && annualWaterM3 !== null ? getHouseholdAdvisor(input, annualWaterM3, generateTimelineEntries(input)) : null;
  return <section aria-labelledby="advisor-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Orientierung</p>
    <h2 id="advisor-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Household Advisor</h2>
    {!advisor ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für den Household Advisor.</p> : <>
      <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-5 text-green-950">
        <p className="text-2xl font-extrabold">Advisor Score {advisor.score} / 100</p>
      </div>
      <AdvisorDetails advisor={advisor} />
    </>}
  </section>;
}
