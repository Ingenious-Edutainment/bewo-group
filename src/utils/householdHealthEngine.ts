import { calculateUviScore, type UviInput } from "./uviEngine";
import { generateDataQualityReport } from "./smartMeterHub";
import { generateTimelineTrend } from "./householdTimelineEngine";
import type { TimelineEntry } from "../types/householdAccount";
import type { DataQuality } from "../types/smartMeter";

export type HealthGrade = "A+" | "A" | "B" | "C" | "D" | "E";
export type HealthTrend = "steigend" | "stabil" | "fallend";

export const healthGradeLabels: Record<HealthGrade, string> = {
  "A+": "Sehr stabil", A: "Stabil", B: "Gut", C: "Mittel",
  D: "Risikobehaftet", E: "Kritisch",
};

export function calculateHealthGrade(score: number): HealthGrade {
  if (!Number.isInteger(score) || score < 0 || score > 100) {
    throw new RangeError("Der Health Score muss eine ganze Zahl zwischen 0 und 100 sein.");
  }
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 65) return "B";
  if (score >= 50) return "C";
  if (score >= 35) return "D";
  return "E";
}

export function calculateHealthScore(input: UviInput, entries: readonly TimelineEntry[], quality: DataQuality) {
  const uvi = calculateUviScore(input);
  const recent = entries.slice(-2);
  const trend: HealthTrend | null = recent.length === 2 && recent.every((entry) => entry.source !== "generated")
    ? generateTimelineTrend(recent).direction : null;
  const qualityPoints: Record<DataQuality, number> = { "no-data": 50, partial: 75, complete: 100 };
  if (!Object.prototype.hasOwnProperty.call(qualityPoints, quality)) throw new RangeError("Die Datenqualität ist ungültig.");
  const threshold = (value: number, lower: number, upper: number) => value <= lower ? 100 : value <= upper ? 50 : 0;
  const factors = {
    total: threshold(input.annualTotal / 12, 1500, 3000),
    uvi: uvi.score,
    trend: trend === "steigend" ? 100 : trend === "fallend" ? 0 : 50,
    person: threshold(input.annualTotal / 12 / input.people, 250, 500),
    area: threshold(input.annualTotal / input.area, 200, 350),
    quality: qualityPoints[quality],
  };
  const score = Math.round(Object.values(factors).reduce((sum, value) => sum + value, 0) / 6);
  return { score, grade: calculateHealthGrade(score), trend, quality, factors, energyScore: uvi.energyScore };
}

export function calculateHealthInsights(result: ReturnType<typeof calculateHealthScore>): string[] {
  const insights = [
    result.score >= 80 ? "Die erfassten Kosten wirken im vereinfachten Modell günstig." :
      result.score >= 50 ? "Einzelne Kostenbereiche sollten überprüft werden." :
        "Mehrere Kostenkennzahlen liegen im hohen Bereich.",
  ];
  if (result.energyScore < 100) insights.push("Der Energiekostenanteil liegt über der niedrigen UVI-Schwelle.");
  insights.push(result.trend === null ? "Kein realer Verlauf vorhanden; der Trend wird neutral bewertet." :
    result.trend === "steigend" ? "Der UVI-Trend der letzten zwei echten Einträge ist positiv." :
      result.trend === "fallend" ? "Der UVI-Trend der letzten zwei echten Einträge ist negativ." :
        "Der UVI der letzten zwei echten Einträge bleibt stabil.");
  if (result.quality === "no-data") insights.push("Keine Smart-Meter-Messwerte vorhanden; die Datenqualität wird neutral bewertet.");
  return insights;
}

export function getHouseholdHealth(input: UviInput, entries: readonly TimelineEntry[]) {
  const result = calculateHealthScore(input, entries, generateDataQualityReport().status);
  return { ...result, insights: calculateHealthInsights(result) };
}
