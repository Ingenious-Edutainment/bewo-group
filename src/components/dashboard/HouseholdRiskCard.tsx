import { getHouseholdRisk, riskLevelLabels, type RiskLevel } from "../../utils/householdRiskEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

const colors: Record<RiskLevel, { label: string; style: string }> = {
  "A+": { label: "Grün", style: "border-green-300 bg-green-50 text-green-950" },
  A: { label: "Grün", style: "border-green-300 bg-green-50 text-green-950" },
  B: { label: "Gelb", style: "border-yellow-300 bg-yellow-50 text-yellow-950" },
  C: { label: "Gelb", style: "border-yellow-300 bg-yellow-50 text-yellow-950" },
  D: { label: "Orange", style: "border-orange-300 bg-orange-50 text-orange-950" },
  E: { label: "Rot", style: "border-red-300 bg-red-50 text-red-950" },
};

export function RiskDetails({ risk }: { risk: ReturnType<typeof getHouseholdRisk> }) {
  return <>
    <h3 className="mt-4 font-bold">Größte Risiken und Unsicherheiten</h3>
    {risk.drivers.length ? <ol className="mt-2 space-y-2 text-sm leading-6">
      {risk.drivers.map((driver) => <li key={driver.id}><strong>{driver.label}: {driver.points}/100.</strong> {driver.hint}</li>)}
    </ol> : <p className="mt-2 text-sm">Keiner der bewerteten Faktoren liegt unter 100 Punkten.</p>}
    <h3 className="mt-4 font-bold">Risk Insights</h3>
    <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6">
      {risk.insights.map((insight) => <li key={insight}>{insight}</li>)}
    </ul>
    <p className="mt-4 text-xs leading-5 text-slate-600">
      Orientierung, keine wissenschaftliche oder einkommensbezogene Risikobewertung:
      100 bedeutet geringeres, 0 höheres Risiko. Der Score mittelt acht gleich gewichtete Werte:
      Kosten pro Person und m² (Health-Schwellen), Energie- und Wasseranteil (UVI-Schwellen),
      UVI, Health, Messdatenqualität und Verlauf. UVI und Health enthalten teilweise dieselben
      Kostenkriterien. Fehlende Messwerte und echte Verlaufseinträge zählen jeweils neutral mit
      50 Punkten; erzeugte Demo-Monate sind keine Historie. Teilweise / vollständige Messdaten
      zählen 75 / 100 Punkte, steigender / stabiler / fallender echter UVI 100 / 50 / 0.
      Treiber sind die bis zu fünf niedrigsten Faktoren; fehlende Daten kennzeichnen Unsicherheit.
    </p>
  </>;
}

export default function HouseholdRiskCard({ input }: { input: UviInput | null }) {
  const risk = input ? getHouseholdRisk(input, generateTimelineEntries(input)) : null;
  return <section aria-labelledby="risk-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Orientierung</p>
    <h2 id="risk-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Risk Score</h2>
    {!risk ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für einen Risk Score.</p> : <>
      <div className={`mt-5 rounded-2xl border p-5 ${colors[risk.level].style}`}>
        <p className="text-2xl font-extrabold">Risk Score {risk.score} / 100</p>
        <p className="mt-1 font-bold">Stufe {risk.level} · {riskLevelLabels[risk.level]} · {colors[risk.level].label}</p>
      </div>
      <RiskDetails risk={risk} />
    </>}
  </section>;
}
