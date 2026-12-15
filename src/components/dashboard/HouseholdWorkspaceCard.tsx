import { calculateUviScore, type UviInput } from "../../utils/uviEngine";
import { getHouseholdHealth } from "../../utils/householdHealthEngine";
import { getHouseholdRisk } from "../../utils/householdRiskEngine";
import { getHouseholdSustainability } from "../../utils/householdSustainabilityEngine";
import { getHouseholdBenchmark } from "../../utils/householdBenchmarkEngine";
import { getHouseholdAdvisor } from "../../utils/householdAdvisorEngine";
import { getHouseholdStrategy } from "../../utils/householdStrategyEngine";
import {
  calculateOpportunities,
  type OpportunityAssessment,
} from "../../utils/householdOpportunityEngine";
import {
  buildWorkspaceOverview,
  type WorkspaceOverview,
} from "../../utils/householdWorkspaceEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";

function WorkspaceDetails({ overview }: { overview: WorkspaceOverview }) {
  const statusLabels = [
    ["Haushalt analysiert", overview.status.householdAnalyzed],
    ["Bericht verfügbar", overview.status.reportAvailable],
    ["Benchmark verfügbar", overview.status.benchmarkAvailable],
    ["Opportunities verfügbar", overview.status.opportunitiesAvailable],
    ["Scenario Lab verfügbar", overview.status.scenarioLabAvailable],
  ] as const;
  const readinessLabels = [
    ["Dashboard Ready", overview.readiness.dashboard === "ready"],
    ["Report Ready", overview.readiness.report === "ready"],
    ["Benchmark Ready", overview.readiness.benchmark === "ready"],
    [
      "Future Smart-Meter Ready",
      overview.readiness.smartMeter === "prepared",
    ],
  ] as const;
  const snapshot = [
    ["UVI", overview.snapshot.uvi],
    ["Health", overview.snapshot.health],
    ["Risk", overview.snapshot.risk],
    ["Sustainability", overview.snapshot.sustainability],
    ["Benchmark", overview.snapshot.benchmark],
  ] as const;

  return (
    <>
      <div className="mt-5 grid min-w-0 gap-5 md:grid-cols-2">
        <section className="min-w-0 rounded-2xl bg-slate-50 p-4">
          <h3 className="font-bold text-slate-950">Workspace Status</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {statusLabels.map(([label, available]) => (
              <li key={label} className="flex flex-wrap justify-between gap-2">
                <span>{label}</span>
                <span className={available ? "font-semibold text-green-800" : "text-slate-600"}>
                  {available ? "Verfügbar" : "Nicht verfügbar"}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            Profil: {overview.profileComplete ? "Eingaben vollständig" : "Weitere Angaben empfohlen"}
          </p>
        </section>
        <section className="min-w-0 rounded-2xl bg-blue-50 p-4">
          <h3 className="font-bold text-blue-950">Readiness Status</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {readinessLabels.map(([label, ready]) => (
              <li key={label} className="flex flex-wrap justify-between gap-2">
                <span>{label}</span>
                <span className="font-semibold text-blue-900">
                  {label === "Future Smart-Meter Ready"
                    ? ready ? "Architektur vorbereitet" : "Noch keine Daten verfügbar"
                    : ready ? "Bereit" : "Noch nicht bereit"}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-blue-900">
            Smart Meter sind nicht verbunden; es liegen keine Messdaten vor.
          </p>
        </section>
      </div>

      <section className="mt-5 min-w-0">
        <h3 className="text-lg font-bold text-slate-950">Haushalts-Snapshot</h3>
        <p className="mt-1 text-sm text-slate-600">
          Vorhandene Bewertungen in einer kompakten Übersicht; keine zusätzlichen Scores.
        </p>
        <dl className="mt-3 grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {snapshot.map(([label, score]) => (
            <div key={label} className="min-w-0 rounded-xl border border-slate-200 p-3">
              <dt className="break-words text-xs font-semibold text-slate-600">{label}</dt>
              <dd className="mt-1 break-words text-lg font-extrabold text-slate-950">{score}/100</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-slate-600">Benchmark: {overview.snapshot.benchmarkClass} · interne BEWO Referenzklasse.</p>
      </section>

      <div className="mt-5 grid min-w-0 gap-5 md:grid-cols-2">
        <section className="min-w-0">
          <h3 className="font-bold text-slate-950">Top 5 Erkenntnisse</h3>
          <ul className="mt-2 space-y-2 text-sm leading-5 text-slate-700">
            {overview.highlights.map((highlight) => <li key={highlight} className="break-words rounded-lg bg-green-50 p-3">{highlight}</li>)}
          </ul>
        </section>
        <section className="min-w-0">
          <h3 className="font-bold text-slate-950">Top 3 Prioritäten</h3>
          <ol className="mt-2 space-y-2 text-sm leading-5 text-slate-700">
            {overview.priorities.map((priority, index) => (
              <li key={`${priority.source}-${priority.title}`} className="break-words rounded-lg border border-slate-200 p-3">
                <span className="font-bold">{index + 1}. {priority.title}</span>
                <span className="ml-2 rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-900">{priority.source}</span>
                <p className="mt-2">{priority.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="mt-5">
        <h3 className="font-bold text-slate-950">Workspace-Module</h3>
        <ul className="mt-2 flex flex-wrap gap-2">
          {overview.modules.map((module) => (
            <li key={module.name} className={`rounded-full px-3 py-1 text-sm font-semibold ${module.available ? "bg-green-100 text-green-900" : "bg-slate-100 text-slate-700"}`}>
              {module.available ? "✓" : "–"} {module.name}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        Der Household Workspace fasst bestehende Bewertungen zusammen. Es werden keine zusätzlichen Scores berechnet.
      </p>
    </>
  );
}

export function HouseholdWorkspaceReportDetails({
  overview,
}: {
  overview: WorkspaceOverview | null;
}) {
  return overview
    ? <WorkspaceDetails overview={overview} />
    : <p className="mt-2 text-sm">Der Workspace ist ohne vollständige Haushaltsangaben nicht verfügbar.</p>;
}

export default function HouseholdWorkspaceCard({
  input,
  annualWaterM3,
}: {
  input: UviInput;
  annualWaterM3: number;
}) {
  const entries = generateTimelineEntries(input);
  const uvi = calculateUviScore(input);
  const health = getHouseholdHealth(input, entries);
  const risk = getHouseholdRisk(input, entries);
  const sustainability = getHouseholdSustainability(input, annualWaterM3, entries);
  const benchmark = getHouseholdBenchmark(input, annualWaterM3, entries);
  const opportunities: OpportunityAssessment = calculateOpportunities(input, annualWaterM3, entries);
  const advisor = getHouseholdAdvisor(input, annualWaterM3, entries);
  const strategy = getHouseholdStrategy(input, annualWaterM3, entries);
  const overview = buildWorkspaceOverview({
    snapshot: {
      uvi: uvi.score,
      health: health.score,
      risk: risk.score,
      sustainability: sustainability.score,
      benchmark: benchmark.score,
      benchmarkClass: benchmark.benchmarkClass,
    },
    opportunities,
    advisorActions: advisor.actions,
    strategyRoadmap: strategy.roadmap,
    profileComplete: true,
    scenarioLabAvailable: true,
  });

  return (
    <section aria-labelledby="workspace-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Zentrale Haushaltsübersicht</p>
      <h2 id="workspace-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Household Workspace</h2>
      <WorkspaceDetails overview={overview} />
    </section>
  );
}
