import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./householdWorkspaceEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const {
  generateHouseholdReport, generateUviSummary, generateRiskSummary,
  generateActionSummary, generateScenarioSummary,
} = await import("../src/utils/householdReportEngine.ts");
const { calculateUviScore, createActionPlan, calculateProjectedUvi } = await import("../src/utils/uviEngine.ts");
const { generateScenario } = await import("../src/utils/scenarioLabEngine.ts");

const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };
const generatedAt = "2026-11-30T12:00:00.000Z";
const middle = { area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250, annualWater: 390, annualTotal: 18240 };
const positive = { area: 100, people: 4, annualHousing: 6000, annualEnergy: 205, annualWater: 120, annualTotal: 6325 };
const negative = { area: 30, people: 1, annualHousing: 25000, annualEnergy: 12000, annualWater: 4800, annualTotal: 48000 };

test("report summaries agree with UVI for classes A, C and E", () => {
  for (const [input, grade] of [[positive, "A"], [middle, "C"], [negative, "E"]]) {
    const report = generateHouseholdReport(input, controls, generatedAt);
    assert.equal(report.reportVersion, "1.0");
    assert.equal(report.reportGeneratedAt, generatedAt);
    assert.deepEqual(report.reportData.uvi, calculateUviScore(input));
    assert.equal(report.reportData.uvi.grade, grade);
    assert.match(report.reportData.uviSummary, new RegExp(`Klasse ${grade}`));
    assert.equal(generateUviSummary(input).uvi.grade, grade);
  }
});

test("report retains strongest factors and action plan with actual projection", () => {
  const report = generateHouseholdReport(middle, controls, generatedAt).reportData;
  assert.equal(report.factors.positive.label, "Wohnkosten pro m²");
  assert.equal(report.factors.negative.label, "Kosten pro Person");
  assert.match(report.factors.risks, /Kosten pro Person/);
  assert.deepEqual(report.actions.actionPlan, createActionPlan(middle));
  assert.deepEqual(report.actions.projection, calculateProjectedUvi(middle, createActionPlan(middle)));
  assert.deepEqual(generateRiskSummary(positive).negative, null);
  assert.equal(generateRiskSummary(negative).positive, null);
  assert.equal(generateActionSummary(negative).actionPlan.length, 0);
});

test("report reflects chosen best and risk cases and combined scenario", () => {
  const chosen = { ...controls, housing: 10, energy: -30 };
  const scenario = generateScenarioSummary(middle, chosen);
  assert.deepEqual(scenario.bestCase, { factor: "energy", label: "Energiekosten", score: 80, impact: 20, grade: "A" });
  assert.deepEqual(scenario.worstCase, { factor: "housing", label: "Wohnkosten", score: 50, impact: -10, grade: "C" });
  assert.deepEqual(generateHouseholdReport(middle, chosen, generatedAt).reportData.scenario, scenario);
  const empty = generateScenarioSummary(middle, controls);
  assert.equal(empty.bestCase, null);
  assert.equal(empty.worstCase, null);
  const unavailable = generateScenarioSummary({ ...middle, people: 11 }, controls);
  assert.equal(unavailable.scenario, null);
  assert.match(unavailable.error, /zwischen 1 und 10/);
});

test("rejects invalid household and creation date", () => {
  assert.throws(() => generateHouseholdReport({ ...middle, area: 0 }, controls, generatedAt), RangeError);
  assert.throws(() => generateHouseholdReport(middle, controls, "invalid"), RangeError);
});

test("report includes the workspace snapshot, priorities and readiness", () => {
  const report = generateHouseholdReport(
    middle,
    controls,
    generatedAt,
    120,
    {
      definition: generateScenario("electricity", -20),
      context: {
        electricityConsumption: 2500,
        heatingConsumption: 5000,
        energyType: "gas",
        waterConsumption: 120,
      },
    },
  ).reportData;

  assert.ok(report.workspace);
  assert.equal(report.workspace.snapshot.uvi, report.uvi.score);
  assert.equal(report.workspace.snapshot.health, report.health.score);
  assert.equal(report.workspace.snapshot.risk, report.risk.score);
  assert.equal(report.workspace.snapshot.sustainability, report.sustainability.score);
  assert.equal(report.workspace.priorities.length, 3);
  assert.equal(report.workspace.status.scenarioLabAvailable, true);
  assert.equal(report.workspace.readiness.smartMeter, "prepared");
});
