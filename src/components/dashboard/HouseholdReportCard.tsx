"use client";

import { useState } from "react";
import { generateHouseholdReport } from "../../utils/householdReportEngine";
import type { UviInput } from "../../utils/uviEngine";
import type { ScenarioControls } from "../../utils/uviScenarioEngine";
import { healthGradeLabels } from "../../utils/householdHealthEngine";
import { HealthMethod } from "./HouseholdHealthCard";
import { RiskDetails } from "./HouseholdRiskCard";
import { riskLevelLabels } from "../../utils/householdRiskEngine";
import { SustainabilityDetails } from "./HouseholdSustainabilityCard";
import { sustainabilityLabels } from "../../utils/householdSustainabilityEngine";
import { DnaDetails } from "./HouseholdDnaCard";
import { AdvisorDetails } from "./HouseholdAdvisorCard";
import { StrategyDetails } from "./HouseholdStrategyCard";
import { ScoreExplainabilityDetails } from "./ScoreExplainabilityCard";
import { BenchmarkDetails } from "./HouseholdBenchmarkCard";
import { OpportunityAssessmentDetails } from "./HouseholdOpportunityCard";
import { ScenarioLabReportDetails } from "./ScenarioLabCard";
import { generateScenario, type ScenarioLabContext, type ScenarioType } from "../../utils/scenarioLabEngine";
import { HouseholdWorkspaceReportDetails } from "./HouseholdWorkspaceCard";
import PlatformStructure from "./PlatformStructure";

const currency = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
const dateFormat = new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short" });

