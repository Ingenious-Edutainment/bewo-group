import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    return nextResolve(specifier === "./uviEngine" ? "./uviEngine.ts" : specifier, context);
  },
});
const {
  simulateHousingCosts, simulateEnergyCosts, simulateWaterCosts,
  simulateHouseholdSize, simulateLivingSpace, calculateScenarioUvi,
  getScenarioExtremes, calculateHouseholdAssessment,
} = await import("../src/utils/uviScenarioEngine.ts");
const { calculateUviScore } = await import("../src/utils/uviEngine.ts");

const input = {
  area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250,
  annualWater: 390, annualTotal: 18240,
};
const baseline = { housing: 0, energy: 0, water: 0, people: 2, livingSpace: 0 };

test("positive and negative scenarios update scores and classes", () => {
  const original = calculateScenarioUvi(input, baseline).uvi;
  const positive = calculateScenarioUvi(input, { ...baseline, housing: -10 }).uvi;
  const negative = calculateScenarioUvi(input, { ...baseline, housing: 10 }).uvi;
  assert.deepEqual([original.score, original.grade], [60, "C"]);
  assert.deepEqual([positive.score, positive.grade], [70, "B"]);
  assert.deepEqual([negative.score, negative.grade], [50, "C"]);
  assert.ok(positive.score > original.score && negative.score < original.score);
});

test("all slider steps and person limits retain score and class consistency", () => {
  for (const factor of ["housing", "energy", "water", "livingSpace"]) {
    for (let percent = -30; percent <= 30; percent += 5) {
      const { input: changed, uvi } = calculateScenarioUvi(input, { ...baseline, [factor]: percent });
      assert.deepEqual(uvi, calculateUviScore(changed));
    }
  }
  for (const people of [1, 10]) {
    const result = calculateScenarioUvi(input, { ...baseline, people });
    assert.deepEqual(result.uvi, calculateUviScore(result.input));
  }
});

test("cost changes recalculate annual totals while keeping extra costs", () => {
  const withExtra = { ...input, annualTotal: input.annualTotal + 1200 };
  for (const [fn, key] of [
    [simulateHousingCosts, "annualHousing"],
    [simulateEnergyCosts, "annualEnergy"],
    [simulateWaterCosts, "annualWater"],
  ]) {
    const changed = fn(withExtra, -30);
    assert.equal(changed[key], withExtra[key] * 0.7);
    assert.equal(changed.annualTotal, withExtra.annualTotal + changed[key] - withExtra[key]);
  }
  const result = calculateScenarioUvi(withExtra, { ...baseline, housing: -10, energy: 20, water: 30 });
  assert.deepEqual(result.uvi, calculateUviScore(result.input));
  assert.equal(result.input.annualTotal - result.input.annualHousing - result.input.annualEnergy - result.input.annualWater, 1200);
});

test("area and person changes use the same costs and update thresholds", () => {
  assert.equal(simulateLivingSpace(input, -30).area, 56);
  assert.equal(simulateHouseholdSize(input, 4).people, 4);
  assert.equal(calculateScenarioUvi(input, { ...baseline, livingSpace: -30 }).uvi.score, 50);
  assert.equal(calculateScenarioUvi(input, { ...baseline, people: 4 }).uvi.score, 70);
  assert.equal(simulateHouseholdSize(input, 4).annualTotal, input.annualTotal);
});

test("best and worst independently compare selected changes with the baseline", () => {
  const result = getScenarioExtremes(input, { ...baseline, housing: 10, energy: -30, livingSpace: -30, people: 4 });
  assert.deepEqual(result.bestCase, { factor: "energy", score: 80, impact: 20 });
  assert.deepEqual(result.worstCase, { factor: "housing", score: 50, impact: -10 });
  assert.deepEqual(getScenarioExtremes(input, baseline), { bestCase: null, worstCase: null });
  const neutral = getScenarioExtremes(input, { ...baseline, water: 5 });
  assert.equal(neutral.bestCase, null);
  assert.equal(neutral.worstCase, null);
});

test("household traffic light uses dashboard thresholds for simulated values", () => {
  assert.deepEqual(calculateHouseholdAssessment(input), { score: 73, grade: "yellow" });
  const changed = simulateHousingCosts(input, -30);
  assert.deepEqual(calculateHouseholdAssessment(changed), { score: 87, grade: "green" });
  assert.deepEqual(calculateHouseholdAssessment({ ...input, annualTotal: 40000, annualEnergy: 8000, annualWater: 1000 }), { score: 20, grade: "red" });
});

test("rejects invalid scenario values and leaves original inputs unchanged", () => {
  const original = { ...input };
  for (const value of [-35, 35, 3, NaN, Infinity]) {
    assert.throws(() => simulateHousingCosts(input, value), RangeError);
    assert.throws(() => simulateLivingSpace(input, value), RangeError);
  }
  for (const value of [0, 11, 1.5, NaN]) {
    assert.throws(() => simulateHouseholdSize(input, value), RangeError);
  }
  assert.throws(() => calculateScenarioUvi({ ...input, area: 0 }, baseline), RangeError);
  assert.deepEqual(input, original);
});
