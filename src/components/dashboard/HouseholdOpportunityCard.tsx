import { calculateOpportunities, opportunityTransparencyNotice, type OpportunityAssessment } from "../../utils/householdOpportunityEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

export function OpportunityAssessmentDetails({ assessment }: { assessment: OpportunityAssessment }) {
  return <>
    <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-5 text-green-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide">Größte Chance</p>
          <h3 className="mt-1 text-xl font-extrabold">{assessment.topOpportunity.title}</h3>
        </div>
        <span className="rounded-full bg-green-800 px-3 py-1 text-sm font-bold text-white">{assessment.topOpportunity.level}</span>
      </div>
      <p className="mt-2 text-sm">Priorität {assessment.topOpportunity.priority} · {assessment.topOpportunity.category}</p>
    </div>

    <h3 className="mt-6 text-lg font-bold text-slate-950">Top Chancen</h3>
    <ol className="mt-3 space-y-3">
      {assessment.opportunities.map((opportunity) => (
        <li key={opportunity.id} className="min-w-0 rounded-2xl border border-slate-200 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-bold text-slate-950">{opportunity.priority}. {opportunity.title}</h4>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-900">{opportunity.level}</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-700">{opportunity.action}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">{opportunity.benefit}</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={`${opportunity.category} interne Priorität`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={opportunity.score}>
            <div className="h-full rounded-full bg-blue-700" style={{ width: `${opportunity.score}%` }} />
          </div>
        </li>
      ))}
    </ol>

    <h3 className="mt-6 text-lg font-bold text-slate-950">Opportunity Insights</h3>
    <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-slate-700">
      {assessment.insights.map((insight) => <li key={insight}>{insight}</li>)}
    </ul>

    <h3 className="mt-6 text-lg font-bold text-slate-950">Chancen-Roadmap</h3>
    <div className="mt-3 grid min-w-0 gap-3 sm:grid-cols-3">
      {(["Kurzfristig", "Mittelfristig", "Langfristig"] as const).map((timeframe) => (
        <section key={timeframe} className="min-w-0 rounded-xl bg-slate-50 p-4">
          <h4 className="font-bold text-slate-950">{timeframe}</h4>
          <ul className="mt-2 space-y-2 text-sm leading-5 text-slate-700">
            {assessment.roadmap[timeframe].map((item) => <li key={item.id}>{item.category}: {item.action}</li>)}
          </ul>
        </section>
      ))}
    </div>
    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">{opportunityTransparencyNotice}</p>
    <p className="mt-2 text-xs leading-5 text-slate-500">Der Opportunity Score ist ausschließlich eine interne Rangfolge von Ansatzpunkten und kein zusätzlicher Haushaltsscore.</p>
  </>;
}

export default function HouseholdOpportunityCard({ input, annualWaterM3 }: { input: UviInput | null; annualWaterM3: number | null }) {
  const assessment = input && annualWaterM3 !== null
    ? calculateOpportunities(input, annualWaterM3, generateTimelineEntries(input))
    : null;
  return (
    <section aria-labelledby="opportunity-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Potenziale und Ansatzpunkte</p>
      <h2 id="opportunity-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Opportunity Engine</h2>
      {assessment
        ? <OpportunityAssessmentDetails assessment={assessment} />
        : <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für eine Chancen-Einordnung.</p>}
    </section>
  );
}
