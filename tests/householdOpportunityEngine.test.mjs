import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});

const { calculateOpportunities, rankOpportunities, opportunityTransparencyNotice } = await import("../src/utils/householdOpportunityEngine.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");

const good = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const bad = { area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("good and poor households get a ranked top five without guaranteed numeric claims", () => {
  for (const input of [good, bad]) {
    const result = calculateOpportunities(input, 30, generateTimelineEntries(input));
    assert.equal(result.opportunities.length, 5);
    assert.equal(result.topOpportunity.id, result.opportunities[0].id);
    assert.deepEqual(result.opportunities.map((item) => item.priority), [1, 2, 3, 4, 5]);
    assert.ok(result.rankedOpportunities.length >= 5);
    assert.ok(result.insights.length >= 2);
    assert.deepEqual(Object.keys(result.roadmap), ["Kurzfristig", "Mittelfristig", "Langfristig"]);
    assert.ok(Object.values(result.roadmap).every((items) => items.length > 0));
    assert.ok(result.rankedOpportunities.every((item) => !/\d+\s?€|\d+\s?Punkte/.test(`${item.action} ${item.benefit}`)));
  }
  assert.match(opportunityTransparencyNotice, /keine garantierten Verbesserungen oder Einsparungen/);
});

test("ranking validates the internal priority range", () => {
  const opportunity = calculateOpportunities(good, 30, generateTimelineEntries(good)).opportunities[0];
  assert.throws(() => rankOpportunities([{ ...opportunity, score: 101 }]), RangeError);
  assert.throws(() => calculateOpportunities({ ...good, area: 0 }, 30, []), RangeError);
});

test("report includes the assessment and future fields remain unpopulated", () => {
  const result = calculateOpportunities(good, 30, generateTimelineEntries(good));
  const report = generateHouseholdReport(good, controls, "2026-12-03T12:00:00Z", 30);
  assert.deepEqual(report.reportData.opportunities, result);
  assert.equal(generateHouseholdReport(good, controls, "2026-12-03T12:00:00Z").reportData.opportunities, null);
  const assessment = createDigitalTwinOverview(good).assessment;
  for (const key of ["opportunityAreas", "opportunityPriority", "opportunityInsights", "opportunityRoadmap"]) {
    assert.equal(assessment[key], null);
  }
  assert.ok(generateTimelineEntries(good).every((entry) => entry.opportunityTrend === null));
});
