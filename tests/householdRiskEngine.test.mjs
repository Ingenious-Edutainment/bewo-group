import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { calculateRiskScore, calculateRiskLevel, calculateRiskDrivers, calculateRiskInsights, getHouseholdRisk } = await import("../src/utils/householdRiskEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("risk levels classify all boundaries and reject invalid scores", () => {
  for (const [score, level] of [[0,"E"],[34,"E"],[35,"D"],[49,"D"],[50,"C"],[64,"C"],[65,"B"],[79,"B"],[80,"A"],[89,"A"],[90,"A+"],[100,"A+"]]) assert.equal(calculateRiskLevel(score), level);
  for (const value of [-1, 101, 2.5, NaN, Infinity]) assert.throws(() => calculateRiskLevel(value), RangeError);
});

test("good and bad households satisfy score thresholds and drivers are ranked", () => {
  const goodRisk = getHouseholdRisk(good, generateTimelineEntries(good));
  const badRisk = getHouseholdRisk(bad, generateTimelineEntries(bad));
  assert.ok(goodRisk.score > 80);
  assert.ok(badRisk.score < 50);
  assert.ok(goodRisk.drivers.length >= 1);
  assert.ok(badRisk.drivers.length <= 5 && badRisk.drivers.length > 0);
  assert.ok(badRisk.drivers.every((driver, i, all) => i === 0 || all[i - 1].points <= driver.points));
  assert.ok(goodRisk.drivers.some((driver) => driver.category === "data"));
  assert.match(goodRisk.insights.join(" "), /Unsicherheit/);
  assert.equal(goodRisk.trend, null);
});

test("trend and quality use real inputs and exclude generated history", () => {
  const demo = generateTimelineEntries(good).slice(-2);
  const real = demo.map((entry) => ({ ...entry, source: "manual" }));
  const worse = calculateRiskScore(good, [{ ...real[0], uvi: 70 }, { ...real[1], uvi: 60 }], "partial");
  assert.equal(worse.factors.trend, 0);
  assert.equal(worse.factors.quality, 75);
  assert.ok(calculateRiskDrivers(worse).some((driver) => driver.id === "trend"));
  assert.ok(calculateRiskInsights(worse, calculateRiskDrivers(worse)).length > 0);
  assert.equal(calculateRiskScore(good, demo, "no-data").trend, null);
  assert.equal(calculateRiskScore(good, [{ ...real[0], source: "generated" }, real[1]], "complete").trend, null);
});

test("report matches dashboard engine and future fields have no fabricated history", () => {
  const report = generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z");
  assert.deepEqual(report.reportData.risk, getHouseholdRisk(good, report.reportData.timeline.model.timelineEntries));
  assert.ok(report.reportData.timeline.model.timelineEntries.every((entry) => entry.riskScore === null && entry.riskTrend === null && entry.riskDrivers === null));
  assert.equal(createDigitalTwinOverview(good).assessment.riskProfile, null);
  assert.equal(createDigitalTwinOverview(good).assessment.riskLevel, null);
  assert.equal(createDigitalTwinOverview(good).assessment.riskCategory, null);
  assert.throws(() => calculateRiskScore({ ...good, area: 0 }, [], "no-data"), RangeError);
  assert.throws(() => calculateRiskScore(good, [], "invalid"), RangeError);
});
