import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { generateStrategyProfile, generateStrategySummary, generateStrategyGoals, generateStrategyRoadmap, getHouseholdStrategy } = await import("../src/utils/householdStrategyEngine.ts");
const { getHouseholdAdvisor } = await import("../src/utils/householdAdvisorEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 100, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("all strategy profiles, boundaries, and tie precedence", () => {
  const cases = [
    [{ uvi: 40, health: 70, risk: 70, sustainability: 70 }, "no-data", "Effizienz zuerst"],
    [{ uvi: 70, health: 40, risk: 70, sustainability: 70 }, "no-data", "Stabilität zuerst"],
    [{ uvi: 30, health: 70, risk: 49, sustainability: 70 }, "no-data", "Risiken senken"],
    [{ uvi: 70, health: 70, risk: 70, sustainability: 40 }, "no-data", "Nachhaltigkeit verbessern"],
    [{ uvi: 65, health: 65, risk: 65, sustainability: 65 }, "no-data", "Ausgewogene Optimierung"],
    [{ uvi: 80, health: 80, risk: 80, sustainability: 80 }, "partial", "Digitale Vorbereitung"],
    [{ uvi: 80, health: 80, risk: 80, sustainability: 80 }, "complete", "Ausgewogene Optimierung"],
    [{ uvi: 50, health: 50, risk: 50, sustainability: 50 }, "no-data", "Risiken senken"],
  ];
  for (const [scores, quality, expected] of cases) {
    const profile = generateStrategyProfile(scores, quality);
    assert.equal(profile, expected);
    assert.ok(generateStrategySummary(profile));
    assert.match(generateStrategyGoals(profile), /12 Monaten/);
  }
  for (const value of [-1, 101, 2.5, NaN, Infinity]) assert.throws(() => generateStrategyProfile({ uvi: value, health: 80, risk: 80, sustainability: 80 }, "no-data"), RangeError);
  assert.throws(() => generateStrategyProfile({ uvi: 80, health: 80, risk: 80, sustainability: 80 }, "bad"), RangeError);
  assert.throws(() => generateStrategyRoadmap([]), RangeError);
});

test("strategy uses prioritized advice and distinguishes risks from possible uncertainties", () => {
  for (const [input, water] of [[good, 30], [bad, 200]]) {
    const entries = generateTimelineEntries(input);
    const strategy = getHouseholdStrategy(input, water, entries);
    const advisor = getHouseholdAdvisor(input, water, entries);
    assert.deepEqual(strategy.roadmap.map((step) => step.timeframe), ["Kurzfristig", "Mittelfristig", "Langfristig"]);
    assert.deepEqual(strategy.roadmap.map((step) => step.action), advisor.actions.slice(0, 3).map((action) => action.action));
    assert.equal(strategy.opportunities.length, 5);
    assert.ok(strategy.risks.length >= 3 && strategy.risks.length <= 5);
    assert.equal(strategy.context.advisorScore, advisor.score);
    assert.ok(!Object.hasOwn(strategy, "score"));
  }
  assert.equal(getHouseholdStrategy(bad, 200, generateTimelineEntries(bad)).profile, "Risiken senken");
  assert.throws(() => getHouseholdStrategy({ ...good, area: 0 }, 30, []), RangeError);
  assert.throws(() => getHouseholdStrategy(good, -1, []), RangeError);
});

test("report matches strategy, missing water and future placeholders remain empty", () => {
  const report = generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z", 30);
  assert.deepEqual(report.reportData.strategy, getHouseholdStrategy(good, 30, report.reportData.timeline.model.timelineEntries));
  assert.equal(generateHouseholdReport(good, controls, "2026-11-30T12:00:00Z").reportData.strategy, null);
  assert.ok(report.reportData.timeline.model.timelineEntries.every((entry) => entry.strategyTrend === null));
  for (const key of ["strategyProfile", "strategyGoals", "strategyRoadmap", "strategyOpportunities", "strategyRisks"]) assert.equal(createDigitalTwinOverview(good).assessment[key], null);
});
