import { calculateUviScore, getUviFactors, type UviInput } from "./uviEngine";
import { getHouseholdSustainability } from "./householdSustainabilityEngine";
import { calculateHouseholdDna, type DnaScores } from "./householdDnaEngine";
import type { TimelineEntry } from "../types/householdAccount";
import type { DataQuality } from "../types/smartMeter";

export type AdvisorScores = DnaScores & { dna: number };
export type AdvisorPriority = "hoch" | "mittel" | "niedrig";
export type AdvisorCategory = "Energie" | "Wasser" | "Kosten" | "Datenqualität" | "Smart-Meter-Readiness" | "Nachhaltigkeit";
export type AdvisorRecommendation = {
  category: AdvisorCategory;
  action: string;
  basis: string;
  priority: AdvisorPriority;
  benefit: string;
};

export function calculateAdvisorScore(scores: AdvisorScores): number {
  const values = [scores.uvi, scores.health, scores.risk, scores.sustainability, scores.dna];
  if (!values.every((value) => Number.isInteger(value) && value >= 0 && value <= 100)) {
    throw new RangeError("Advisor-Einzelwerte müssen ganze Zahlen zwischen 0 und 100 sein.");
  }
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function priority(score: number): AdvisorPriority {
  return score < 50 ? "hoch" : score < 80 ? "mittel" : "niedrig";
}

export function generateAdvisorRecommendations(input: UviInput, sustainability: ReturnType<typeof getHouseholdSustainability>): AdvisorRecommendation[] {
  const uvi = calculateUviScore(input);
  const factors = getUviFactors(input);
  const costScore = Math.min(...factors.filter((factor) => factor.id === "housing" || factor.id === "person" || factor.id === "total").map((factor) => factor.score));
  const energyScore = Math.min(uvi.energyScore, sustainability.factors.energy);
  const waterScore = Math.min(uvi.waterScore, sustainability.factors.water);
  const qualityScore: Record<DataQuality, number> = { "no-data": 50, partial: 75, complete: 100 };
  const dataScore = qualityScore[sustainability.quality];
  if (dataScore === undefined) throw new RangeError("Die Datenqualität ist ungültig.");
  return [
    { category: "Energie", action: "Strom- und Heizverbrauch sowie Tarife auf Einsparmöglichkeiten prüfen.", basis: `Niedrigerer Energieindikator: ${energyScore}/100.`, priority: priority(energyScore), benefit: "Mögliche Kosten- und Verbrauchseinsparungen erkennen." },
    { category: "Wasser", action: "Wasserverbrauch und Gebühren prüfen; auch feste Kosten berücksichtigen.", basis: `Niedrigerer Wasserindikator: ${waterScore}/100.`, priority: priority(waterScore), benefit: "Mögliche Einsparungen beim Wasserverbrauch erkennen." },
    { category: "Kosten", action: "Wohn- und Nebenkosten sowie die Gesamtkosten auf Einsparmöglichkeiten prüfen.", basis: `Niedrigster Kostenindikator: ${costScore}/100.`, priority: priority(costScore), benefit: "Kostentreiber besser verstehen und mögliche Einsparungen finden." },
    { category: "Datenqualität", action: "Manuelle Eingaben anhand aktueller Abrechnungen prüfen und bei Bedarf aktualisieren.", basis: sustainability.quality === "no-data" ? "Keine Smart-Meter-Messwerte vorhanden." : sustainability.quality === "partial" ? "Smart-Meter-Messwerte sind unvollständig." : "Smart-Meter-Messwerte sind vollständig.", priority: priority(dataScore), benefit: "Eine verlässlichere Grundlage für spätere Bewertungen schaffen." },
    { category: "Smart-Meter-Readiness", action: "Für eine spätere Geräteanbindung vorhandene Zähler und Unterlagen prüfen.", basis: "Integration konzeptionell vorbereitet, derzeit nicht verbunden.", priority: "niedrig", benefit: "Eine spätere Prüfung der Anschlussmöglichkeiten vorbereiten." },
    { category: "Nachhaltigkeit", action: "Wohnflächennutzung und Ressourcenverbrauch auf Verbesserungsmöglichkeiten prüfen.", basis: `Sustainability Score: ${sustainability.score}/100.`, priority: priority(sustainability.score), benefit: "Mögliche Verbesserungen bei der Ressourcennutzung erkennen." },
  ];
}

export function generatePriorityActions(recommendations: readonly AdvisorRecommendation[]): AdvisorRecommendation[] {
  const order: Record<AdvisorPriority, number> = { hoch: 0, mittel: 1, niedrig: 2 };
  return [...recommendations].sort((a, b) => order[a.priority] - order[b.priority]).slice(0, 5);
}

export function generateExpectedBenefits(recommendations: readonly AdvisorRecommendation[]): string[] {
  return recommendations.map((recommendation) => recommendation.benefit);
}

export function getHouseholdAdvisor(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[]) {
  const sustainability = getHouseholdSustainability(input, annualWaterM3, entries);
  const { uvi, health, risk } = sustainability.factors;
  const dna = calculateHouseholdDna({ uvi, health, risk, sustainability: sustainability.score });
  const score = calculateAdvisorScore({ uvi, health, risk, sustainability: sustainability.score, dna: dna.score });
  const actions = generatePriorityActions(generateAdvisorRecommendations(input, sustainability));
  return { score, actions, benefits: generateExpectedBenefits(actions) };
}
