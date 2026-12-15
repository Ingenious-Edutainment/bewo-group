import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { calculateSustainabilityScore, calculateSustainabilityGrade, getHouseholdSustainability } = await import("../src/utils/householdSustainabilityEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 100, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("classifies all grade boundaries and rejects invalid scores", () => {
  for (const [score, grade] of [[0,"E"],[34,"E"],[35,"D"],[49,"D"],[50,"C"],[64,"C"],[65,"B"],[79,"B"],[80,"A"],[89,"A"],[90,"A+"],[100,"A+"]]) assert.equal(calculateSustainabilityGrade(score), grade);
  for (const value of [-1, 101, 2.5, NaN, Infinity]) assert.throws(() => calculateSustainabilityGrade(value), RangeError);
});

test("good and bad households satisfy score thresholds with actual water consumption", () => {
  const positive = getHouseholdSustainability(good, 30, generateTimelineEntries(good));
  const negative = getHouseholdSustainability(bad, 200, generateTimelineEntries(bad));
  assert.ok(positive.score > 80);
  assert.ok(negative.score < 50);
  assert.equal(positive.factors.water, 100);
  assert.equal(negative.factors.water, 0);
  assert.ok(negative.opportunities.length >= 1);
  assert.ok(positive.insights.length >= 1);
  assert.match(positive.insights.join(" "), /nicht verbunden/);
});

test("exact water, area and energy thresholds and invalid values", () => {
  const base = { ...good, area: 160, annualEnergy: 8000, annualTotal: 14120 };
  const result = calculateSustainabilityScore(base, 160, [], "no-data");
  assert.deepEqual([result.factors.energy, result.factors.water, result.factors.area], [100, 100, 100]);
  const upper = calculateSustainabilityScore({ ...base, area: 240, annualEnergy: 21600, annualTotal: 27720 }, 200, [], "no-data");
  assert.deepEqual([upper.factors.energy, upper.factors.water, upper.factors.area], [50, 50, 50]);
  for (const water of [-1, NaN, Infinity]) assert.throws(() => calculateSustainabilityScore(good, water, [], "no-data"), RangeError);
  assert.throws(() => calculateSustainabilityScore({ ...good, area: 0 }, 30, [], "no-data"), RangeError);
  assert.throws(() => calculateSustainabilityScore(good, 30, [], "invalid"), RangeError);
});

test("report uses the same water value and future fields do not fabricate observations", () => {
  const report = generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z", 30);
  assert.deepEqual(report.reportData.sustainability, getHouseholdSustainability(good, 30, report.reportData.timeline.model.timelineEntries));
  assert.equal(generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z").reportData.sustainability, null);
  assert.ok(report.reportData.timeline.model.timelineEntries.every((entry) => entry.sustainabilityTrend === null));
  for (const key of ["sustainabilityScore", "sustainabilityGrade", "futureReadiness", "resourceEfficiency"]) assert.equal(createDigitalTwinOverview(good).assessment[key], null);
});
