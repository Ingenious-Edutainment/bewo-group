export type UviGrade = "A" | "B" | "C" | "D" | "E";

export type UviInput = {
  area: number;
  people: number;
  annualHousing: number;
  annualEnergy: number;
  annualWater: number;
  annualTotal: number;
};

export type UviResult = {
  score: number;
  grade: UviGrade;
  bewoIndex: number;
  housingScore: number;
  energyScore: number;
  waterScore: number;
};

export type UviFactor = {
  id: "housing" | "person" | "energy" | "water" | "total";
  label: string;
  value: number;
  unit: string;
  lower: number;
  upper: number;
  score: number;
};

export type UviRecommendation = {
  id: "housing" | "energy" | "water";
  label: string;
  action: string;
  annualReduction: number;
  resultingScore: number;
  points: number;
};

export type UviActionCategory = "housing" | "energy" | "water";
export type UviReductionPercent = 5 | 10 | 15;

export type UviAction = {
  category: UviActionCategory;
  percent: UviReductionPercent;
  title: string;
  annualReduction: number;
  points: number;
  resultingScore: number;
};

export type UviMilestones = {
  currentGrade: UviGrade;
  nextGrade: UviGrade | null;
  pointsToNext: number | null;
  pointsToA: number;
};

const actionCategories = [
  { category: "housing", key: "annualHousing", title: "Wohnkosten überprüfen" },
  { category: "energy", key: "annualEnergy", title: "Energiekosten optimieren" },
  { category: "water", key: "annualWater", title: "Wasserkosten prüfen" },
] as const;

const reductionPercents = [5, 10, 15] as const;
const gradeMinimums: Record<UviGrade, number> = {
  E: 0,
  D: 35,
  C: 50,
  B: 65,
  A: 80,
};
const nextGrades: Record<UviGrade, UviGrade | null> = {
  E: "D",
  D: "C",
  C: "B",
  B: "A",
  A: null,
};

function thresholdScore(value: number, lower: number, upper: number): number {
  return value <= lower ? 100 : value <= upper ? 50 : 0;
}

function getFactors(input: UviInput): UviFactor[] {
  const { area, people, annualHousing, annualEnergy, annualWater, annualTotal } =
    input;
  const definitions = [
    { id: "housing", label: "Wohnkosten pro m²", value: annualHousing / area, unit: "€/m² pro Jahr", lower: 200, upper: 350 },
    { id: "person", label: "Kosten pro Person", value: annualTotal / 12 / people, unit: "€ pro Monat", lower: 250, upper: 500 },
    { id: "energy", label: "Energiekostenanteil", value: annualEnergy / annualTotal * 100, unit: "%", lower: 10, upper: 20 },
    { id: "water", label: "Wasserkostenanteil", value: annualWater / annualTotal * 100, unit: "%", lower: 3, upper: 7 },
    { id: "total", label: "Gesamtkosten pro Monat", value: annualTotal / 12, unit: "€ pro Monat", lower: 1500, upper: 3000 },
  ] satisfies Omit<UviFactor, "score">[];
  return definitions.map((factor) => ({
    ...factor,
    score:
      factor.id === "energy"
        ? thresholdScore(annualEnergy / annualTotal, 0.1, 0.2)
        : factor.id === "water"
          ? thresholdScore(annualWater / annualTotal, 0.03, 0.07)
          : thresholdScore(factor.value, factor.lower, factor.upper),
  }));
}

export function calculateUviGrade(score: number): UviGrade {
  if (!Number.isInteger(score) || score < 0 || score > 100) {
    throw new RangeError("Der UVI-Score muss eine ganze Zahl von 0 bis 100 sein.");
  }
  if (score >= 80) return "A";
  if (score >= 65) return "B";
  if (score >= 50) return "C";
  if (score >= 35) return "D";
  return "E";
}

export function calculateUviScore(input: UviInput): UviResult {
  const { area, people, annualHousing, annualEnergy, annualWater, annualTotal } =
    input;
  if (
    !Number.isFinite(area) ||
    area <= 0 ||
    !Number.isSafeInteger(people) ||
    people <= 0 ||
    ![annualHousing, annualEnergy, annualWater, annualTotal].every(
      (value) => Number.isFinite(value) && value >= 0,
    ) ||
    annualTotal <= 0 ||
    annualHousing + annualEnergy + annualWater > annualTotal + 1e-8
  ) {
    throw new RangeError("Die Angaben für den UVI sind ungültig oder unvollständig.");
  }

  const factors = getFactors(input);
  const [housing, person, energy, water, burden] = factors;
  const housingScore = housing.score;
  const personScore = person.score;
  const energyScore = energy.score;
  const waterScore = water.score;
  const burdenScore = burden.score;
  const score = Math.round(
    (housingScore + personScore + energyScore + waterScore + burdenScore) / 5,
  );

  return {
    score,
    grade: calculateUviGrade(score),
    bewoIndex: score,
    housingScore,
    energyScore,
    waterScore,
  };
}

export function getStrongestPositiveFactor(input: UviInput): UviFactor | null {
  calculateUviScore(input);
  const factors = getFactors(input);
  const best = factors.reduce((current, factor) =>
    factor.score > current.score ? factor : current,
  );
  return best.score === 100 ? best : null;
}

export function getUviFactors(input: UviInput): UviFactor[] {
  calculateUviScore(input);
  return getFactors(input);
}