export default function HouseholdReportCard({
  input,
  controls,
  annualWaterM3,
  scenarioLabType,
  scenarioLabPercent,
  scenarioLabContext,
}: {
  input: UviInput | null;
  controls: ScenarioControls;
  annualWaterM3: number | null;
  scenarioLabType: ScenarioType;
  scenarioLabPercent: number;
  scenarioLabContext: ScenarioLabContext | null;
}) {
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const scenarioLab = scenarioLabContext
    ? { definition: generateScenario(scenarioLabType, scenarioLabPercent), context: scenarioLabContext }
    : null;
  const report = input && generatedAt
    ? generateHouseholdReport(input, controls, generatedAt, annualWaterM3, scenarioLab)
    : null;
  const data = report?.reportData;
  const rows = input ? [
    { label: "Wohnkosten", annual: input.annualHousing },
    { label: "Energiekosten", annual: input.annualEnergy },
    { label: "Wasserkosten", annual: input.annualWater },
    { label: "Zusatzkosten", annual: Math.max(0, input.annualTotal - input.annualHousing - input.annualEnergy - input.annualWater) },
    { label: "Gesamtkosten", annual: input.annualTotal },
  ] : [];

  return (
    <section aria-labelledby="report-card-title" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 print:border-0 print:p-0 print:shadow-none">
      <div className="print:hidden">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Bericht</p>
        <h2 id="report-card-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Haushaltsbericht</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Erstellen Sie eine Übersicht Ihrer aktuellen Haushaltsdaten und Szenarien.</p>
        <button type="button" disabled={!input} onClick={() => setGeneratedAt(new Date().toISOString())} className="mt-5 min-h-12 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
          Bericht erstellen
        </button>
        {!input && <p className="mt-3 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben, um einen Bericht zu erstellen.</p>}
      </div>
      {report && data && (
        <article id="household-report" aria-label="Erstellter Haushaltsbericht" className="mt-7 space-y-6 text-slate-900 print:mt-0">
          <style>{`
            @media print {
              body:has(#household-report) > :not(:has(#household-report)) { display: none !important; }
              body:has(#household-report) main > :not(:has(#household-report)) { display: none !important; }
              #household-dashboard-content > :not(:has(#household-report)) { display: none !important; }
              #household-dashboard-content { padding: 0 !important; }
              #household-report section { break-inside: avoid; }
            }
          `}</style>
          <header className="border-b border-slate-200 pb-5">
            <p className="text-sm font-bold uppercase tracking-wide text-green-700">BEWO Group · Bewusstes Wohnen mit Bedacht</p>
            <h2 className="mt-2 text-2xl font-extrabold">Persönlicher Haushaltsbericht</h2>
            <p className="mt-2 text-sm text-slate-600">Erstellt: {dateFormat.format(new Date(report.reportGeneratedAt))} · Version {report.reportVersion}</p>
            <p className="mt-1 text-xs text-slate-500">Datenstand: aktuelle Eingaben und Simulation; der Bericht wird bei Änderungen automatisch aktualisiert.</p>
            <button type="button" onClick={() => window.print()} className="mt-4 min-h-12 rounded-xl border border-blue-700 px-5 py-3 text-sm font-bold text-blue-800 print:hidden">Druckansicht</button>
          </header>

          <section aria-labelledby="report-overview">
            <h3 id="report-overview" className="text-lg font-bold">1. Haushaltsübersicht</h3>
            <p className="mt-2 text-sm">Wohnfläche: {number.format(data.input.area)} m² · Personen: {data.input.people}</p>
            <div className="mt-3 space-y-2">
              {rows.map((row) => (
                <div key={row.label} className="rounded-xl bg-slate-50 p-3 text-sm">
                  <p className="font-bold">{row.label}</p>
                  <p className="mt-1 break-words">{currency.format(row.annual / 12)} monatlich · {currency.format(row.annual)} jährlich</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="report-uvi">
            <h3 id="report-uvi" className="text-lg font-bold">2. BEWO UVI</h3>
            <p className="mt-2 text-sm leading-6">{data.uviSummary}</p>
          </section>

          <section aria-labelledby="report-strengths">
            <h3 id="report-strengths" className="text-lg font-bold">3. Stärken</h3>
            <p className="mt-2 text-sm leading-6">{data.factors.strengths}</p>
          </section>

          <section aria-labelledby="report-risks">
            <h3 id="report-risks" className="text-lg font-bold">4. Risiken</h3>
            <p className="mt-2 text-sm leading-6">{data.factors.risks}</p>
          </section>

          <section aria-labelledby="report-actions">
            <h3 id="report-actions" className="text-lg font-bold">5. Action Plan</h3>
            {data.actions.actionPlan.length ? (
              <ol className="mt-2 list-inside list-decimal space-y-2 text-sm leading-6">
                {data.actions.actionPlan.map((action) => (
                  <li key={action.category}><strong>{action.title}</strong>: {action.percent} % weniger, +{action.points} Punkte nach diesem Schritt; UVI {action.resultingScore}.</li>
                ))}
              </ol>
            ) : <p className="mt-2 text-sm">Keines der geprüften Einzelszenarien erhöht den UVI unmittelbar.</p>}
            <p className="mt-2 text-sm">Gemeinsame Prognose: UVI {data.uvi.score}, Klasse {data.uvi.grade} → UVI {data.actions.projection.score}, Klasse {data.actions.projection.grade}.</p>
          </section>

          <section aria-labelledby="report-simulation">
            <h3 id="report-simulation" className="text-lg font-bold">6. Simulation</h3>
            {data.scenario.error ? <p className="mt-2 text-sm">{data.scenario.error}</p> : (
              <div className="mt-2 space-y-2 text-sm leading-6">
                {data.scenario.scenario && <p>Alle Änderungen gemeinsam: UVI {data.uvi.score}, Klasse {data.uvi.grade} → UVI {data.scenario.scenario.uvi.score}, Klasse {data.scenario.scenario.uvi.grade}.</p>}
                <p><strong>Bestes Szenario:</strong> {data.scenario.bestCase ? `${data.scenario.bestCase.label}: UVI ${data.uvi.score}, Klasse ${data.uvi.grade} → UVI ${data.scenario.bestCase.score}, Klasse ${data.scenario.bestCase.grade} (+${data.scenario.bestCase.impact} Punkte).` : "Keine gewählte Einzeländerung verbessert den UVI."}</p>
                <p><strong>Risikoszenario:</strong> {data.scenario.worstCase ? `${data.scenario.worstCase.label}: UVI ${data.uvi.score}, Klasse ${data.uvi.grade} → UVI ${data.scenario.worstCase.score}, Klasse ${data.scenario.worstCase.grade} (${data.scenario.worstCase.impact} Punkte).` : "Keine gewählte Einzeländerung verschlechtert den UVI."}</p>
                <p className="text-xs text-slate-600">Bestes und Risikoszenario vergleichen gewählte Änderungen einzeln mit dem Ausgangshaushalt.</p>
              </div>
            )}
          </section>

          <section aria-labelledby="report-conclusion">
            <h3 id="report-conclusion" className="text-lg font-bold">7. BEWO Fazit</h3>
            <p className="mt-2 text-sm leading-6">{data.conclusion}</p>
          </section>
          <section aria-labelledby="report-timeline">
            <h3 id="report-timeline" className="text-lg font-bold">8. Timeline &amp; Entwicklung</h3>
            <p className="mt-2 text-sm leading-6">Fiktive Demo-Monate, keine tatsächliche Historie: Dezember entspricht den aktuellen Eingaben, die übrigen Monate sind daraus abgeleitete Rechenbeispiele.</p>
            <p className="mt-2 text-sm">November: UVI {data.timeline.summary.previousUvi} → Dezember: UVI {data.timeline.summary.currentUvi} ({data.timeline.summary.change > 0 ? "+" : ""}{data.timeline.summary.change} Punkte) · {data.timeline.summary.direction}. {data.timeline.summary.message}</p>
            <ul className="mt-2 list-inside list-disc text-sm leading-6">
              {data.timeline.summary.insights.map((insight) => <li key={insight}>{insight}</li>)}
            </ul>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {data.timeline.model.timelineEntries.map((entry) => (
                <p key={entry.month} className="break-words rounded-xl bg-slate-50 p-2 text-sm">
                  <strong>{entry.month}: UVI {entry.uvi}</strong> · Wohnen {currency.format(entry.housing)} · Energie {currency.format(entry.energy)} · Wasser {currency.format(entry.water)} · Gesamt {currency.format(entry.total)}
                </p>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-600">Alle Beträge sind monatliche Demo-Werte; Gesamt enthält gegebenenfalls Zusatzkosten.</p>
          </section>
          <section aria-labelledby="report-digital-twin">
            <h3 id="report-digital-twin" className="text-lg font-bold">9. Digitaler Haushalt</h3>
            <p className="mt-2 text-sm leading-6">
              Anzahl Geräte: {data.digitalTwin.devices.length} Demo-Einträge, {data.digitalTwin.devices.filter((device) => device.status === "connected").length} verbunden.
              Anzahl Datenquellen: {data.digitalTwin.dataSources.length} Arten (manuelle Eingaben und erzeugte Demo-Werte).
            </p>
            <p className="mt-2 text-sm leading-6">Account-Status: kein Konto. Smart-Meter-Status: vorbereitet, nicht verbunden.</p>
            <p className="mt-2 text-xs leading-5 text-slate-600">Die Geräte sind Beispiele, keine erkannten Geräte. Es bestehen keine Geräteanbindung und keine Speicherung.</p>
          </section>
          <section aria-labelledby="report-smart-meter">
            <h3 id="report-smart-meter" className="text-lg font-bold">10. Smart Meter Readiness</h3>
            <p className="mt-2 text-sm leading-6">Aktuelle Bereitschaft: konzeptionell vorbereitet, keine Geräteanbindung und kein Import. Datenqualität: Keine Daten.</p>
            <p className="mt-2 break-words text-sm leading-6"><strong>Vorgesehene Geräte:</strong> {data.smartMeterReadiness.devices.map((device) => device.label).join(" · ")}.</p>
            <p className="mt-2 break-words text-sm leading-6"><strong>Vorgesehene Datenquellen:</strong> {data.smartMeterReadiness.sources.join(" · ")}.</p>
            <p className="mt-2 text-xs leading-5 text-slate-600">Die Liste beschreibt geplante Möglichkeiten, keine verfügbaren Integrationen oder Messwerte.</p>
          </section>
          <section aria-labelledby="report-health">
            <h3 id="report-health" className="text-lg font-bold">11. Household Health</h3>
            <p className="mt-2 text-sm leading-6">Health Score {data.health.score} / 100 · Klasse {data.health.grade} · {healthGradeLabels[data.health.grade]}</p>
            <ul className="mt-2 list-inside list-disc text-sm leading-6">{data.health.insights.map((insight) => <li key={insight}>{insight}</li>)}</ul>
            <HealthMethod />
          </section>
          <section aria-labelledby="report-risk">
            <h3 id="report-risk" className="text-lg font-bold">12. Risk Intelligence</h3>
            <p className="mt-2 text-sm leading-6">Risk Score {data.risk.score} / 100 · Stufe {data.risk.level} · {riskLevelLabels[data.risk.level]}</p>
            <RiskDetails risk={data.risk} />
          </section>
          <section aria-labelledby="report-sustainability">
            <h3 id="report-sustainability" className="text-lg font-bold">13. Sustainability Assessment</h3>
            {data.sustainability ? <>
              <p className="mt-2 text-sm leading-6">Sustainability Score {data.sustainability.score} / 100 · Klasse {data.sustainability.grade} · {sustainabilityLabels[data.sustainability.grade]}</p>
              <SustainabilityDetails result={data.sustainability} />
            </> : <p className="mt-2 text-sm">Ohne gültigen Wasserverbrauch ist keine Auswertung möglich.</p>}
          </section>
          <section aria-labelledby="report-dna">
            <h3 id="report-dna" className="text-lg font-bold">14. Household DNA</h3>
            {data.dna ? <>
              <p className="mt-2 text-sm leading-6">DNA Score {data.dna.score} / 100 · Haushaltstyp: {data.dna.profile}</p>
              <DnaDetails dna={data.dna} />
            </> : <p className="mt-2 text-sm">Ohne gültigen Wasserverbrauch ist keine Auswertung möglich.</p>}
          </section>
          <section aria-labelledby="report-advisor">
            <h3 id="report-advisor" className="text-lg font-bold">15. Household Advisor</h3>
            {data.advisor ? <>
              <p className="mt-2 text-sm leading-6">Advisor Score {data.advisor.score} / 100</p>
              <AdvisorDetails advisor={data.advisor} />
            </> : <p className="mt-2 text-sm">Ohne gültigen Wasserverbrauch ist keine Auswertung möglich.</p>}
          </section>
          <section aria-labelledby="report-strategy">
            <h3 id="report-strategy" className="text-lg font-bold">16. Personal Household Strategy</h3>
            {data.strategy ? <>
              <p className="mt-2 text-sm font-bold">Strategieprofil: {data.strategy.profile}</p>
              <StrategyDetails strategy={data.strategy} />
            </> : <p className="mt-2 text-sm">Ohne gültigen Wasserverbrauch ist keine Auswertung möglich.</p>}
          </section>
          <section aria-labelledby="report-explainability">
            <h3 id="report-explainability" className="text-lg font-bold">17. Score Explainability</h3>
            {data.explainability ? <ScoreExplainabilityDetails explanations={data.explainability} /> :
              <p className="mt-2 text-sm">Ohne gültigen Wasserverbrauch ist keine Auswertung möglich.</p>}
          </section>
          <section aria-labelledby="report-benchmark">
            <h3 id="report-benchmark" className="text-lg font-bold">18. Personal Benchmark</h3>
            {data.benchmark ? <>
              <p className="mt-2 text-sm font-bold">Benchmark-Klasse: {data.benchmark.benchmarkClass} · Interner Referenzwert {data.benchmark.score}/100</p>
              <BenchmarkDetails benchmark={data.benchmark} />
            </> : <p className="mt-2 text-sm">Ohne gültigen Wasserverbrauch ist keine Auswertung möglich.</p>}
          </section>
          <section aria-labelledby="report-opportunities">
            <h3 id="report-opportunities" className="text-lg font-bold">19. Opportunity Assessment</h3>
            {data.opportunities
              ? <OpportunityAssessmentDetails assessment={data.opportunities} />
              : <p className="mt-2 text-sm">Ohne gültigen Wasserverbrauch ist keine Chancen-Einordnung möglich.</p>}
          </section>
          <section aria-labelledby="report-scenario-lab">
            <h3 id="report-scenario-lab" className="text-lg font-bold">20. Scenario Lab</h3>
            <ScenarioLabReportDetails results={data.scenarioLab} />
          </section>
          <section aria-labelledby="report-household-workspace">
            <h3 id="report-household-workspace" className="text-lg font-bold">21. Household Workspace</h3>
            <HouseholdWorkspaceReportDetails overview={data.workspace} />
          </section>
          <section aria-labelledby="report-platform-structure">
            <h3 id="report-platform-structure" className="text-lg font-bold">22. Plattformstruktur</h3>
            <PlatformStructure />
          </section>
          <p className="border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600">
            Die Bewertung nutzt vereinfachte interne Schwellen und ist kein regionaler oder wissenschaftlicher Vergleich. Szenarien und Einsparungen sind hypothetisch, nicht garantiert; Wasserfixkosten lassen sich möglicherweise nicht senken. Der Bericht wird nicht gespeichert.
          </p>
        </article>
      )}
    </section>
  );
}
