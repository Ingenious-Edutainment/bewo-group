import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { calculateHouseholdDna, getHouseholdDna, getDnaProfile, getDnaStrengths, getDnaWeaknesses } = await import("../src/utils/householdDnaEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 100, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("scores are equally weighted, ranked deterministically and not presented as absolute strengths", () => {
  const scores = { uvi: 10, health: 20, risk: 30, sustainability: 40 };
  const dna = calculateHouseholdDna(scores);
  assert.equal(dna.score, 25);
  assert.deepEqual(dna.strengths.map((item) => item.score), [40, 30, 20]);
  assert.deepEqual(dna.weaknesses.map((item) => item.score), [10, 20, 30]);
  assert.equal(dna.insights.length, 2);
  const tied = { uvi: 70, health: 70, risk: 70, sustainability: 70 };
  assert.deepEqual(getDnaStrengths(tied).map((item) => item.id), ["uvi", "health", "risk"]);
  assert.deepEqual(getDnaWeaknesses(tied).map((item) => item.id), ["uvi", "health", "risk"]);
  for (const value of [-1, 101, 2.5, NaN, Infinity]) assert.throws(() => calculateHouseholdDna({ ...scores, uvi: value }), RangeError);
});

test("all six archetypes and threshold precedence are reachable", () => {
  const cases = [
    [{ uvi: 90, health: 65, risk: 65, sustainability: 60 }, "Effizienter Optimierer"],
    [{ uvi: 60, health: 90, risk: 65, sustainability: 65 }, "Stabiler Haushalt"],
    [{ uvi: 60, health: 65, risk: 65, sustainability: 90 }, "Nachhaltiger Haushalt"],
    [{ uvi: 65, health: 75, risk: 75, sustainability: 90 }, "Zukunftsorientierter Haushalt"],
    [{ uvi: 90, health: 90, risk: 49, sustainability: 90 }, "Risikohaushalt"],
    [{ uvi: 70, health: 75, risk: 80, sustainability: 75 }, "Ausgewogener Haushalt"],
    [{ uvi: 49, health: 49, risk: 50, sustainability: 49 }, "Risikohaushalt"],
  ];
  for (const [scores, profile] of cases) assert.equal(getDnaProfile(scores), profile);
});

test("real engines, report and future placeholders agree", () => {
  const positive = getHouseholdDna(good, 30, generateTimelineEntries(good));
  const negative = getHouseholdDna(bad, 200, generateTimelineEntries(bad));
  assert.notEqual(positive.profile, "Risikohaushalt");
  assert.equal(negative.profile, "Risikohaushalt");
  assert.equal(positive.strengths.length, 3);
  assert.equal(negative.weaknesses.length, 3);
  assert.throws(() => getHouseholdDna({ ...good, area: 0 }, 30, []), RangeError);
  assert.throws(() => getHouseholdDna(good, -1, []), RangeError);
  const report = generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z", 30);
  assert.deepEqual(report.reportData.dna, positive);
  assert.equal(generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z").reportData.dna, null);
  assert.ok(report.reportData.timeline.model.timelineEntries.every((entry) => entry.dnaTrend === null));
  for (const key of ["dnaScore", "dnaProfile", "dnaStrengths", "dnaWeaknesses"]) assert.equal(createDigitalTwinOverview(good).assessment[key], null);
});
