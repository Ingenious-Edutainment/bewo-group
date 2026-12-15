import type { TimelineEntry } from "../types/householdAccount";
import { getHouseholdBenchmark } from "./householdBenchmarkEngine";
import { calculateOpportunities } from "./householdOpportunityEngine";
import { getHouseholdHealth } from "./householdHealthEngine";
import { getHouseholdRisk } from "./householdRiskEngine";
import { getHouseholdSustainability } from "./householdSustainabilityEngine";
import { getEnergyPrice, type EnergyType } from "./energyPriceProvider";
import { getBaseFee, getWaterPrice, getWasteWaterPrice } from "./waterPriceProvider";
import { calculateUviScore, type UviInput } from "./uviEngine";

export type ScenarioType =
  | "electricity"
  | "heating"
  | "water"
  | "housing"
  | "people"
  | "smart-meter-readiness";

export type ScenarioDefinition = {
  type: ScenarioType;
  title: string;
  percentChange: number;
};

export type ScenarioLabContext = {
  electricityConsumption: number;
  heatingConsumption: number;
  energyType: EnergyType;
  waterConsumption: number;
};

export type ScenarioMetricKey = "UVI" | "Health" | "Risk" | "Sustainability" | "Benchmark" | "Opportunity";
export type ScenarioMetric = {
  key: ScenarioMetricKey;
  label: string;
  baseline: number;
  scenario: number;
  difference: number;
  status: "Verbessert" | "Neutral" | "Verschlechtert";
  note?: string;
};

export type ScenarioResults = {
  definition: ScenarioDefinition;
  metrics: ScenarioMetric[];
  insights: string[];
};

export const scenarioLabLimitation =
  "Die Scenario-Lab-Ergebnisse sind vereinfachte Modellierungen und keine Prognosen.";

const scenarioTitles: Record<ScenarioType, string> = {
  electricity: "Stromverbrauch verändern",
  heating: "Heizverbrauch verändern",
  water: "Wasserverbrauch verändern",
  housing: "Wohnkosten verändern",
  people: "Personenzahl verändern",
  "smart-meter-readiness": "Smart-Meter-Readiness erhöhen",
};

function validateContext(context: ScenarioLabContext): void {
  if (![context.electricityConsumption, context.heatingConsumption, context.waterConsumption]
    .every((value) => Number.isFinite(value) && value >= 0)) {
    throw new RangeError("Scenario-Lab-Verbrauchswerte müssen gültige nichtnegative Zahlen sein.");
  }
}

export function generateScenario(type: ScenarioType, percentChange: number): ScenarioDefinition {
  if (!Object.prototype.hasOwnProperty.call(scenarioTitles, type)) {
    throw new RangeError("Der Scenario-Lab-Typ ist ungültig.");
  }
  if (!Number.isInteger(percentChange) || percentChange < -50 || percentChange > 50) {
    throw new RangeError("Scenario-Lab-Änderungen müssen ganze Prozentwerte zwischen -50 und 50 sein.");
  }
  return { type, title: scenarioTitles[type], percentChange };
}

function evaluateScores(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[]) {
  const uvi = calculateUviScore(input);
  const health = getHouseholdHealth(input, entries);
  const risk = getHouseholdRisk(input, entries);
  const sustainability = getHouseholdSustainability(input, annualWaterM3, entries);
  const benchmark = getHouseholdBenchmark(input, annualWaterM3, entries);
  const opportunities = calculateOpportunities(input, annualWaterM3, entries);
  return {
    UVI: uvi.score,
    Health: health.score,
    Risk: risk.score,
    Sustainability: sustainability.score,
    Benchmark: benchmark.score,
    Opportunity: opportunities.topOpportunity.score,
  };
}

