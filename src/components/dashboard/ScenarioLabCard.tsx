"use client";

import { useMemo } from "react";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import {
  calculateScenarioResults,
  generateScenario,
  scenarioLabLimitation,
  type ScenarioLabContext,
  type ScenarioResults,
  type ScenarioType,
} from "../../utils/scenarioLabEngine";
import type { UviInput } from "../../utils/uviEngine";

const scenarioOptions: { type: ScenarioType; title: string }[] = [
  { type: "electricity", title: "Stromverbrauch verändern" },
  { type: "heating", title: "Heizverbrauch verändern" },
  { type: "water", title: "Wasserverbrauch verändern" },
  { type: "housing", title: "Wohnkosten verändern" },
  { type: "people", title: "Personenzahl verändern" },
  { type: "smart-meter-readiness", title: "Smart-Meter-Readiness erhöhen" },
];

const statusStyles = {
  Verbessert: "bg-green-100 text-green-900",
  Neutral: "bg-slate-100 text-slate-800",
  Verschlechtert: "bg-rose-100 text-rose-900",
} as const;

export function ScenarioResultsDetails({ results }: { results: ScenarioResults }) {
  return (
    <>
      <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-blue-950">
        <p className="text-sm font-bold uppercase tracking-wide">Aktives Szenario</p>
        <h4 className="mt-1 text-lg font-extrabold">{results.definition.title}</h4>
        <p className="mt-1 text-sm">Veränderung: {results.definition.percentChange > 0 ? "+" : ""}{results.definition.percentChange}%</p>
      </div>
      <h4 className="mt-5 text-lg font-bold text-slate-950">Auswirkungen</h4>
      <ul className="mt-3 grid min-w-0 gap-3 sm:grid-cols-2">
        {results.metrics.map((metric) => (
          <li key={metric.key} className="min-w-0 rounded-xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-950">{metric.label}</span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusStyles[metric.status]}`}>{metric.status}</span>
            </div>
            <p className="mt-2 text-sm text-slate-700">
              {metric.baseline} → {metric.scenario}
              <span className="ml-2 font-semibold">({metric.difference > 0 ? "+" : ""}{metric.difference})</span>
            </p>
            {metric.note && <p className="mt-1 text-xs leading-5 text-slate-600">{metric.note}</p>}
          </li>
        ))}
      </ul>
      <h4 className="mt-5 text-lg font-bold text-slate-950">Scenario Insights</h4>
      <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-slate-700">
        {results.insights.map((insight) => <li key={insight}>{insight}</li>)}
      </ul>
    </>
  );
}

export function ScenarioLabReportDetails({ results }: { results: ScenarioResults | null }) {
  return results
    ? <ScenarioResultsDetails results={results} />
    : <p className="mt-2 text-sm">Für das Scenario Lab sind keine gültigen Haushaltswerte verfügbar.</p>;
}

export default function ScenarioLabCard({
  input,
  annualWaterM3,
  context,
  scenarioType,
  setScenarioType,
  percentChange,
  setPercentChange,
}: {
  input: UviInput | null;
  annualWaterM3: number | null;
  context: ScenarioLabContext | null;
  scenarioType: ScenarioType;
  setScenarioType: (type: ScenarioType) => void;
  percentChange: number;
  setPercentChange: (value: number) => void;
}) {
  const entries = useMemo(() => input ? generateTimelineEntries(input) : null, [input]);
  const results = input && annualWaterM3 !== null && context && entries
    ? calculateScenarioResults(input, annualWaterM3, entries, context, generateScenario(scenarioType, percentChange))
    : null;
  const topImprovements = useMemo(() => {
    if (!input || annualWaterM3 === null || !context || !entries) return [];
    const candidates = [
      generateScenario("electricity", -20),
      generateScenario("heating", -20),
      generateScenario("water", -20),
      generateScenario("housing", -20),
      generateScenario("people", 20),
    ].map((scenario) => calculateScenarioResults(input, annualWaterM3, entries, context, scenario));
    return candidates
      .map((candidate) => ({
        candidate,
        effect: candidate.metrics
          .filter((metric) => metric.key !== "Opportunity")
          .reduce((sum, metric) => sum + metric.difference, 0),
      }))
      .sort((a, b) => b.effect - a.effect)
      .slice(0, 3);
  }, [input, annualWaterM3, context, entries]);

  return (
    <section aria-labelledby="scenario-lab-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Vereinfachte Was-wäre-wenn-Analyse</p>
      <h2 id="scenario-lab-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Scenario Lab</h2>
      {!results ? (
        <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für das Scenario Lab.</p>
      ) : (
        <>
          <div className="mt-5 grid min-w-0 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="scenario-lab-type" className="mb-2 block text-sm font-semibold text-slate-800">Szenario auswählen</label>
              <select id="scenario-lab-type" value={scenarioType} onChange={(event) => setScenarioType(event.target.value as ScenarioType)} className="min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950">
                {scenarioOptions.map((option) => <option key={option.type} value={option.type}>{option.title}</option>)}
              </select>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap justify-between gap-2">
                <label htmlFor="scenario-lab-change" className="text-sm font-semibold text-slate-800">Veränderung</label>
                <output htmlFor="scenario-lab-change" className="text-sm font-bold text-blue-900">{percentChange > 0 ? "+" : ""}{percentChange}%</output>
              </div>
              <input id="scenario-lab-change" type="range" min="-50" max="50" step="5" value={percentChange} onChange={(event) => setPercentChange(Number(event.target.value))} className="mt-3 min-h-8 w-full accent-blue-700" />
              <div className="flex justify-between text-xs text-slate-600"><span>-50%</span><span>+50%</span></div>
            </div>
          </div>
          <ScenarioResultsDetails results={results} />
          <h3 className="mt-6 text-lg font-bold text-slate-950">Top 3 Verbesserungen</h3>
          <p className="mt-1 text-xs leading-5 text-slate-600">Interne Rangfolge anhand der Bewertungsänderungen, kein zusätzlicher Haushaltsscore.</p>
          <ol className="mt-3 grid min-w-0 gap-3 sm:grid-cols-3">
            {topImprovements.map(({ candidate, effect }, index) => (
              <li key={candidate.definition.type} className="min-w-0 rounded-xl bg-green-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-green-800">Effekt {index + 1}</p>
                <p className="mt-1 break-words font-bold text-green-950">{candidate.definition.title} · {candidate.definition.percentChange}%</p>
                <ul className="mt-2 space-y-1 text-sm text-green-900">
                  {candidate.metrics.filter((metric) => metric.key !== "Opportunity" && metric.difference !== 0).map((metric) => (
                    <li key={metric.key}>{metric.key}: {metric.difference > 0 ? "+" : ""}{metric.difference}</li>
                  ))}
                  {effect === 0 && <li>Keine Score-Änderung in dieser Modellierung.</li>}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">{scenarioLabLimitation}</p>
        </>
      )}
    </section>
  );
}