export function getStrongestNegativeFactor(input: UviInput): UviFactor | null {
  calculateUviScore(input);
  const factors = getFactors(input);
  const worst = factors.reduce((current, factor) =>
    factor.score < current.score ? factor : current,
  );
  return worst.score < 100 ? worst : null;
}

export function getUviRecommendations(input: UviInput): UviRecommendation[] {
  const current = calculateUviScore(input);
  const scenarios = [
    {
      id: "housing",
      label: "Wohnkosten",
      action: "Wohn- und Nebenkosten auf mögliche Einsparungen prüfen.",
      amount: input.annualHousing,
      key: "annualHousing",
    },
    {
      id: "energy",
      label: "Energiekosten",
      action: "Strom- und Heizverbrauch sowie Tarife auf Einsparmöglichkeiten prüfen.",
      amount: input.annualEnergy,
      key: "annualEnergy",
    },
    {
      id: "water",
      label: "Wasserkosten",
      action: "Wasserverbrauch und Gebühren auf Einsparmöglichkeiten prüfen.",
      amount: input.annualWater,
      key: "annualWater",
    },
  ] as const;

  return scenarios.flatMap(({ id, label, action, amount, key }) => {
    const annualReduction = amount * 0.1;
    if (annualReduction <= 0 || input.annualTotal - annualReduction <= 0) {
      return [];
    }
    const result = calculateUviScore({
      ...input,
      [key]: amount - annualReduction,
      annualTotal: input.annualTotal - annualReduction,
    });
    const points = result.score - current.score;
    return points > 0
      ? [{ id, label, action, annualReduction, resultingScore: result.score, points }]
      : [];
  }).sort((a, b) => b.points - a.points || b.annualReduction - a.annualReduction);
}

export function getImprovementPotential(input: UviInput): UviRecommendation | null {
  return getUviRecommendations(input)[0] ?? null;
}

export function calculateProjectedUvi(
  input: UviInput,
  actions: ReadonlyArray<Pick<UviAction, "category" | "percent">>,
): UviResult {
  calculateUviScore(input);
  const projected = { ...input };
  const used = new Set<UviActionCategory>();
  for (const action of actions) {
    const category = actionCategories.find(
      (item) => item.category === action.category,
    );
    if (
      !category ||
      used.has(action.category) ||
      !reductionPercents.some((percent) => percent === action.percent)
    ) {
      throw new RangeError("Ungültiges oder mehrfach ausgewähltes UVI-Szenario.");
    }
    used.add(action.category);
    const reduction = input[category.key] * (action.percent / 100);
    projected[category.key] = input[category.key] - reduction;
    projected.annualTotal -= reduction;
  }
  return calculateUviScore(projected);
}

function getActionScenarios(
  input: UviInput,
  selected: UviAction[],
): UviAction[] {
  const previousScore = calculateProjectedUvi(input, selected).score;
  return actionCategories.flatMap(({ category, key, title }) => {
    if (selected.some((action) => action.category === category) || input[key] === 0) {
      return [];
    }
    return reductionPercents.map((percent) => {
      const projected = calculateProjectedUvi(input, [
        ...selected,
        { category, percent },
      ]);
      return {
        category,
        percent,
        title,
        annualReduction: input[key] * (percent / 100),
        points: projected.score - previousScore,
        resultingScore: projected.score,
      };
    });
  });
}

export function createActionPlan(input: UviInput): UviAction[] {
  const actionPlan: UviAction[] = [];
  calculateUviScore(input);
  for (let step = 0; step < actionCategories.length; step++) {
    const candidates = getActionScenarios(input, actionPlan)
      .filter((action) => action.points > 0)
      .sort(
        (a, b) =>
          b.points - a.points ||
          a.percent - b.percent ||
          b.annualReduction - a.annualReduction,
      );
    if (candidates.length === 0) break;
    actionPlan.push(candidates[0]);
  }
  return actionPlan;
}

export function getQuickWins(input: UviInput): UviAction[] {
  calculateUviScore(input);
  const candidates = getActionScenarios(input, [])
    .filter((action) => action.points > 0)
    .sort(
      (a, b) =>
        b.points / b.percent - a.points / a.percent ||
        b.points - a.points ||
        a.percent - b.percent ||
        b.annualReduction - a.annualReduction,
    );
  const quickWins: UviAction[] = [];
  for (const candidate of candidates) {
    if (!quickWins.some((action) => action.category === candidate.category)) {
      quickWins.push(candidate);
    }
  }
  return quickWins.slice(0, 3);
}

export function createMilestones(score: number): UviMilestones {
  const currentGrade = calculateUviGrade(score);
  const nextGrade = nextGrades[currentGrade];
  return {
    currentGrade,
    nextGrade,
    pointsToNext: nextGrade === null ? null : gradeMinimums[nextGrade] - score,
    pointsToA: Math.max(0, gradeMinimums.A - score),
  };
}

export function calculateUviInsights(grade: UviGrade): string {
  const insights: Record<UviGrade, string> = {
    A: "Die Haushaltskosten liegen in einem sehr effizienten Bereich.",
    B: "Die Haushaltskosten wirken gut kontrolliert.",
    C: "Es bestehen einzelne Optimierungsmöglichkeiten.",
    D: "Mehrere Kostenbereiche sollten überprüft werden.",
    E: "Der Haushalt weist eine hohe Kostenbelastung auf.",
  };
  return insights[grade];
}
