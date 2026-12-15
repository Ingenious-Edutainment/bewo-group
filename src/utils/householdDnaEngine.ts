import { getHouseholdSustainability } from "./householdSustainabilityEngine";
import type { TimelineEntry } from "../types/householdAccount";
import type { UviInput } from "./uviEngine";

export type DnaScores = { uvi: number; health: number; risk: number; sustainability: number };
export type DnaProfile = "Effizienter Optimierer" | "Stabiler Haushalt" | "Nachhaltiger Haushalt" | "Zukunftsorientierter Haushalt" | "Risikohaushalt" | "Ausgewogener Haushalt";
export type DnaFactor = { id: keyof DnaScores; label: string; score: number };

const labels: Record<keyof DnaScores, string> = {
  uvi: "UVI / Effizienz",
  health: "Health / Stabilität",
  risk: "Risk / Risikovorsorge",
  sustainability: "Sustainability / Nachhaltigkeit",
};

function ranked(scores: DnaScores): DnaFactor[] {
  return (Object.keys(labels) as (keyof DnaScores)[]).map((id) => {
    const score = scores[id];
    if (!Number.isInteger(score) || score < 0 || score > 100) {
      throw new RangeError("DNA-Einzelwerte müssen ganze Zahlen zwischen 0 und 100 sein.");
    }
    return { id, label: labels[id], score };
  });
}

export function getDnaStrengths(scores: DnaScores): DnaFactor[] {
  return ranked(scores).sort((a, b) => b.score - a.score).slice(0, 3);
}

export function getDnaWeaknesses(scores: DnaScores): DnaFactor[] {
  return ranked(scores).sort((a, b) => a.score - b.score).slice(0, 3);
}

export function getDnaProfile(scores: DnaScores): DnaProfile {
  const factors = ranked(scores);
  const average = factors.reduce((sum, factor) => sum + factor.score, 0) / factors.length;
  const highest = getDnaStrengths(scores)[0];
  const lowest = getDnaWeaknesses(scores)[0];
  if (scores.risk < 50 || average < 50) return "Risikohaushalt";
  if (highest.score - lowest.score <= 10) return "Ausgewogener Haushalt";
  if (scores.sustainability >= 75 && scores.health >= 75 && scores.risk >= 75 && scores.uvi >= 65) return "Zukunftsorientierter Haushalt";
  if (highest.score < 75) return "Ausgewogener Haushalt";
  if (highest.id === "uvi") return "Effizienter Optimierer";
  if (highest.id === "health") return "Stabiler Haushalt";
  if (highest.id === "sustainability") return "Nachhaltiger Haushalt";
  return "Ausgewogener Haushalt";
}

export function getDnaDescription(profile: DnaProfile): string {
  const descriptions: Record<DnaProfile, string> = {
    "Effizienter Optimierer": "Die Effizienz erreicht im Vergleich der vier Bewertungen den höchsten Wert.",
    "Stabiler Haushalt": "Die Stabilitätsbewertung erreicht im Vergleich der vier Bewertungen den höchsten Wert.",
    "Nachhaltiger Haushalt": "Die Nachhaltigkeitsbewertung erreicht im Vergleich der vier Bewertungen den höchsten Wert.",
    "Zukunftsorientierter Haushalt": "Mehrere Bewertungen liegen im günstigen Bereich, insbesondere Nachhaltigkeit, Stabilität und Risikovorsorge.",
    "Risikohaushalt": "Die Risikobewertung oder der Durchschnitt der vier Bewertungen liegt unter 50 Punkten.",
    "Ausgewogener Haushalt": "Nach den internen Regeln wird kein spezielles Schwerpunktprofil zugeordnet.",
  };
  return descriptions[profile];
}

export function calculateHouseholdDna(scores: DnaScores) {
  const factors = ranked(scores);
  const score = Math.round(factors.reduce((sum, factor) => sum + factor.score, 0) / factors.length);
  const profile = getDnaProfile(scores);
  const strengths = getDnaStrengths(scores);
  const weaknesses = getDnaWeaknesses(scores);
  return {
    score, profile, description: getDnaDescription(profile), strengths, weaknesses,
    insights: [
      `Relativ höchster Bereich: ${strengths[0].label} (${strengths[0].score}/100).`,
      `Relativ größtes Optimierungspotenzial: ${weaknesses[0].label} (${weaknesses[0].score}/100).`,
    ],
  };
}

export function getHouseholdDna(input: UviInput, annualWaterM3: number, entries: readonly TimelineEntry[]) {
  const sustainability = getHouseholdSustainability(input, annualWaterM3, entries);
  return calculateHouseholdDna({
    uvi: sustainability.factors.uvi,
    health: sustainability.factors.health,
    risk: sustainability.factors.risk,
    sustainability: sustainability.score,
  });
}
