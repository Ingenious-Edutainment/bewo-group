import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./householdWorkspaceEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const { generateTimelineEntries } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { calculateUviScore } = await import("../src/utils/uviEngine.ts");

const input = { area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250, annualWater: 390, annualTotal: 18240 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("empty vault contains only disconnected demo examples", () => {
  const vault = createDigitalTwinOverview(null);
  assert.deepEqual(vault.profile, { householdId: null, userId: null, area: null, residents: null });
  assert.equal(vault.devices.length, 7);
  assert.ok(vault.devices.every((device) => device.isDemo && device.status === "not-connected"));
  assert.deepEqual(vault.dataSources, []);
  assert.deepEqual(vault.meter, { status: "prepared", lastImport: null, source: null });
  assert.deepEqual(vault.assessment, { digitalTwinScore: null, deviceCoverage: null, dataCoverage: null, meterReadiness: null, integrationReadiness: null, connectedDevices: null, dataQuality: null, riskProfile: null, riskCategory: null, riskLevel: null, sustainabilityScore: null, sustainabilityGrade: null, futureReadiness: null, resourceEfficiency: null, dnaScore: null, dnaProfile: null, dnaStrengths: null, dnaWeaknesses: null, advisorScore: null, advisorPriority: null, advisorActions: null, advisorBenefits: null, strategyProfile: null, strategyGoals: null, strategyRoadmap: null, strategyOpportunities: null, strategyRisks: null, scoreDrivers: null, positiveDrivers: null, negativeDrivers: null, neutralDrivers: null, benchmarkClass: null, benchmarkStrengths: null, benchmarkPotentials: null, benchmarkInsights: null, opportunityAreas: null, opportunityPriority: null, opportunityInsights: null, opportunityRoadmap: null, scenarioType: null, scenarioImpact: null, scenarioResults: null, scenarioInsights: null, workspaceStatus: null, workspaceHighlights: null, workspacePriorities: null, workspaceReadiness: null });
  assert.equal(vault.accountStatus, "not-created");
});

test("valid demo data and report use the same vault without claiming real devices", () => {
  const vault = createDigitalTwinOverview(input);
  assert.equal(vault.profile.area, 80);
  assert.equal(vault.profile.residents, 2);
  assert.deepEqual(vault.dataSources, ["manual", "generated"]);
  const report = generateHouseholdReport(input, controls, "2026-11-30T12:00:00Z");
  assert.deepEqual(report.reportData.digitalTwin, vault);
  assert.equal(report.reportData.digitalTwin.devices.filter((device) => device.status === "connected").length, 0);
  assert.throws(() => createDigitalTwinOverview({ ...input, area: 0 }), RangeError);
});

test("timeline entries are generated monthly snapshots without invented consumption or reports", () => {
  const snapshots = generateTimelineEntries(input);
  assert.equal(snapshots.length, 12);
  for (const snapshot of snapshots) {
    assert.equal(snapshot.source, "generated");
    assert.equal(snapshot.year, null);
    assert.equal(snapshot.consumption, null);
    assert.deepEqual(snapshot.reports, []);
  }
  assert.equal(snapshots[11].uvi, calculateUviScore(input).score);
  assert.equal(snapshots[11].total, input.annualTotal / 12);
  const report = generateHouseholdReport(input, controls, "2026-11-30T12:00:00Z");
  assert.deepEqual(report.reportData.timeline.model.timelineEntries, snapshots);
});
