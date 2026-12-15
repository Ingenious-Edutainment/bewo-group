import { calculateUviScore, type UviInput } from "./uviEngine";
import { calculateHealthGrade, calculateHealthScore } from "./householdHealthEngine";
import { calculateRiskScore } from "./householdRiskEngine";
import { generateDataQualityReport, generateMeterStatus } from "./smartMeterHub";
import type { TimelineEntry } from "../types/householdAccount";
import type { DataQuality } from "../types/smartMeter";

export type SustainabilityGrade = "A+" | "A" | "B" | "C" | "D" | "E";
export const sustainabilityLabels: Record<SustainabilityGrade, string> = {
  "A+": "Vorbildlich", A: "Sehr nachhaltig", B: "Nachhaltig",
  C: "Verbesserbar", D: "Schwach", E: "Kritisch",
};

export function calculateSustainabilityGrade(score: number): SustainabilityGrade {
  return calculateHealthGrade(score);
}

export function calculateSustainabilityScore(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[], quality: DataQuality) {
  const uvi = calculateUviScore(input);
  if (!Number.isFinite(annualWaterM3) || annualWaterM3 < 0) {
    throw new RangeError("Der jährliche Wasserverbrauch muss eine gültige nichtnegative Zahl sein.");
  }
  const health = calculateHealthScore(input, entries, quality);
  const risk = calculateRiskScore(input, entries, quality);
  const threshold = (value: number, lower: number, upper: number) => value <= lower ? 100 : value <= upper ? 50 : 0;
  const factors = {
    energy: threshold(input.annualEnergy / input.area, 50, 90),
    water: threshold(annualWaterM3 / input.people, 40, 50),
    area: threshold(input.area / input.people, 40, 60),
    uvi: uvi.score,
    health: health.score,
    risk: risk.score,
  };
  const score = Math.round(Object.values(factors).reduce((sum, value) => sum + value, 0) / 6);
  return {
    score, grade: calculateSustainabilityGrade(score), factors,
    annualWaterPerPerson: annualWaterM3 / input.people,
    quality,
    meterStatus: generateMeterStatus().readiness,
  };
}

export function calculateSustainabilityInsights(result: ReturnType<typeof calculateSustainabilityScore>) {
  const insights = [
    result.factors.water < 100
      ? "Der eingegebene Wasserverbrauch pro Person überschreitet die niedrige interne Schwelle."
      : "Der eingegebene Wasserverbrauch pro Person liegt innerhalb der niedrigen internen Schwelle.",
    result.factors.energy < 100
      ? "Energiekosten pro m² prüfen; Kosten sind kein direkter Verbrauchs- oder CO₂-Nachweis."
      : "Die Energiekosten pro m² liegen innerhalb der niedrigen internen Kostenschwelle.",
  ];
  if (result.factors.area < 100) insights.push("Die Wohnfläche pro Person liegt über der niedrigen internen Schwelle.");
  insights.push("Smart Meter sind konzeptionell vorbereitet, aber nicht verbunden; ihre Vorbereitung erhöht den Score nicht.");
  return insights;
}

export function getHouseholdSustainability(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[]) {
  const result = calculateSustainabilityScore(input, annualWaterM3, entries, generateDataQualityReport().status);
  const opportunities = [
    ...(result.factors.water < 100 ? ["Wasserverbrauch und mögliche Einsparungen prüfen."] : []),
    ...(result.factors.energy < 100 ? ["Energieverbrauch und Kosten auf Einsparmöglichkeiten prüfen."] : []),
    ...(result.factors.area < 100 ? ["Flächenbedarf und Nutzung prüfen."] : []),
  ];
  return { ...result, insights: calculateSustainabilityInsights(result), opportunities };
}
