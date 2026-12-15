import { getHouseholdSustainability } from "./householdSustainabilityEngine";
import { calculateHouseholdDna, type DnaScores } from "./householdDnaEngine";
import { getHouseholdAdvisor } from "./householdAdvisorEngine";
import { getHouseholdRisk } from "./householdRiskEngine";
import type { TimelineEntry } from "../types/householdAccount";
import type { UviInput } from "./uviEngine";
import type { DataQuality } from "../types/smartMeter";

export type StrategyProfile = "Effizienz zuerst" | "Stabilität zuerst" | "Risiken senken" | "Nachhaltigkeit verbessern" | "Ausgewogene Optimierung" | "Digitale Vorbereitung";
export type StrategyStep = { timeframe: "Kurzfristig" | "Mittelfristig" | "Langfristig"; action: string; category: string };

export function generateStrategyProfile(scores: DnaScores, quality: DataQuality): StrategyProfile {
  const { uvi, health, risk, sustainability } = scores;
  if (![uvi, health, risk, sustainability].every((value) => Number.isInteger(value) && value >= 0 && value <= 100)) {
    throw new RangeError("Strategie-Einzelwerte müssen ganze Zahlen zwischen 0 und 100 sein.");
  }
  if (!["no-data", "partial", "complete"].includes(quality)) throw new RangeError("Die Datenqualität ist ungültig.");
  if (risk < 50) return "Risiken senken";
  if (Math.min(uvi, health, risk, sustainability) >= 80 && quality !== "complete") return "Digitale Vorbereitung";
  if (Math.min(uvi, health, risk, sustainability) >= 65) return "Ausgewogene Optimierung";
  const candidates: { score: number; profile: StrategyProfile }[] = [
    { score: risk, profile: "Risiken senken" },
    { score: health, profile: "Stabilität zuerst" },
    { score: uvi, profile: "Effizienz zuerst" },
    { score: sustainability, profile: "Nachhaltigkeit verbessern" },
  ];
  return candidates.reduce((lowest, candidate) => candidate.score < lowest.score ? candidate : lowest).profile;
}

export function generateStrategySummary(profile: StrategyProfile): string {
  const descriptions: Record<StrategyProfile, string> = {
    "Effizienz zuerst": "Die Effizienzbewertung ist vergleichsweise niedrig. Prüfen Sie zuerst die wichtigsten Kosten- und Verbrauchsbereiche.",
    "Stabilität zuerst": "Die Stabilitätsbewertung ist vergleichsweise niedrig. Prüfen Sie die Kostenstruktur und ihre Belastbarkeit.",
    "Risiken senken": "Die Risikobewertung steht im Vordergrund. Prüfen Sie die ermittelten Risikotreiber und ihre Ursachen.",
    "Nachhaltigkeit verbessern": "Die Nachhaltigkeitsbewertung ist vergleichsweise niedrig. Prüfen Sie Ressourcenverbrauch und Flächennutzung.",
    "Ausgewogene Optimierung": "Die vier Basisbewertungen liegen mindestens bei 65 Punkten. Prüfen Sie Verbesserungen ausgewogen.",
    "Digitale Vorbereitung": "Die vier Basisbewertungen liegen mindestens bei 80 Punkten; Messdaten sind nicht vollständig. Prüfen Sie die Datenbasis und spätere Anschlussmöglichkeiten.",
  };
  return descriptions[profile];
}

export function generateStrategyGoals(profile: StrategyProfile): string {
  const goals: Record<StrategyProfile, string> = {
    "Effizienz zuerst": "Innerhalb von 12 Monaten Einsparmöglichkeiten prüfen und eine Verbesserung des UVI anstreben.",
    "Stabilität zuerst": "Innerhalb von 12 Monaten Kostentreiber prüfen und eine Verbesserung des Health Scores anstreben.",
    "Risiken senken": "Innerhalb von 12 Monaten wichtige Risikotreiber prüfen und eine Verbesserung des Risk Scores anstreben.",
    "Nachhaltigkeit verbessern": "Innerhalb von 12 Monaten Ressourcenverbrauch prüfen und eine Verbesserung des Sustainability Scores anstreben.",
    "Ausgewogene Optimierung": "Innerhalb von 12 Monaten die erfassten Werte überprüfen und günstige Bewertungen möglichst erhalten.",
    "Digitale Vorbereitung": "Innerhalb von 12 Monaten die Datenbasis prüfen und eine spätere Geräteanbindung vorbereiten.",
  };
  return goals[profile];
}

export function generateStrategyRoadmap(actions: ReturnType<typeof getHouseholdAdvisor>["actions"]): StrategyStep[] {
  if (actions.length < 3) throw new RangeError("Für die Strategie sind mindestens drei Empfehlungen erforderlich.");
  return (["Kurzfristig", "Mittelfristig", "Langfristig"] as const).map((timeframe, index) => ({
    timeframe, action: actions[index].action, category: actions[index].category,
  }));
}

export function getHouseholdStrategy(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[]) {
  const sustainability = getHouseholdSustainability(input, annualWaterM3, entries);
  const { uvi, health, risk } = sustainability.factors;
  const scores = { uvi, health, risk, sustainability: sustainability.score };
  const dna = calculateHouseholdDna(scores);
  const advisor = getHouseholdAdvisor(input, annualWaterM3, entries);
  const riskAssessment = getHouseholdRisk(input, entries);
  const profile = generateStrategyProfile(scores, sustainability.quality);
  const risks = riskAssessment.drivers.map((driver) =>
    `${driver.label}: ${driver.points}/100 im Risk-Modell. ${driver.hint}`);
  const precautions = [
    "Mögliche Tarif- und Preisänderungen können die künftigen Kosten beeinflussen.",
    "Unerwartete Verbrauchsänderungen können die Kosten beeinflussen.",
    "Die vereinfachten Schwellen können individuelle Umstände unvollständig abbilden.",
  ];
  return {
    profile, summary: generateStrategySummary(profile), goal: generateStrategyGoals(profile),
    roadmap: generateStrategyRoadmap(advisor.actions),
    opportunities: advisor.actions.map((action) => `${action.category}: ${action.action}`),
    risks: [...risks, ...precautions].slice(0, 5),
    context: { ...scores, dnaProfile: dna.profile, advisorScore: advisor.score },
  };
}
