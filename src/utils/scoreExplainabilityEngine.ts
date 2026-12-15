import { calculateUviScore, getUviFactors, type UviInput } from "./uviEngine";
import { calculateHealthScore } from "./householdHealthEngine";
import { calculateRiskScore } from "./householdRiskEngine";
import { calculateSustainabilityScore } from "./householdSustainabilityEngine";
import { calculateHouseholdDna, type DnaScores } from "./householdDnaEngine";
import { generateDataQualityReport } from "./smartMeterHub";
import type { TimelineEntry } from "../types/householdAccount";
import type { DataQuality } from "../types/smartMeter";

export type ScoreDriver = {
  id: string;
  label: string;
  points: number;
  contribution: number;
  direction: "positiv" | "negativ" | "neutral";
  influence: "hoch" | "mittel" | "niedrig";
  detail?: string;
};
export type ScoreExplanation = { title: string; score: number; drivers: ScoreDriver[]; summary: string; profileReason?: string };

const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
function costDetails(input: UviInput) {
  return {
    total: `${number.format(input.annualTotal / 12)} € pro Monat; Schwellen 1.500 / 3.000 €.`,
    person: `${number.format(input.annualTotal / 12 / input.people)} € pro Person und Monat; Schwellen 250 / 500 €.`,
    area: `${number.format(input.annualTotal / input.area)} € pro m² und Jahr; Schwellen 200 / 350 €.`,
  };
}

function explain(title: string, score: number, factors: { id: string; label: string; points: number; detail?: string }[]): ScoreExplanation {
  const drivers: ScoreDriver[] = factors.map((factor) => {
    const difference = factor.points - 50;
    return {
      ...factor,
      contribution: difference / factors.length,
      direction: difference > 0 ? "positiv" : difference < 0 ? "negativ" : "neutral",
      influence: Math.abs(difference) >= 40 ? "hoch" : Math.abs(difference) >= 15 ? "mittel" : "niedrig",
    };
  });
  return { title, score, drivers, summary: generateScoreSummary(drivers) };
}

export function generateScoreSummary(drivers: readonly ScoreDriver[]): string {
  const maximum = Math.max(0, ...drivers.map((driver) => Math.abs(driver.contribution)));
  if (maximum === 0) return "Alle Faktoren liegen beim Vergleichswert von 50 Punkten.";
  return `Größte Abweichung vom Vergleichswert: ${drivers.filter((driver) => Math.abs(driver.contribution) === maximum).map((driver) => driver.label).join(", ")}.`;
}

export function explainUvi(input: UviInput): ScoreExplanation {
  const result = calculateUviScore(input);
  return explain("UVI", result.score, getUviFactors(input).map((factor) => ({
    id: factor.id, label: factor.label, points: factor.score,
    detail: `${number.format(factor.value)} ${factor.unit}; Schwellen ${number.format(factor.lower)} / ${number.format(factor.upper)}.`,
  })));
}

export function explainHealth(input: UviInput, entries: readonly TimelineEntry[], quality: DataQuality): ScoreExplanation {
  const result = calculateHealthScore(input, entries, quality);
  const f = result.factors;
  const cost = costDetails(input);
  return explain("Health", result.score, [
    { id: "total", label: "Gesamtkosten", points: f.total, detail: cost.total },
    { id: "uvi", label: "UVI", points: f.uvi },
    { id: "trend", label: "UVI-Verlauf", points: f.trend, detail: result.trend === null ? "Kein realer Verlauf: neutral angenommen." : `Realer Verlauf: ${result.trend}.` },
    { id: "person", label: "Kosten pro Person", points: f.person, detail: cost.person },
    { id: "area", label: "Kosten pro m²", points: f.area, detail: cost.area },
    { id: "quality", label: "Smart-Meter-Datenqualität", points: f.quality, detail: result.quality === "no-data" ? "Keine Messdaten: neutral angenommen." : `Datenqualität: ${result.quality === "partial" ? "teilweise" : "vollständig"}.` },
  ]);
}

