import { calculateUviScore, type UviInput } from "./uviEngine";
import type { HouseholdTimeline, TimelineEntry } from "../types/householdAccount";

const months = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

export function generateTimelineEntries(input: UviInput): TimelineEntry[] {
  calculateUviScore(input);
  return months.map((month, index) => {
    const multiplier = 1 - (11 - index) * 0.02;
    const housing = input.annualHousing * multiplier;
    const energy = input.annualEnergy * multiplier;
    const water = input.annualWater * multiplier;
    const scaled = {
      ...input,
      annualHousing: housing,
      annualEnergy: energy,
      annualWater: water,
      annualTotal: Math.max(input.annualTotal * multiplier, housing + energy + water),
    };
    const uvi = calculateUviScore(scaled);
    return {
      month,
      year: null,
      source: "generated",
      uvi: uvi.score,
      healthScore: null,
      riskScore: null,
      riskTrend: null,
      riskDrivers: null,
      sustainabilityTrend: null,
      dnaTrend: null,
      advisorTrend: null,
      strategyTrend: null,
      scoreChanges: null,
      scoreReasons: null,
      benchmarkTrend: null,
      opportunityTrend: null,
      scenarioTrend: null,
      workspaceTrend: null,
      grade: uvi.grade,
      housing: scaled.annualHousing / 12,
      energy: scaled.annualEnergy / 12,
      water: scaled.annualWater / 12,
      total: scaled.annualTotal / 12,
      consumption: null,
      reports: [],
    };
  });
}

export function generateTimelineTrend(entries: readonly TimelineEntry[]) {
  if (entries.length < 2) {
    throw new RangeError("Für einen Verlauf werden mindestens zwei Monate benötigt.");
  }
  for (const entry of entries) {
    if (!Number.isInteger(entry.uvi) || entry.uvi < 0 || entry.uvi > 100 ||
      ![entry.housing, entry.energy, entry.water, entry.total].every((value) => Number.isFinite(value) && value >= 0)) {
      throw new RangeError("Die Angaben für den Verlauf sind ungültig.");
    }
  }
  const previous = entries[entries.length - 2];
  const current = entries[entries.length - 1];
  const change = current.uvi - previous.uvi;
  return {
    previousUvi: previous.uvi,
    currentUvi: current.uvi,
    change,
    direction: change > 0 ? "steigend" as const : change < 0 ? "fallend" as const : "stabil" as const,
    message: change > 0 ? "Der Haushalt verbessert sich." : change < 0 ? "Der Haushalt verschlechtert sich." : "Der Haushalt bleibt stabil.",
  };
}

export function generateTimelineSummary(entries: readonly TimelineEntry[]) {
  const trend = generateTimelineTrend(entries);
  const recent = entries.slice(-3);
  const insights: string[] = [];
  if (recent.length === 3) {
    const [first, second, third] = recent;
    if (first.energy > second.energy && second.energy > third.energy) {
      insights.push("Die Energiekosten sinken im Demo-Verlauf über drei Monate.");
    } else if (first.energy < second.energy && second.energy < third.energy) {
      insights.push("Die Energiekosten steigen im Demo-Verlauf über drei Monate.");
    } else {
      insights.push("Die Energiekosten zeigen im Demo-Verlauf keinen durchgehend steigenden oder fallenden Trend über drei Monate.");
    }
    if (first.uvi < second.uvi && second.uvi < third.uvi) {
      insights.push("Der UVI steigt im Demo-Verlauf über drei Monate.");
    } else if (first.uvi > second.uvi && second.uvi > third.uvi) {
      insights.push("Der UVI fällt im Demo-Verlauf über drei Monate.");
    } else {
      insights.push("Der UVI zeigt im Demo-Verlauf keinen durchgehenden Trend über drei Monate.");
    }
  }
  const previous = entries[entries.length - 2];
  const current = entries[entries.length - 1];
  insights.push(current.total < previous.total ? "Die Gesamtkosten sinken gegenüber dem vorherigen Demo-Monat." :
    current.total > previous.total ? "Die Gesamtkosten steigen gegenüber dem vorherigen Demo-Monat." :
      "Die Gesamtkosten bleiben gegenüber dem vorherigen Demo-Monat gleich.");
  return { ...trend, insights };
}

export function createDemoTimeline(input: UviInput, lastReportDate: string | null = null): HouseholdTimeline {
  const timelineEntries = generateTimelineEntries(input);
  const trend = generateTimelineTrend(timelineEntries);
  return {
    householdId: null,
    userId: null,
    timelineEntries,
    smartMeterReady: false,
    meterSources: [],
    supportedMeters: [],
    lastImport: null,
    importStatus: "not-connected",
    lastReportDate,
    currentUvi: trend.currentUvi,
    previousUvi: trend.previousUvi,
  };
}
