import { test } from "node:test";
import assert from "node:assert/strict";

const { buildWorkspaceOverview } = await import("../src/utils/householdWorkspaceEngine.ts");

const snapshot = {
  uvi: 70,
  health: 78,
  risk: 62,
  sustainability: 85,
  benchmark: 74,
  benchmarkClass: "Durchschnittlich",
};
const opportunities = {
  topOpportunity: { title: "Energie prüfen" },
  opportunities: [{ title: "Energie prüfen", action: "Verbrauch prüfen." }],
};
const advisorActions = [
  { category: "Energie", action: "Tarife prüfen." },
];
const strategyRoadmap = [
  { category: "Datenqualität", action: "Abrechnungen abgleichen." },
];

test("workspace summarizes existing results without deriving another score", () => {
  const overview = buildWorkspaceOverview({
    snapshot,
    opportunities,
    advisorActions,
    strategyRoadmap,
    profileComplete: true,
    scenarioLabAvailable: true,
  });

  assert.deepEqual(overview.snapshot, snapshot);
  assert.equal(overview.highlights.length, 5);
  assert.equal(overview.priorities.length, 3);
  assert.deepEqual(
    overview.priorities.map(({ source }) => source),
    ["Opportunity", "Advisor", "Strategy"],
  );
  assert.equal(overview.status.householdAnalyzed, true);
  assert.equal(overview.status.reportAvailable, true);
  assert.equal(overview.status.benchmarkAvailable, true);
  assert.equal(overview.status.opportunitiesAvailable, true);
  assert.equal(overview.status.scenarioLabAvailable, true);
  assert.equal(overview.readiness.smartMeter, "prepared");
  assert.equal(overview.modules.length, 10);
});

test("workspace reports unavailable modules without manufacturing results", () => {
  const overview = buildWorkspaceOverview({
    snapshot,
    opportunities: null,
    advisorActions: [],
    strategyRoadmap: [],
    profileComplete: false,
    scenarioLabAvailable: false,
  });

  assert.equal(overview.status.householdAnalyzed, false);
  assert.equal(overview.status.opportunitiesAvailable, false);
  assert.equal(overview.status.scenarioLabAvailable, false);
  assert.equal(overview.priorities.length, 0);
  assert.equal(overview.modules.find(({ name }) => name === "Opportunity").available, false);
  assert.equal(overview.modules.find(({ name }) => name === "Scenario Lab").available, false);
});
