import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});

const { calculateScenarioResults, generateScenario, generateScenarioInsights, scenarioLabLimitation } = await import("../src/utils/scenarioLabEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");

const input = { area: 100, people: 3, annualHousing: 12000, annualEnergy: 3500, annualWater: 500, annualTotal: 16000 };
const context = { electricityConsumption: 10000, heatingConsumption: 8000, energyType: "gas", waterConsumption: 120 };
const entries = generateTimelineEntries(input);
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("scenario sliders validate -50% to +50% and electricity/housing changes affect ratings", () => {
  for (const percent of [-50, -20, 0, 20, 50]) assert.equal(generateScenario("electricity", percent).percentChange, percent);
  for (const percent of [-55, 55, 2.5, NaN]) assert.throws(() => generateScenario("electricity", percent), RangeError);
  const electricity = calculateScenarioResults(input, 120, entries, context, generateScenario("electricity", -20));
  const housing = calculateScenarioResults(input, 120, entries, context, generateScenario("housing", 20));
  assert.equal(electricity.definition.title, "Stromverbrauch verändern");
  assert.ok(electricity.metrics.some((metric) => metric.difference !== 0));
  assert.ok(electricity.metrics.some((metric) => metric.status === "Verbessert"));
  assert.equal(housing.definition.percentChange, 20);
  assert.ok(housing.metrics.some((metric) => metric.status === "Verschlechtert"));
  assert.equal(electricity.metrics.length, 6);
});

test("smart-meter readiness is not presented as a score improvement without connected data", () => {
  const result = calculateScenarioResults(input, 120, entries, context, generateScenario("smart-meter-readiness", 50));
  assert.ok(result.metrics.every((metric) => metric.difference === 0));
  assert.ok(result.metrics.every((metric) => metric.status === "Neutral"));
  assert.match(result.insights.join(" "), /keine Messdaten verbunden/);
  assert.match(scenarioLabLimitation, /keine Prognosen/);
  assert.ok(generateScenarioInsights(result.metrics, result.definition).length >= 2);
});

test("report captures the active scenario; future twin and timeline fields remain empty", () => {
  const definition = generateScenario("housing", 20);
  const report = generateHouseholdReport(input, controls, "2026-12-04T12:00:00Z", 120, { definition, context });
  assert.deepEqual(report.reportData.scenarioLab, calculateScenarioResults(input, 120, entries, context, definition));
  assert.equal(generateHouseholdReport(input, controls, "2026-12-04T12:00:00Z", 120).reportData.scenarioLab, null);
  const assessment = createDigitalTwinOverview(input).assessment;
  for (const key of ["scenarioType", "scenarioImpact", "scenarioResults", "scenarioInsights"]) assert.equal(assessment[key], null);
  assert.ok(entries.every((entry) => entry.scenarioTrend === null));
  assert.throws(() => calculateScenarioResults(input, 120, entries, { ...context, waterConsumption: -1 }, definition), RangeError);
});
