import type { TimelineEntry } from "../types/householdAccount";
import { getHouseholdAdvisor } from "./householdAdvisorEngine";
import { getHouseholdBenchmark } from "./householdBenchmarkEngine";
import type { ScoreExplanation } from "./scoreExplainabilityEngine";
import { getScoreExplainability } from "./scoreExplainabilityEngine";
import { getHouseholdStrategy } from "./householdStrategyEngine";
import { getHouseholdRisk } from "./householdRiskEngine";
import { getHouseholdSustainability } from "./householdSustainabilityEngine";
import { getUviFactors, type UviInput } from "./uviEngine";

export type OpportunityCategory =
  | "Energie"
  | "Wasser"
  | "Wohnkosten"
  | "Datenqualität"
  | "Digitalisierung"
  | "Smart-Meter-Readiness"
  | "Nachhaltigkeit"
  | "Risikoreduzierung";

export type OpportunityLevel = "Sehr hoch" | "Hoch" | "Mittel" | "Niedrig";
export type OpportunityTimeframe = "Kurzfristig" | "Mittelfristig" | "Langfristig";

export type HouseholdOpportunity = {
  id: string;
  category: OpportunityCategory;
  priority: number;
  score: number;
  level: OpportunityLevel;
  title: string;
  action: string;
  benefit: string;
  timeframe: OpportunityTimeframe;
};

export type OpportunityRoadmap = Record<OpportunityTimeframe, HouseholdOpportunity[]>;
export type OpportunityAssessment = {
  topOpportunity: HouseholdOpportunity;
  opportunities: HouseholdOpportunity[];
  rankedOpportunities: HouseholdOpportunity[];
  insights: string[];
  roadmap: OpportunityRoadmap;
};

export const opportunityTransparencyNotice =
  "Chancen stellen mögliche Entwicklungspotenziale dar. Sie sind keine garantierten Verbesserungen oder Einsparungen.";

const categories: OpportunityCategory[] = [
  "Energie", "Wasser", "Wohnkosten", "Datenqualität", "Digitalisierung",
  "Smart-Meter-Readiness", "Nachhaltigkeit", "Risikoreduzierung",
];

const timeframeByCategory: Record<OpportunityCategory, OpportunityTimeframe> = {
  Energie: "Kurzfristig",
  Wasser: "Kurzfristig",
  Wohnkosten: "Kurzfristig",
  Datenqualität: "Kurzfristig",
  Nachhaltigkeit: "Mittelfristig",
  Risikoreduzierung: "Mittelfristig",
  Digitalisierung: "Langfristig",
  "Smart-Meter-Readiness": "Langfristig",
};

