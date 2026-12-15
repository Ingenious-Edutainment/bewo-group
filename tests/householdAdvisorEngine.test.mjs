import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { calculateAdvisorScore, generateAdvisorRecommendations, generatePriorityActions, generateExpectedBenefits, getHouseholdAdvisor } = await import("../src/utils/householdAdvisorEngine.ts");
const { getHouseholdSustainability } = await import("../src/utils/householdSustainabilityEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 100, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("advisor score weights five validated values equally", () => {
  const scores = { uvi: 10, health: 20, risk: 30, sustainability: 40, dna: 25 };
  assert.equal(calculateAdvisorScore(scores), 25);
  for (const value of [-1, 101, 2.5, NaN, Infinity, undefined]) {
    assert.throws(() => calculateAdvisorScore({ ...scores, dna: value }), RangeError);
  }
});

test("recommendations cover categories, prioritize and limit without changing input", () => {
  const sustainability = getHouseholdSustainability(bad, 200, generateTimelineEntries(bad));
  const recommendations = generateAdvisorRecommendations(bad, sustainability);
  assert.deepEqual(recommendations.map((item) => item.category), ["Energie", "Wasser", "Kosten", "Datenqualität", "Smart-Meter-Readiness", "Nachhaltigkeit"]);
  const before = structuredClone(recommendations);
  const actions = generatePriorityActions(recommendations);
  assert.deepEqual(recommendations, before);
  assert.equal(actions.length, 5);
  assert.deepEqual(actions.map((item) => item.priority), ["hoch", "hoch", "hoch", "hoch", "mittel"]);
  assert.deepEqual(generateExpectedBenefits(actions), actions.map((item) => item.benefit));
  assert.ok(actions.every((item) => item.action && item.basis && item.benefit));
  assert.equal(recommendations.find((item) => item.category === "Smart-Meter-Readiness").priority, "niedrig");
});

test("priority thresholds and quality levels follow the documented rules", () => {
  const sustainability = getHouseholdSustainability(good, 30, []);
  for (const [score, expected] of [[0, "hoch"], [49, "hoch"], [50, "mittel"], [79, "mittel"], [80, "niedrig"], [100, "niedrig"]]) {
    const result = generateAdvisorRecommendations(good, { ...sustainability, score, factors: { ...sustainability.factors, energy: score } });
    assert.equal(result.find((item) => item.category === "Energie").priority, expected);
    assert.equal(result.find((item) => item.category === "Nachhaltigkeit").priority, expected);
  }
  for (const [quality, expected] of [["no-data", "mittel"], ["partial", "mittel"], ["complete", "niedrig"]]) {
    const result = generateAdvisorRecommendations(good, { ...sustainability, quality });
    assert.equal(result.find((item) => item.category === "Datenqualität").priority, expected);
  }
  assert.throws(() => generateAdvisorRecommendations(good, { ...sustainability, quality: "invalid" }), RangeError);
});

test("good and bad results match report and prepared fields do not fabricate data", () => {
  const positive = getHouseholdAdvisor(good, 30, generateTimelineEntries(good));
  const negative = getHouseholdAdvisor(bad, 200, generateTimelineEntries(bad));
  assert.ok(positive.score > negative.score);
  assert.ok(positive.actions.length >= 3 && negative.actions.length >= 3);
  assert.ok(negative.benefits.length >= 1);
  assert.throws(() => getHouseholdAdvisor({ ...good, area: 0 }, 30, []), RangeError);
  assert.throws(() => getHouseholdAdvisor(good, -1, []), RangeError);
  const report = generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z", 30);
  assert.deepEqual(report.reportData.advisor, positive);
  assert.equal(generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z").reportData.advisor, null);
  assert.ok(report.reportData.timeline.model.timelineEntries.every((entry) => entry.advisorTrend === null));
  for (const key of ["advisorScore", "advisorPriority", "advisorActions", "advisorBenefits"]) assert.equal(createDigitalTwinOverview(good).assessment[key], null);
});
