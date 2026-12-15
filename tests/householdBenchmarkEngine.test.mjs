import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { calculateBenchmark, classifyBenchmark, generateBenchmarkInsights, getHouseholdBenchmark, benchmarkTransparencyNotice } = await import("../src/utils/householdBenchmarkEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("internal classes have explicit, validated thresholds", () => {
  for (const [score, expected] of [[0,"Deutlich verbesserungsfähig"],[9,"Deutlich verbesserungsfähig"],[10,"Verbesserungsfähig"],[49,"Verbesserungsfähig"],[50,"Durchschnittlich"],[74,"Durchschnittlich"],[75,"Überdurchschnittlich"],[89,"Überdurchschnittlich"],[90,"Spitzenklasse"],[100,"Spitzenklasse"]]) {
    assert.equal(classifyBenchmark(score), expected);
  }
  for (const value of [-1, 101, 1.5, NaN, Infinity]) assert.throws(() => classifyBenchmark(value), RangeError);
  assert.throws(() => calculateBenchmark({ uvi: 10, health: 20, risk: 30, sustainability: 40, dna: 101 }), RangeError);
});

test("good and poor households map to BEWO internal references, never population claims", () => {
  const positive = getHouseholdBenchmark(good, 30, generateTimelineEntries(good));
  const negative = getHouseholdBenchmark(bad, 200, generateTimelineEntries(bad));
  assert.ok(["Überdurchschnittlich", "Spitzenklasse"].includes(positive.benchmarkClass));
  assert.equal(negative.benchmarkClass, "Verbesserungsfähig");
  assert.equal(positive.strengths.length, 3);
  assert.equal(positive.potentials.length, 3);
  assert.equal(negative.strengths.length, 3);
  assert.equal(negative.potentials.length, 3);
  assert.equal(new Set(positive.strengths.map((item) => item.id)).size, 3);
  assert.equal(new Set(positive.potentials.map((item) => item.id)).size, 3);
  assert.ok(generateBenchmarkInsights(positive).length >= 3);
  assert.match(benchmarkTransparencyNotice, /keinen Vergleich mit einer realen Bevölkerungsgruppe/);
});

test("report and unpopulated future fields stay consistent", () => {
  const benchmark = getHouseholdBenchmark(good, 30, generateTimelineEntries(good));
  const report = generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z", 30);
  assert.deepEqual(report.reportData.benchmark, benchmark);
  assert.equal(generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z").reportData.benchmark, null);
  assert.ok(generateTimelineEntries(good).every((entry) => entry.benchmarkTrend === null));
  for (const key of ["benchmarkClass", "benchmarkStrengths", "benchmarkPotentials", "benchmarkInsights"]) assert.equal(createDigitalTwinOverview(good).assessment[key], null);
  assert.throws(() => getHouseholdBenchmark({ ...good, area: 0 }, 30, []), RangeError);
  assert.throws(() => getHouseholdBenchmark(good, -1, []), RangeError);
});