function getChangedHousehold(
  input: UviInput,
  annualWaterM3: number,
  context: ScenarioLabContext,
  definition: ScenarioDefinition,
): { input: UviInput; annualWaterM3: number } {
  const multiplier = 1 + definition.percentChange / 100;
  const changed = { ...input };
  let changedWaterM3 = annualWaterM3;
  let totalChange = 0;

  switch (definition.type) {
    case "electricity": {
      const newConsumption = context.electricityConsumption * multiplier;
      const priceDifference = (newConsumption - context.electricityConsumption) * getEnergyPrice("electricity");
      changed.annualEnergy += priceDifference;
      totalChange = priceDifference;
      break;
    }
    case "heating": {
      const newConsumption = context.heatingConsumption * multiplier;
      const priceDifference = (newConsumption - context.heatingConsumption) * getEnergyPrice(context.energyType);
      changed.annualEnergy += priceDifference;
      totalChange = priceDifference;
      break;
    }
    case "water": {
      changedWaterM3 = annualWaterM3 * multiplier;
      const price = getWaterPrice() + getWasteWaterPrice();
      const newWaterCost = changedWaterM3 * price + getBaseFee();
      totalChange = newWaterCost - input.annualWater;
      changed.annualWater = newWaterCost;
      break;
    }
    case "housing":
      changed.annualHousing *= multiplier;
      totalChange = changed.annualHousing - input.annualHousing;
      break;
    case "people":
      changed.people = Math.min(10, Math.max(1, Math.round(input.people * multiplier)));
      break;
    case "smart-meter-readiness":
      break;
  }

  changed.annualTotal += totalChange;
  if (!Number.isFinite(changed.annualTotal) || changed.annualTotal <= 0 ||
      !Number.isFinite(changed.annualHousing) || changed.annualHousing < 0 ||
      !Number.isFinite(changed.annualEnergy) || changed.annualEnergy < 0 ||
      !Number.isFinite(changed.annualWater) || changed.annualWater < 0 ||
      !Number.isInteger(changed.people) || changed.people < 1) {
    throw new RangeError("Das geänderte Scenario-Lab-Haushaltsmodell ist ungültig.");
  }
  return { input: changed, annualWaterM3: changedWaterM3 };
}

export function generateScenarioInsights(results: readonly ScenarioMetric[], definition: ScenarioDefinition): string[] {
  const improved = [...results]
    .filter((metric) => metric.key !== "Opportunity" && metric.difference > 0)
    .sort((a, b) => b.difference - a.difference);
  const insights = improved.length
    ? [`Die größte Verbesserung im vereinfachten Modell zeigt sich bei ${improved[0].label}.`]
    : ["In diesem vereinfachten Modell zeigt sich bei den berechneten Bewertungen keine Verbesserung."];
  const benchmark = results.find((metric) => metric.key === "Benchmark");
  if (benchmark && benchmark.difference > 0) insights.push("Der interne Benchmark verbessert sich leicht.");
  if (definition.type === "smart-meter-readiness") {
    insights.push("Die angenommene Smart-Meter-Readiness verändert keine Bewertung, solange keine Messdaten verbunden sind.");
  }
  insights.push("Die Bewertungslogik nutzt teilweise relative Kostenanteile; Änderungen können dadurch auch andere Faktoren beeinflussen.");
  insights.push("Die berechneten Unterschiede beschreiben ausschließlich das gewählte vereinfachte Szenario.");
  return insights;
}

export function calculateScenarioResults(
  input: UviInput,
  annualWaterM3: number,
  entries: readonly TimelineEntry[],
  context: ScenarioLabContext,
  scenarioDefinition: ScenarioDefinition,
): ScenarioResults {
  const definition = generateScenario(scenarioDefinition.type, scenarioDefinition.percentChange);
  if (!Number.isFinite(annualWaterM3) || annualWaterM3 < 0) {
    throw new RangeError("Der jährliche Wasserverbrauch muss eine gültige nichtnegative Zahl sein.");
  }
  validateContext(context);
  const baseline = evaluateScores(input, annualWaterM3, entries);
  const household = getChangedHousehold(input, annualWaterM3, context, definition);
  const scenario = evaluateScores(household.input, household.annualWaterM3, entries);
  const metrics = (Object.keys(baseline) as ScenarioMetricKey[]).map((key): ScenarioMetric => {
    const difference = scenario[key] - baseline[key];
    return {
      key,
      label: key === "Opportunity" ? "Opportunity-Priorität" : `${key} Score`,
      baseline: baseline[key],
      scenario: scenario[key],
      difference,
      status: key === "Opportunity" || difference === 0
        ? "Neutral"
        : difference > 0 ? "Verbessert" : "Verschlechtert",
      ...(key === "Opportunity" ? { note: "Interne Chancenpriorisierung, kein zusätzlicher Haushaltsscore." } : {}),
    };
  });
  return { definition, metrics, insights: generateScenarioInsights(metrics, definition) };
}