export function explainRisk(input: UviInput, entries: readonly TimelineEntry[], quality: DataQuality): ScoreExplanation {
  const result = calculateRiskScore(input, entries, quality);
  const f = result.factors;
  const cost = costDetails(input);
  const uviFactors = getUviFactors(input);
  const share = (id: "energy" | "water") => {
    const factor = uviFactors.find((item) => item.id === id);
    if (!factor) throw new Error(`UVI-Faktor ${id} fehlt.`);
    return `${number.format(factor.value)} %; Schwellen ${factor.lower} / ${factor.upper} %.`;
  };
  return explain("Risk", result.score, [
    { id: "person", label: "Kosten pro Person", points: f.person, detail: cost.person },
    { id: "area", label: "Kosten pro m²", points: f.area, detail: cost.area },
    { id: "energy", label: "Energiekostenanteil", points: f.energy, detail: share("energy") },
    { id: "water", label: "Wasserkostenanteil", points: f.water, detail: share("water") },
    { id: "uvi", label: "UVI", points: f.uvi },
    { id: "health", label: "Health", points: f.health },
    { id: "quality", label: "Smart-Meter-Datenqualität", points: f.quality, detail: quality === "no-data" ? "Keine Messdaten: neutral angenommen." : `Datenqualität: ${quality === "partial" ? "teilweise" : "vollständig"}.` },
    { id: "trend", label: "UVI-Verlauf", points: f.trend, detail: result.trend === null ? "Kein realer Verlauf: neutral angenommen." : `Realer Verlauf: ${result.trend}.` },
  ]);
}

export function explainSustainability(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[], quality: DataQuality): ScoreExplanation {
  const result = calculateSustainabilityScore(input, annualWaterM3, entries, quality);
  const f = result.factors;
  return explain("Sustainability", result.score, [
    { id: "energy", label: "Energiekosten pro m²", points: f.energy, detail: `${number.format(input.annualEnergy / input.area)} € pro m² und Jahr; Schwellen 50 / 90 €. Kosten sind keine CO₂-Messung.` },
    { id: "water", label: "Wasserverbrauch pro Person", points: f.water, detail: `${number.format(result.annualWaterPerPerson)} m³ pro Person und Jahr; Schwellen 40 / 50 m³.` },
    { id: "area", label: "Wohnfläche pro Person", points: f.area, detail: `${number.format(input.area / input.people)} m² pro Person; Schwellen 40 / 60 m².` },
    { id: "uvi", label: "UVI", points: f.uvi },
    { id: "health", label: "Health", points: f.health },
    { id: "risk", label: "Risk", points: f.risk },
  ]);
}

export function explainDna(scores: DnaScores): ScoreExplanation {
  const dna = calculateHouseholdDna(scores);
  const values = [scores.uvi, scores.health, scores.risk, scores.sustainability];
  const average = values.reduce((a, b) => a + b, 0) / 4;
  const range = Math.max(...values) - Math.min(...values);
  const reason = scores.risk < 50 || average < 50
    ? `Risk ${scores.risk}/100 oder ungerundeter Durchschnitt ${average}/100 liegt unter 50.`
    : range <= 10
      ? `Der Abstand zwischen höchstem und niedrigstem Wert beträgt ${range} Punkte und ist höchstens 10.`
      : dna.profile === "Zukunftsorientierter Haushalt"
        ? "Sustainability, Health und Risk erreichen mindestens 75, der UVI mindestens 65 Punkte."
        : Math.max(...values) < 75
          ? "Keiner der vier Werte erreicht 75 Punkte."
          : `Höchster Wert: ${dna.strengths[0].label} mit ${dna.strengths[0].score}/100; bei Gleichstand gilt UVI, Health, Risk, Sustainability.`;
  const result = explain("Household DNA", dna.score, [
    { id: "uvi", label: "UVI", points: scores.uvi },
    { id: "health", label: "Health", points: scores.health },
    { id: "risk", label: "Risk", points: scores.risk },
    { id: "sustainability", label: "Sustainability", points: scores.sustainability },
  ]);
  return { ...result, profileReason: `${dna.profile}: ${reason}` };
}

export function getScoreExplainability(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[]): ScoreExplanation[] {
  const quality = generateDataQualityReport().status;
  const sustainability = calculateSustainabilityScore(input, annualWaterM3, entries, quality);
  return [
    explainUvi(input),
    explainHealth(input, entries, quality),
    explainRisk(input, entries, quality),
    explainSustainability(input, annualWaterM3, entries, quality),
    explainDna({ uvi: sustainability.factors.uvi, health: sustainability.factors.health, risk: sustainability.factors.risk, sustainability: sustainability.score }),
  ];
}
