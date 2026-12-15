import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateUviGrade,
  calculateUviInsights,
  calculateUviScore,
  calculateProjectedUvi,
  createActionPlan,
  createMilestones,
  getQuickWins,
  getImprovementPotential,
  getStrongestNegativeFactor,
  getStrongestPositiveFactor,
  getUviFactors,
  getUviRecommendations,
} from "../src/utils/uviEngine.ts";

test("classifies every UVI grade boundary", () => {
  for (const [score, grade] of [
    [0, "E"], [34, "E"], [35, "D"], [49, "D"], [50, "C"],
    [64, "C"], [65, "B"], [79, "B"], [80, "A"], [100, "A"],
  ]) {
    assert.equal(calculateUviGrade(score), grade);
    assert.ok(calculateUviInsights(grade).length > 0);
  }
  for (const score of [-1, 101, 79.5, NaN, Infinity]) {
    assert.throws(() => calculateUviGrade(score), RangeError);
  }
});

test("calculates five equally weighted criteria and exposes detail scores", () => {
  assert.deepEqual(
    calculateUviScore({
      area: 80,
      people: 2,
      annualHousing: 12000,
      annualEnergy: 1800,
      annualWater: 540,
      annualTotal: 18000,
    }),
    {
      score: 80,
      grade: "A",
      bewoIndex: 80,
      housingScore: 100,
      energyScore: 100,
      waterScore: 100,
    },
  );
  const lowest = calculateUviScore({
    area: 30,
    people: 1,
    annualHousing: 25000,
    annualEnergy: 12000,
    annualWater: 4800,
    annualTotal: 48000,
  });
  assert.equal(lowest.score, 0);
  assert.equal(lowest.grade, "E");
});

test("enforces input validity and rejects a zero or inconsistent total", () => {
  const input = {
    area: 80,
    people: 2,
    annualHousing: 12000,
    annualEnergy: 1800,
    annualWater: 540,
    annualTotal: 18000,
  };
  for (const invalid of [
    { ...input, area: 0 },
    { ...input, people: 1.5 },
    { ...input, people: Number.MAX_SAFE_INTEGER + 1 },
    { ...input, annualEnergy: -1 },
    { ...input, annualWater: Infinity },
    { ...input, annualTotal: 0 },
    { ...input, annualTotal: 14000 },
  ]) {
    assert.throws(() => calculateUviScore(invalid), RangeError);
  }
});

test("uses inclusive thresholds for housing, energy and water", () => {
  const input = {
    area: 50,
    people: 2,
    annualHousing: 10000,
    annualEnergy: 2000,
    annualWater: 600,
    annualTotal: 20000,
  };
  const atThreshold = calculateUviScore(input);
  assert.equal(atThreshold.housingScore, 100);
  assert.equal(atThreshold.energyScore, 100);
  assert.equal(atThreshold.waterScore, 100);

  const aboveThreshold = calculateUviScore({
    ...input,
    annualHousing: 10001,
    annualEnergy: 2001,
    annualWater: 601,
  });
  assert.equal(aboveThreshold.housingScore, 50);
  assert.equal(aboveThreshold.energyScore, 50);
  assert.equal(aboveThreshold.waterScore, 50);
});

test("includes personal and total-cost thresholds in the overall score", () => {
  const base = {
    area: 100,
    people: 6,
    annualHousing: 10000,
    annualEnergy: 1000,
    annualWater: 300,
    annualTotal: 18000,
  };
  assert.equal(calculateUviScore(base).score, 100);
  assert.equal(calculateUviScore({ ...base, people: 3 }).score, 90);
  assert.equal(calculateUviScore({ ...base, people: 1 }).score, 80);

  assert.equal(calculateUviScore({ ...base, people: 12, annualTotal: 18001 }).score, 90);
  assert.equal(calculateUviScore({ ...base, people: 13, annualTotal: 36001 }).score, 80);
});

test("identifies strongest factors and resolves ties in criterion order", () => {
  const input = {
    area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250,
    annualWater: 390, annualTotal: 18240,
  };
  assert.equal(getStrongestPositiveFactor(input).id, "housing");
  assert.equal(getStrongestNegativeFactor(input).id, "person");
  assert.deepEqual(getUviFactors(input).map(({ score }) => score), [100, 0, 50, 100, 50]);

  const high = {
    area: 100, people: 10, annualHousing: 1000, annualEnergy: 100,
    annualWater: 30, annualTotal: 12000,
  };
  assert.equal(getStrongestNegativeFactor(high), null);
  assert.equal(getStrongestPositiveFactor(high).id, "housing");
  const low = {
    area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000,
    annualWater: 4800, annualTotal: 48000,
  };
  assert.equal(getStrongestPositiveFactor(low), null);
  assert.equal(getStrongestNegativeFactor(low).id, "housing");
});

test("recalculates all criteria and class for the best 10 percent scenario", () => {
  const input = {
    area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250,
    annualWater: 390, annualTotal: 18240,
  };
  const recommendation = getImprovementPotential(input);
  assert.equal(calculateUviScore(input).grade, "C");
  assert.equal(recommendation.id, "housing");
  assert.equal(recommendation.annualReduction, 1560);
  assert.equal(recommendation.points, 10);
  assert.equal(recommendation.resultingScore, 70);
  assert.equal(calculateUviGrade(recommendation.resultingScore), "B");
  assert.deepEqual(getUviRecommendations(input), [recommendation]);
});

