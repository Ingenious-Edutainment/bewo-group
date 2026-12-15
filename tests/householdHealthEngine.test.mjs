import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { calculateHealthScore, calculateHealthGrade, calculateHealthInsights, getHouseholdHealth } = await import("../src/utils/householdHealthEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("classifies every health grade boundary and rejects invalid scores", () => {
  for (const [score, grade] of [[0,"E"],[34,"E"],[35,"D"],[49,"D"],[50,"C"],[64,"C"],[65,"B"],[79,"B"],[80,"A"],[89,"A"],[90,"A+"],[100,"A+"]]) assert.equal(calculateHealthGrade(score), grade);
  for (const score of [-1, 101, 0.1, NaN, Infinity]) assert.throws(() => calculateHealthGrade(score), RangeError);
});

test("good and bad households satisfy thresholds without mistaking generated history for facts", () => {
  const goodResult = getHouseholdHealth(good, generateTimelineEntries(good));
  const badResult = getHouseholdHealth(bad, generateTimelineEntries(bad));
  assert.ok(goodResult.score > 80);
  assert.ok(badResult.score < 50);
  assert.equal(goodResult.trend, null);
  assert.equal(goodResult.factors.trend, 50);
  assert.equal(goodResult.factors.quality, 50);
  assert.match(goodResult.insights.join(" "), /Kein realer Verlauf/);
  assert.ok(generateTimelineEntries(good).every((entry) => entry.healthScore === null));
});

test("uses real trend and quality when supplied, never mixed demo trend", () => {
  const entries = generateTimelineEntries(good).slice(-2).map((entry) => ({ ...entry, source: "manual" }));
  for (const [previous, current, expected, points] of [[50,60,"steigend",100],[60,50,"fallend",0],[60,60,"stabil",50]]) {
    const pair = [{ ...entries[0], uvi: previous }, { ...entries[1], uvi: current }];
    const health = calculateHealthScore(good, pair, "partial");
    assert.equal(health.trend, expected);
    assert.equal(health.factors.trend, points);
    assert.equal(health.factors.quality, 75);
    assert.ok(calculateHealthInsights(health).length > 0);
  }
  assert.equal(calculateHealthScore(good, [{ ...entries[0], source: "generated" }, entries[1]], "complete").trend, null);
  assert.equal(calculateHealthScore(good, [], "complete").factors.quality, 100);
});

test("report uses same score and rejects invalid inputs", () => {
  const report = generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z");
  assert.deepEqual(report.reportData.health, getHouseholdHealth(good, report.reportData.timeline.model.timelineEntries));
  assert.throws(() => calculateHealthScore({ ...good, area: 0 }, [], "no-data"), RangeError);
  assert.throws(() => calculateHealthScore(good, [], "invalid"), RangeError);
});
