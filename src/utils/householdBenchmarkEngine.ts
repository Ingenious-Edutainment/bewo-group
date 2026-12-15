import { getScoreExplainability } from "./scoreExplainabilityEngine";
import type { TimelineEntry } from "../types/householdAccount";
import type { UviInput } from "./uviEngine";

export type BenchmarkScores = { uvi: number; health: number; risk: number; sustainability: number; dna: number };
export type BenchmarkClass = "Spitzenklasse" | "Überdurchschnittlich" | "Durchschnittlich" | "Verbesserungsfähig" | "Deutlich verbesserungsfähig";
export type BenchmarkFactor = { id: keyof BenchmarkScores; label: string; score: number };
export type BenchmarkResult = {
  score: number;
  benchmarkClass: BenchmarkClass;
  classification: string;
  strengths: BenchmarkFactor[];
  potentials: BenchmarkFactor[];
  insights: string[];
};

const labels: Record<keyof BenchmarkScores, string> = {
  uvi: "UVI / Effizienz",
  health: "Household Health / Stabilität",
  risk: "Risk / Risikovorsorge",
  sustainability: "Sustainability / Ressourcennutzung",
  dna: "Household DNA / Gesamtprofil",
};

const transparencyNotice = "Die Benchmark-Einstufung basiert auf internen Referenzwerten und stellt keinen Vergleich mit einer realen Bevölkerungsgruppe dar.";

function validateScores(scores: BenchmarkScores): BenchmarkFactor[] {
  return (Object.keys(labels) as (keyof BenchmarkScores)[]).map((id) => {
    const score = scores[id];
    if (!Number.isInteger(score) || score < 0 || score > 100) {
      throw new RangeError("Benchmark-Einzelwerte müssen ganze Zahlen zwischen 0 und 100 sein.");
    }
    return { id, label: labels[id], score };
  });
}

export function classifyBenchmark(score: number): BenchmarkClass {
  if (!Number.isInteger(score) || score < 0 || score > 100) {
    throw new RangeError("Der Benchmark muss eine ganze Zahl zwischen 0 und 100 sein.");
  }
  if (score >= 90) return "Spitzenklasse";
  if (score >= 75) return "Überdurchschnittlich";
  if (score >= 50) return "Durchschnittlich";
  if (score >= 10) return "Verbesserungsfähig";
  return "Deutlich verbesserungsfähig";
}

export function generateBenchmarkInsights(result: Pick<BenchmarkResult, "benchmarkClass" | "strengths" | "potentials">): string[] {
  const strength = result.strengths[0];
  const potential = result.potentials[0];
  return [
    strength.score >= 75
      ? `Der Haushalt zeigt eine vergleichsweise starke Bewertung im Bereich ${strength.label}.`
      : `Der relativ stärkste Bereich ist ${strength.label}; das ist kein Vergleich mit anderen Haushalten.`,
    `Die größten Potenziale liegen im Bereich ${potential.label}; der Wert beträgt ${potential.score}/100 nach der BEWO-Logik.`,
    `Interne Einordnung: ${result.benchmarkClass}.`,
  ];
}

export function calculateBenchmark(scores: BenchmarkScores): BenchmarkResult {
  const factors = validateScores(scores);
  const score = Math.round(factors.reduce((sum, factor) => sum + factor.score, 0) / factors.length);
  const benchmarkClass = classifyBenchmark(score);
  const result = {
    score,
    benchmarkClass,
    classification: benchmarkClass === "Spitzenklasse"
      ? "Ihr Haushalt liegt in der höchsten Bewertungsgruppe der BEWO-Referenzlogik."
      : benchmarkClass === "Überdurchschnittlich"
        ? "Ihr Haushalt liegt innerhalb der oberen Bewertungsgruppe der BEWO-Referenzlogik."
        : benchmarkClass === "Durchschnittlich"
          ? "Ihr Haushalt liegt im mittleren Bereich der BEWO-Referenzlogik."
          : benchmarkClass === "Verbesserungsfähig"
            ? "Mehrere Bewertungen bieten nach der BEWO-Referenzlogik Ansatzpunkte zur Verbesserung."
            : "Die Bewertungen liegen nach der BEWO-Referenzlogik deutlich unter deren internen Vergleichsschwellen.",
    strengths: [...factors].sort((a, b) => b.score - a.score).slice(0, 3),
    potentials: [...factors].sort((a, b) => a.score - b.score).slice(0, 3),
    insights: [] as string[],
  };
  result.insights = generateBenchmarkInsights(result);
  return result;
}

export function getHouseholdBenchmark(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[]): BenchmarkResult {
  const explanations = getScoreExplainability(input, annualWaterM3, entries);
  const score = (title: string) => {
    const explanation = explanations.find((item) => item.title === title);
    if (!explanation) throw new Error(`Benchmark-Bewertung ${title} fehlt.`);
    return explanation.score;
  };
  return calculateBenchmark({
    uvi: score("UVI"),
    health: score("Health"),
    risk: score("Risk"),
    sustainability: score("Sustainability"),
    dna: score("Household DNA"),
  });
}

export const benchmarkTransparencyNotice = transparencyNotice;
