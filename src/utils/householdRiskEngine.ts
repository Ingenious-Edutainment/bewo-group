import { calculateUviScore, type UviInput } from "./uviEngine";
import { calculateHealthScore, calculateHealthGrade, type HealthTrend } from "./householdHealthEngine";
import { generateDataQualityReport } from "./smartMeterHub";
import type { TimelineEntry } from "../types/householdAccount";
import type { DataQuality } from "../types/smartMeter";

export type RiskLevel = "A+" | "A" | "B" | "C" | "D" | "E";
export type RiskCategory = "cost" | "energy" | "water" | "assessment" | "data" | "trend";
export type RiskDriver = { id: string; label: string; category: RiskCategory; points: number; hint: string };

export const riskLevelLabels: Record<RiskLevel, string> = {
  "A+": "Sehr geringes Risiko", A: "Geringes Risiko", B: "Kontrollierbar",
  C: "Erhöht", D: "Hoch", E: "Kritisch",
};

export function calculateRiskLevel(score: number): RiskLevel {
  return calculateHealthGrade(score);
}

export function calculateRiskScore(input: UviInput, entries: readonly TimelineEntry[], quality: DataQuality) {
  const uvi = calculateUviScore(input);
  const health = calculateHealthScore(input, entries, quality);
  const factors = {
    person: health.factors.person,
    area: health.factors.area,
    energy: uvi.energyScore,
    water: uvi.waterScore,
    uvi: uvi.score,
    health: health.score,
    quality: health.factors.quality,
    trend: health.factors.trend,
  };
  const score = Math.round(Object.values(factors).reduce((sum, value) => sum + value, 0) / 8);
  return { score, level: calculateRiskLevel(score), factors, trend: health.trend, quality };
}

export function calculateRiskDrivers(result: ReturnType<typeof calculateRiskScore>): RiskDriver[] {
  const candidates: RiskDriver[] = [
    { id: "person", label: "Kosten pro Person", category: "cost", points: result.factors.person, hint: "Monatliche Haushaltskosten pro Person prüfen." },
    { id: "area", label: "Kosten pro m²", category: "cost", points: result.factors.area, hint: "Wohnfläche und erfasste Gesamtkosten prüfen." },
    { id: "energy", label: "Energiekostenanteil", category: "energy", points: result.factors.energy, hint: "Strom- und Heizkosten sowie Tarife prüfen." },
    { id: "water", label: "Wasserkostenanteil", category: "water", points: result.factors.water, hint: "Wasserverbrauch und Gebühren prüfen." },
    { id: "uvi", label: "UVI", category: "assessment", points: result.factors.uvi, hint: "UVI-Analyse und Action Plan prüfen." },
    { id: "health", label: "Household Health", category: "assessment", points: result.factors.health, hint: "Health-Analyse und ihre Datenbasis prüfen." },
    { id: "quality", label: "Datenqualität", category: "data", points: result.factors.quality, hint: "Fehlende oder unvollständige Messdaten bei Verfügbarkeit ergänzen." },
    { id: "trend", label: result.trend === null ? "Fehlender realer Verlauf" : "UVI-Verlauf", category: "trend", points: result.factors.trend, hint: "Reale zeitliche Veränderungen beobachten, sobald Verlaufseinträge vorliegen." },
  ];
  return candidates.filter((item) => item.points < 100 && (item.id !== "trend" || result.trend !== "stabil"))
    .sort((a, b) => a.points - b.points)
    .slice(0, 5);
}

export function calculateRiskInsights(result: ReturnType<typeof calculateRiskScore>, drivers: readonly RiskDriver[]): string[] {
  const insights = [
    drivers.length ? `Niedrigster bewerteter Faktor: ${drivers[0].label} (${drivers[0].points}/100).` : "Kein bewerteter Faktor liegt unter 100 Punkten.",
  ];
  if (result.quality !== "complete") insights.push("Die Smart-Meter-Datenqualität ist begrenzt; fehlende Messwerte bedeuten Unsicherheit, nicht nachgewiesene Kostenrisiken.");
  if (result.trend === null) insights.push("Kein realer Verlauf vorhanden; der Trend wird neutral bewertet.");
  return insights;
}

export function getHouseholdRisk(input: UviInput, entries: readonly TimelineEntry[]) {
  const result = calculateRiskScore(input, entries, generateDataQualityReport().status);
  const drivers = calculateRiskDrivers(result);
  return { ...result, drivers, insights: calculateRiskInsights(result, drivers) };
}

export type RiskTrend = HealthTrend;
