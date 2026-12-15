import {
  calculateProjectedUvi,
  calculateUviGrade,
  calculateUviInsights,
  calculateUviScore,
  createActionPlan,
  getStrongestNegativeFactor,
  getStrongestPositiveFactor,
  type UviInput,
} from "./uviEngine";
import {
  getScenarioSimulation,
  scenarioFactorLabels,
  type ScenarioControls,
} from "./uviScenarioEngine";
import { createDemoTimeline, generateTimelineSummary } from "./householdTimelineEngine";
import { createDigitalTwinOverview } from "./digitalTwinFoundation";
import { generateDataQualityReport, generateMeterStatus, getSupportedDevices, getSupportedSources } from "./smartMeterHub";
import { getHouseholdHealth } from "./householdHealthEngine";
import { getHouseholdRisk } from "./householdRiskEngine";
import { getHouseholdSustainability } from "./householdSustainabilityEngine";
import { calculateHouseholdDna } from "./householdDnaEngine";
import { getHouseholdAdvisor } from "./householdAdvisorEngine";
import { getHouseholdStrategy } from "./householdStrategyEngine";
import { getScoreExplainability } from "./scoreExplainabilityEngine";
import { getHouseholdBenchmark } from "./householdBenchmarkEngine";
import { calculateOpportunities } from "./householdOpportunityEngine";
import { calculateScenarioResults, type ScenarioDefinition, type ScenarioLabContext } from "./scenarioLabEngine";
import { buildWorkspaceOverview } from "./householdWorkspaceEngine";

const numberFormat = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });

export function generateUviSummary(input: UviInput) {
  const uvi = calculateUviScore(input);
  return {
    uvi,
    text: `Der Haushalt erreicht aktuell einen UVI von ${uvi.score} Punkten und liegt damit in Klasse ${uvi.grade}. ${calculateUviInsights(uvi.grade)}`,
  };
}

export function generateRiskSummary(input: UviInput) {
  const positive = getStrongestPositiveFactor(input);
  const negative = getStrongestNegativeFactor(input);
  const describe = (factor: NonNullable<typeof positive>) =>
    `${factor.label}: ${numberFormat.format(factor.value)} ${factor.unit} – ${factor.score} von 100 Punkten.`;
  return {
    positive,
    negative,
    strengths: positive ? describe(positive) : "Keines der Kriterien erreicht derzeit 100 Punkte.",
    risks: negative ? describe(negative) : "Alle fünf Kriterien erreichen 100 Punkte.",
  };
}

export function generateActionSummary(input: UviInput) {
  const actionPlan = createActionPlan(input);
  return { actionPlan, projection: calculateProjectedUvi(input, actionPlan) };
}

export function generateScenarioSummary(input: UviInput, controls: ScenarioControls) {
  const simulation = getScenarioSimulation(input, controls);
  const describe = (item: NonNullable<NonNullable<typeof simulation.extremes>["bestCase"]>) => ({
    ...item,
    label: scenarioFactorLabels[item.factor],
    grade: calculateUviGrade(item.score),
  });
  return {
    scenario: simulation.scenario,
    bestCase: simulation.extremes?.bestCase ? describe(simulation.extremes.bestCase) : null,
    worstCase: simulation.extremes?.worstCase ? describe(simulation.extremes.worstCase) : null,
    error: simulation.error,
  };
}

export function generateHouseholdReport(
  input: UviInput,
  controls: ScenarioControls,
  generatedAt: string,
  annualWaterM3: number | null = null,
  scenarioLab: { definition: ScenarioDefinition; context: ScenarioLabContext } | null = null,
) {
  const { uvi, text } = generateUviSummary(input);
  if (!Number.isFinite(Date.parse(generatedAt))) {
    throw new RangeError("Das Erstellungsdatum des Berichts ist ungültig.");
  }
  const factors = generateRiskSummary(input);
  const actions = generateActionSummary(input);
  const scenario = generateScenarioSummary(input, controls);
  const timelineModel = createDemoTimeline(input, generatedAt);
  const timeline = { model: timelineModel, summary: generateTimelineSummary(timelineModel.timelineEntries) };
  const health = getHouseholdHealth(input, timelineModel.timelineEntries);
  const risk = getHouseholdRisk(input, timelineModel.timelineEntries);
  const sustainability = annualWaterM3 === null ? null : getHouseholdSustainability(input, annualWaterM3, timelineModel.timelineEntries);
  const dna = sustainability ? calculateHouseholdDna({ uvi: uvi.score, health: health.score, risk: risk.score, sustainability: sustainability.score }) : null;
  const advisor = annualWaterM3 === null ? null : getHouseholdAdvisor(input, annualWaterM3, timelineModel.timelineEntries);
  const strategy = annualWaterM3 === null ? null : getHouseholdStrategy(input, annualWaterM3, timelineModel.timelineEntries);
  const explainability = annualWaterM3 === null ? null : getScoreExplainability(input, annualWaterM3, timelineModel.timelineEntries);
  const benchmark = annualWaterM3 === null ? null : getHouseholdBenchmark(input, annualWaterM3, timelineModel.timelineEntries);
  const opportunities = annualWaterM3 === null ? null : calculateOpportunities(input, annualWaterM3, timelineModel.timelineEntries);
  const scenarioLabResults = annualWaterM3 !== null && scenarioLab
    ? calculateScenarioResults(input, annualWaterM3, timelineModel.timelineEntries, scenarioLab.context, scenarioLab.definition)
    : null;
  const workspace = annualWaterM3 !== null && sustainability && dna && advisor && strategy && benchmark && opportunities
    ? buildWorkspaceOverview({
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
      scenarioLabAvailable: scenarioLabResults !== null,
    })
    : null;
  const digitalTwin = createDigitalTwinOverview(input);
  const smartMeterReadiness = {
    devices: getSupportedDevices(),
    sources: getSupportedSources(),
    status: generateMeterStatus(),
    quality: generateDataQualityReport(),
  };
  const conclusion = [
    calculateUviInsights(uvi.grade),
    factors.negative
      ? `Der schwächste bewertete Faktor ist ${factors.negative.label}.`
      : "Alle bewerteten Faktoren liegen im höchsten Punktebereich.",
    actions.actionPlan.length
      ? `Die Maßnahmen ergeben als Rechenbeispiel UVI ${actions.projection.score}, Klasse ${actions.projection.grade}.`
      : "In den geprüften Maßnahmen ist kein unmittelbarer Punktgewinn erkennbar.",
  ].join(" ");
  return {
    reportVersion: "1.0",
    reportGeneratedAt: generatedAt,
    reportData: { input: { ...input }, uvi, uviSummary: text, factors, actions, scenario, conclusion, timeline, digitalTwin, smartMeterReadiness, health, risk, sustainability, dna, advisor, strategy, explainability, benchmark, opportunities, scenarioLab: scenarioLabResults, workspace },
  };
}
