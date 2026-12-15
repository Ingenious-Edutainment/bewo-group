import { calculateUviScore, type UviInput } from "./uviEngine";

export type ScenarioSettings = {
  housing: number;
  energy: number;
  water: number;
  people: number;
  livingSpace: number;
};

export type ScenarioFactor = "housing" | "energy" | "water" | "people" | "livingSpace";
export type HouseholdGrade = "green" | "yellow" | "red";
export type ScenarioControls = Omit<ScenarioSettings, "people"> & { peopleDelta: number };
export const scenarioFactorLabels: Record<ScenarioFactor, string> = {
  housing: "Wohnkosten",
  energy: "Energiekosten",
  water: "Wasserkosten",
  people: "Personenzahl",
  livingSpace: "Wohnfläche",
};

export function getScenarioSimulation(input: UviInput, controls: ScenarioControls) {
  if (input.people > 10) {
    return { scenario: null, extremes: null, assessment: null, error: "Für den Simulator muss die Personenzahl im Dashboard zwischen 1 und 10 liegen." };
  }
  const { peopleDelta, ...changes } = controls;
  const settings = { ...changes, people: Math.min(10, Math.max(1, input.people + peopleDelta)) };
  try {
    const scenario = calculateScenarioUvi(input, settings);
    return {
      scenario,
      extremes: getScenarioExtremes(input, settings),
      assessment: calculateHouseholdAssessment(scenario.input),
      error: null,
    };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return { scenario: null, extremes: null, assessment: null, error: "Diese Kombination kann nicht berechnet werden. Bitte prüfen Sie die Eingaben und Szenariowerte." };
  }
}

function validatePercent(percent: number) {
  if (!Number.isFinite(percent) || percent < -30 || percent > 30 || percent % 5 !== 0) {
    throw new RangeError("Die Szenarioänderung muss zwischen -30 und 30 Prozent in 5-Prozent-Schritten liegen.");
  }
}

function simulateCost(input: UviInput, key: "annualHousing" | "annualEnergy" | "annualWater", percent: number): UviInput {
  calculateUviScore(input);
  validatePercent(percent);
  const amount = input[key] * (1 + percent / 100);
  const result = { ...input, [key]: amount, annualTotal: input.annualTotal + (amount - input[key]) };
  calculateUviScore(result);
  return result;
}

export function simulateHousingCosts(input: UviInput, percent: number): UviInput {
  return simulateCost(input, "annualHousing", percent);
}

export function simulateEnergyCosts(input: UviInput, percent: number): UviInput {
  return simulateCost(input, "annualEnergy", percent);
}

export function simulateWaterCosts(input: UviInput, percent: number): UviInput {
  return simulateCost(input, "annualWater", percent);
}

export function simulateHouseholdSize(input: UviInput, people: number): UviInput {
  calculateUviScore(input);
  if (!Number.isInteger(people) || people < 1 || people > 10) {
    throw new RangeError("Die simulierte Personenzahl muss zwischen 1 und 10 liegen.");
  }
  return { ...input, people };
}

export function simulateLivingSpace(input: UviInput, percent: number): UviInput {
  calculateUviScore(input);
  validatePercent(percent);
  const result = { ...input, area: input.area * (1 + percent / 100) };
  calculateUviScore(result);
  return result;
}

export function calculateScenarioUvi(input: UviInput, settings: ScenarioSettings) {
  let scenario = simulateHousingCosts(input, settings.housing);
  scenario = simulateEnergyCosts(scenario, settings.energy);
  scenario = simulateWaterCosts(scenario, settings.water);
  scenario = simulateHouseholdSize(scenario, settings.people);
  scenario = simulateLivingSpace(scenario, settings.livingSpace);
  return { input: scenario, uvi: calculateUviScore(scenario) };
}

export function getScenarioExtremes(input: UviInput, settings: ScenarioSettings) {
  const baseline = calculateUviScore(input);
  const candidates: { factor: ScenarioFactor; score: number; impact: number }[] = [];
  const choices: { factor: ScenarioFactor; active: boolean; settings: ScenarioSettings }[] = [
    { factor: "housing", active: settings.housing !== 0, settings: { ...settings, energy: 0, water: 0, people: input.people, livingSpace: 0 } },
    { factor: "energy", active: settings.energy !== 0, settings: { ...settings, housing: 0, water: 0, people: input.people, livingSpace: 0 } },
    { factor: "water", active: settings.water !== 0, settings: { ...settings, housing: 0, energy: 0, people: input.people, livingSpace: 0 } },
    { factor: "people", active: settings.people !== input.people, settings: { ...settings, housing: 0, energy: 0, water: 0, livingSpace: 0 } },
    { factor: "livingSpace", active: settings.livingSpace !== 0, settings: { ...settings, housing: 0, energy: 0, water: 0, people: input.people } },
  ];
  for (const choice of choices) {
    if (choice.active) {
      const score = calculateScenarioUvi(input, choice.settings).uvi.score;
      candidates.push({ factor: choice.factor, score, impact: score - baseline.score });
    }
  }
  return {
    bestCase: candidates.filter((item) => item.impact > 0).sort((a, b) => b.score - a.score)[0] ?? null,
    worstCase: candidates.filter((item) => item.impact < 0).sort((a, b) => a.score - b.score)[0] ?? null,
  };
}

export function calculateHouseholdAssessment(input: UviInput): { score: number; grade: HouseholdGrade } {
  calculateUviScore(input);
  const threshold = (value: number, green: number, yellow: number) =>
    value <= green ? 100 : value <= yellow ? 60 : 20;
  const scores = [
    threshold(input.annualTotal / input.area, 200, 350),
    threshold(input.annualEnergy / input.area, 50, 90),
    threshold(input.annualWater / 12 / input.people, 15, 25),
  ];
  const score = Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length);
  return { score, grade: score >= 80 ? "green" : score >= 50 ? "yellow" : "red" };
}
