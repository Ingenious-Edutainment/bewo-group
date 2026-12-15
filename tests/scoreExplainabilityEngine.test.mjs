import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { getScoreExplainability, explainDna, explainHealth, explainRisk } = await import("../src/utils/scoreExplainabilityEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 100, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("scores and contributions are reconstructed with neutral data and demo history", () => {
  for (const [input, water] of [[good, 30], [bad, 200]]) {
    const entries = generateTimelineEntries(input);
    const explanations = getScoreExplainability(input, water, entries);
    const report = generateHouseholdReport(input, controls, "2026-11-30T12:00:00Z", water);
    assert.deepEqual(explanations.map((item) => item.score), [report.reportData.uvi.score, report.reportData.health.score, report.reportData.risk.score, report.reportData.sustainability.score, report.reportData.dna.score]);
    assert.deepEqual(report.reportData.explainability, explanations);
    for (const item of explanations) {
      assert.equal(Math.round(50 + item.drivers.reduce((sum, driver) => sum + driver.contribution, 0) + 1e-10), item.score);
      assert.ok(item.drivers.every((driver) => driver.direction === (driver.points > 50 ? "positiv" : driver.points < 50 ? "negativ" : "neutral")));
    }
    for (const explain of [explainHealth, explainRisk]) {
      const drivers = explain(input, entries, "no-data").drivers;
      assert.equal(drivers.find((driver) => driver.id === "trend").direction, "neutral");
      assert.equal(drivers.find((driver) => driver.id === "quality").direction, "neutral");
    }
  }
  assert.ok(getScoreExplainability(good, 30, []).some((item) => item.drivers.some((driver) => driver.direction === "positiv")));
  assert.ok(getScoreExplainability(bad, 200, []).some((item) => item.drivers.some((driver) => driver.direction === "negativ")));
});

test("DNA explains actual precedence and ties", () => {
  assert.match(explainDna({ uvi: 100, health: 100, risk: 49, sustainability: 100 }).profileReason, /Risikohaushalt.*unter 50/);
  assert.match(explainDna({ uvi: 65, health: 75, risk: 75, sustainability: 90 }).profileReason, /Zukunftsorientierter.*mindestens 75/);
  assert.match(explainDna({ uvi: 80, health: 85, risk: 80, sustainability: 80 }).profileReason, /Ausgewogener.*Abstand/);
  assert.match(explainDna({ uvi: 80, health: 80, risk: 60, sustainability: 60 }).profileReason, /Effizienter Optimierer.*UVI/);
});

test("validation and prepared fields do not fabricate values", () => {
  assert.throws(() => getScoreExplainability({ ...good, area: 0 }, 30, []), RangeError);
  assert.throws(() => getScoreExplainability(good, -1, []), RangeError);
  assert.equal(generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z").reportData.explainability, null);
  assert.ok(generateTimelineEntries(good).every((entry) => entry.scoreChanges === null && entry.scoreReasons === null));
  for (const key of ["scoreDrivers", "positiveDrivers", "negativeDrivers", "neutralDrivers"]) assert.equal(createDigitalTwinOverview(good).assessment[key], null);
});