test("prioritizes actual point gains and then absolute annual savings", () => {
  const input = {
    area: 100, people: 2, annualHousing: 21000, annualEnergy: 2200,
    annualWater: 800, annualTotal: 25000,
  };
  const recommendations = getUviRecommendations(input);
  assert.deepEqual(recommendations.map(({ id }) => id), ["housing", "water"]);
  assert.deepEqual(recommendations.map(({ points }) => points), [10, 10]);
  assert.ok(recommendations[0].annualReduction > recommendations[1].annualReduction);
});

test("returns no improvement when a threshold is not crossed or all criteria are optimal", () => {
  const low = {
    area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000,
    annualWater: 4800, annualTotal: 48000,
  };
  assert.equal(getImprovementPotential(low), null);
  assert.deepEqual(getUviRecommendations(low), []);
  const high = {
    area: 100, people: 10, annualHousing: 1000, annualEnergy: 100,
    annualWater: 30, annualTotal: 12000,
  };
  assert.equal(calculateUviScore(high).score, 100);
  assert.equal(getImprovementPotential(high), null);
});

test("does not claim gains when changing a share worsens another criterion", () => {
  const input = {
    area: 50, people: 1, annualHousing: 10500, annualEnergy: 2000,
    annualWater: 500, annualTotal: 20000,
  };
  const baseline = calculateUviScore(input);
  const housingScenario = calculateUviScore({
    ...input,
    annualHousing: 9450,
    annualTotal: 18950,
  });
  assert.equal(housingScenario.housingScore, baseline.housingScore + 50);
  assert.equal(housingScenario.energyScore, baseline.energyScore - 50);
  assert.equal(housingScenario.score, baseline.score);
  assert.ok(!getUviRecommendations(input).some(({ id }) => id === "housing"));
  for (const recommendation of getUviRecommendations(input)) {
    const key = {
      housing: "annualHousing",
      energy: "annualEnergy",
      water: "annualWater",
    }[recommendation.id];
    const scenario = calculateUviScore({
      ...input,
      [key]: input[key] - recommendation.annualReduction,
      annualTotal: input.annualTotal - recommendation.annualReduction,
    });
    assert.equal(recommendation.points, scenario.score - baseline.score);
    assert.ok(recommendation.points > 0);
  }
});

test("projects all 5, 10 and 15 percent scenarios for every cost category", () => {
  const input = {
    area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250,
    annualWater: 390, annualTotal: 18240,
  };
  for (const [category, key] of [
    ["housing", "annualHousing"],
    ["energy", "annualEnergy"],
    ["water", "annualWater"],
  ]) {
    for (const percent of [5, 10, 15]) {
      const reduction = input[key] * percent / 100;
      const expected = calculateUviScore({
        ...input,
        [key]: input[key] - reduction,
        annualTotal: input.annualTotal - reduction,
      });
      assert.deepEqual(calculateProjectedUvi(input, [{ category, percent }]), expected);
    }
  }
  assert.throws(() => calculateProjectedUvi(input, [{ category: "water", percent: 20 }]), RangeError);
  assert.throws(() => calculateProjectedUvi(input, [
    { category: "energy", percent: 5 }, { category: "energy", percent: 10 },
  ]), RangeError);
  assert.throws(() => calculateProjectedUvi(input, [{ category: "unknown", percent: 5 }]), RangeError);
});

test("builds a sequential plan with recalculated marginal gains and class change", () => {
  const input = {
    area: 100, people: 2, annualHousing: 21000, annualEnergy: 2200,
    annualWater: 800, annualTotal: 25000,
  };
  const plan = createActionPlan(input);
  assert.deepEqual(plan.map(({ category, percent, points, resultingScore }) =>
    ({ category, percent, points, resultingScore })), [
    { category: "housing", percent: 5, points: 10, resultingScore: 60 },
    { category: "water", percent: 15, points: 10, resultingScore: 70 },
  ]);
  const projection = calculateProjectedUvi(input, plan);
  assert.equal(projection.score, 70);
  assert.equal(projection.grade, "B");
  assert.equal(projection.score - calculateUviScore(input).score,
    plan.reduce((sum, action) => sum + action.points, 0));
});

test("quick wins rank independent gains per percentage point without duplicate categories", () => {
  const input = {
    area: 100, people: 2, annualHousing: 21000, annualEnergy: 2200,
    annualWater: 800, annualTotal: 25000,
  };
  const wins = getQuickWins(input);
  assert.deepEqual(wins.map(({ category, percent, points }) =>
    ({ category, percent, points })), [
    { category: "housing", percent: 5, points: 10 },
    { category: "water", percent: 10, points: 10 },
  ]);
  assert.ok(wins.length <= 3);
  assert.equal(new Set(wins.map((win) => win.category)).size, wins.length);
  assert.ok(wins[0].points / wins[0].percent >= wins[1].points / wins[1].percent);
});

test("computes next-class and A milestones including already achieved A", () => {
  assert.deepEqual(createMilestones(60), {
    currentGrade: "C", nextGrade: "B", pointsToNext: 5, pointsToA: 20,
  });
  assert.deepEqual(createMilestones(79), {
    currentGrade: "B", nextGrade: "A", pointsToNext: 1, pointsToA: 1,
  });
  assert.deepEqual(createMilestones(80), {
    currentGrade: "A", nextGrade: null, pointsToNext: null, pointsToA: 0,
  });
  assert.throws(() => createMilestones(101), RangeError);
});

test("no-gain inputs return no actions and preserve the original projection", () => {
  const input = {
    area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000,
    annualWater: 4800, annualTotal: 48000,
  };
  assert.deepEqual(createActionPlan(input), []);
  assert.deepEqual(getQuickWins(input), []);
  assert.deepEqual(calculateProjectedUvi(input, []), calculateUviScore(input));
});