function average(values: number[]): number {
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function opportunityLevel(score: number): OpportunityLevel {
  return score >= 75 ? "Sehr hoch" : score >= 55 ? "Hoch" : score >= 35 ? "Mittel" : "Niedrig";
}

function getDriverScore(explanations: ScoreExplanation[], title: string, id: string): number {
  const explanation = explanations.find((item) => item.title === title);
  const driver = explanation?.drivers.find((item) => item.id === id);
  if (!driver) throw new Error(`Opportunity-Bewertungsfaktor ${title}/${id} fehlt.`);
  return driver.points;
}

function getAdvisorSignal(
  actions: ReturnType<typeof getHouseholdAdvisor>["actions"],
  category: string,
): number {
  const action = actions.find((item) => item.category === category);
  if (!action) return 50;
  return action.priority === "hoch" ? 100 : action.priority === "mittel" ? 65 : 30;
}

function createOpportunity(
  category: OpportunityCategory,
  score: number,
  action: string,
  benefit: string,
): HouseholdOpportunity {
  const titles: Record<OpportunityCategory, string> = {
    Energie: "Energieeffizienz prüfen",
    Wasser: "Wasserverbrauch prüfen",
    Wohnkosten: "Wohnkostenstruktur prüfen",
    Datenqualität: "Datenbasis vervollständigen",
    Digitalisierung: "Digitalisierung vorbereiten",
    "Smart-Meter-Readiness": "Smart-Meter-Readiness prüfen",
    Nachhaltigkeit: "Ressourcennutzung prüfen",
    Risikoreduzierung: "Risikotreiber überprüfen",
  };
  const normalizedScore = Math.max(0, Math.min(100, Math.round(score)));
  return {
    id: category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-"),
    category,
    priority: 0,
    score: normalizedScore,
    level: opportunityLevel(normalizedScore),
    title: titles[category],
    action,
    benefit,
    timeframe: timeframeByCategory[category],
  };
}

export function rankOpportunities(opportunities: readonly HouseholdOpportunity[]): HouseholdOpportunity[] {
  for (const opportunity of opportunities) {
    if (!Number.isInteger(opportunity.score) || opportunity.score < 0 || opportunity.score > 100) {
      throw new RangeError("Opportunity-Prioritäten müssen ganze Zahlen zwischen 0 und 100 sein.");
    }
  }
  const order = new Map(categories.map((category, index) => [category, index]));
  return [...opportunities]
    .sort((a, b) => b.score - a.score || (order.get(a.category) ?? categories.length) - (order.get(b.category) ?? categories.length))
    .map((opportunity, index) => ({ ...opportunity, priority: index + 1, level: opportunityLevel(opportunity.score) }));
}

export function generateOpportunityInsights(opportunities: readonly HouseholdOpportunity[]): string[] {
  const ranked = rankOpportunities(opportunities);
  if (ranked.length === 0) return [];
  const top = ranked[0];
  const insights = [`Das höchste aktuelle Potenzial liegt im Bereich ${top.category}.`];
  const data = ranked.find((item) => item.category === "Datenqualität");
  if (data && data.score >= 50) insights.push("Die Datenqualität bietet weiteres Entwicklungspotenzial.");
  const next = ranked.find((item) => item.category !== top.category);
  if (next) insights.push(`Als weiterer Ansatzpunkt bietet sich ${next.category} an.`);
  return insights;
}

export function generateOpportunityRoadmap(opportunities: readonly HouseholdOpportunity[]): OpportunityRoadmap {
  const ranked = rankOpportunities(opportunities);
  return {
    Kurzfristig: ranked.filter((item) => item.timeframe === "Kurzfristig").slice(0, 2),
    Mittelfristig: ranked.filter((item) => item.timeframe === "Mittelfristig").slice(0, 2),
    Langfristig: ranked.filter((item) => item.timeframe === "Langfristig").slice(0, 2),
  };
}

export function calculateOpportunities(
  input: UviInput,
  annualWaterM3: number,
  entries: readonly TimelineEntry[],
): OpportunityAssessment {
  const sustainability = getHouseholdSustainability(input, annualWaterM3, entries);
  const risk = getHouseholdRisk(input, entries);
  const advisor = getHouseholdAdvisor(input, annualWaterM3, entries);
  const strategy = getHouseholdStrategy(input, annualWaterM3, entries);
  const benchmark = getHouseholdBenchmark(input, annualWaterM3, entries);
  const explanations = getScoreExplainability(input, annualWaterM3, entries);
  const scoreGap = (score: number) => 100 - score;
  const uviFactors = getUviFactors(input);
  const factorGap = (id: string) => {
    const factor = uviFactors.find((item) => item.id === id);
    if (!factor) throw new Error(`UVI-Faktor ${id} fehlt.`);
    return scoreGap(factor.score);
  };
  const benchmarkGap = scoreGap(benchmark.score);
  const foundationGap = average([
    benchmarkGap,
    scoreGap(explanations.find((item) => item.title === "Household DNA")?.score ?? 50),
    scoreGap(advisor.score),
  ]);
  const strategyBoost = (profile: string) => strategy.profile.includes(profile) ? 15 : 0;
  const opportunities = [
    createOpportunity(
      "Energie",
      average([factorGap("energy"), scoreGap(sustainability.factors.energy), scoreGap(risk.factors.energy), getAdvisorSignal(advisor.actions, "Energie"), foundationGap]),
      "Strom- und Heizverbrauch sowie die Kostenstruktur auf mögliche Effizienzansätze prüfen.",
      "Verbesserung der Effizienz möglich.",
    ),
    createOpportunity(
      "Wasser",
      average([factorGap("water"), scoreGap(sustainability.factors.water), scoreGap(risk.factors.water), getAdvisorSignal(advisor.actions, "Wasser"), foundationGap]),
      "Wasserverbrauch und Gebühren prüfen; feste Kosten dabei getrennt betrachten.",
      "Mögliche Ansätze zur bewussteren Ressourcennutzung erkennen.",
    ),
    createOpportunity(
      "Wohnkosten",
      average([factorGap("housing"), factorGap("person"), factorGap("total"), getAdvisorSignal(advisor.actions, "Kosten"), foundationGap]),
      "Wohn-, Neben- und Gesamtkosten anhand aktueller Abrechnungen prüfen.",
      "Kostentreiber besser einordnen und mögliche Handlungsspielräume erkennen.",
    ),
    createOpportunity(
      "Datenqualität",
      average([scoreGap(getDriverScore(explanations, "Health", "quality")), scoreGap(getDriverScore(explanations, "Risk", "quality")), getAdvisorSignal(advisor.actions, "Datenqualität"), foundationGap]),
      "Manuelle Angaben mit aktuellen Abrechnungen abgleichen und bei Änderungen aktualisieren.",
      "Steigerung der Datenqualität und eine nachvollziehbarere Bewertungsgrundlage möglich.",
    ),
    createOpportunity(
      "Digitalisierung",
      average([scoreGap(getDriverScore(explanations, "Health", "quality")), getAdvisorSignal(advisor.actions, "Smart-Meter-Readiness"), foundationGap]) + strategyBoost("Digitale"),
      "Digitale Unterlagen und verfügbare Zählerangaben für eine spätere Prüfung ordnen.",
      "Eine spätere digitale Übersicht kann vorbereitet werden; aktuell gibt es keine Geräteanbindung.",
    ),
    createOpportunity(
      "Smart-Meter-Readiness",
      average([scoreGap(getDriverScore(explanations, "Risk", "quality")), getAdvisorSignal(advisor.actions, "Smart-Meter-Readiness"), strategyBoost("Digitale")]),
      "Vorhandene Zähler und Unterlagen auf mögliche spätere Anschlussoptionen prüfen.",
      "Die Voraussetzungen einer möglichen späteren Anbindung besser einschätzen.",
    ),
    createOpportunity(
      "Nachhaltigkeit",
      average([scoreGap(sustainability.score), scoreGap(sustainability.factors.energy), scoreGap(sustainability.factors.water), scoreGap(sustainability.factors.area), scoreGap(explanations.find((item) => item.title === "Household DNA")?.score ?? 50), foundationGap]) + strategyBoost("Nachhaltigkeit"),
      "Energie-, Wasser- und Flächennutzung auf mögliche Verbesserungsansätze prüfen.",
      "Verbesserung der Ressourcennutzung möglich.",
    ),
    createOpportunity(
      "Risikoreduzierung",
      average([scoreGap(risk.score), ...risk.drivers.map((driver) => scoreGap(driver.points)), scoreGap(getDriverScore(explanations, "Health", "total")), foundationGap]) + strategyBoost("Risiken"),
      "Die ermittelten Risikotreiber und ihre Ursachen einzeln nachvollziehen.",
      "Reduktion bestehender Risiken möglich.",
    ),
  ];
  const rankedOpportunities = rankOpportunities(opportunities);
  return {
    topOpportunity: rankedOpportunities[0],
    opportunities: rankedOpportunities.slice(0, 5),
    rankedOpportunities,
    insights: generateOpportunityInsights(rankedOpportunities),
    roadmap: generateOpportunityRoadmap(rankedOpportunities),
  };
}
