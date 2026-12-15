import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./householdWorkspaceEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { generateTimelineEntries, generateTimelineTrend, generateTimelineSummary, createDemoTimeline } = await import("../src/utils/householdTimelineEngine.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");
const { calculateUviScore } = await import("../src/utils/uviEngine.ts");

const input = { area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250, annualWater: 390, annualTotal: 19440 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("generates twelve ordered demo months, keeping the final baseline and extras", () => {
  const entries = generateTimelineEntries(input);
  assert.deepEqual(entries.map((entry) => entry.month), ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]);
  const last = entries[11];
  assert.equal(last.uvi, calculateUviScore(input).score);
  assert.equal(last.grade, calculateUviScore(input).grade);
  assert.equal(last.housing, input.annualHousing / 12);
  assert.equal(last.total, input.annualTotal / 12);
  assert.equal(last.total - last.housing - last.energy - last.water, 100);
  assert.equal(generateTimelineEntries(input)[0].total, input.annualTotal * 0.78 / 12);
});

test("compares previous and current UVI for positive, negative and stable trends", () => {
  const entries = generateTimelineEntries(input);
  for (const [oldScore, newScore, direction, message] of [
    [50, 60, "steigend", "Der Haushalt verbessert sich."],
    [60, 50, "fallend", "Der Haushalt verschlechtert sich."],
    [60, 60, "stabil", "Der Haushalt bleibt stabil."],
  ]) {
    const pair = [{ ...entries[0], uvi: oldScore }, { ...entries[1], uvi: newScore }];
    const result = generateTimelineTrend(pair);
    assert.equal(result.previousUvi, oldScore);
    assert.equal(result.currentUvi, newScore);
    assert.equal(result.change, newScore - oldScore);
    assert.equal(result.direction, direction);
    assert.equal(result.message, message);
  }
});

test("insights reflect measured demo comparisons, including zero and stable values", () => {
  const entries = generateTimelineEntries(input);
  const summary = generateTimelineSummary(entries);
  assert.match(summary.insights[0], /steigen/);
  assert.match(summary.insights[2], /steigen/);
  const identical = Array.from({ length: 3 }, (_, i) => ({ ...entries[11], month: String(i), energy: 0 }));
  const stable = generateTimelineSummary(identical);
  assert.equal(stable.direction, "stabil");
  assert.match(stable.insights[0], /keinen durchgehend/);
  assert.match(stable.insights[2], /gleich/);
  const descending = identical.map((entry, i) => ({ ...entry, energy: 3 - i, uvi: 70 - i * 10, total: 3 - i }));
  const result = generateTimelineSummary(descending);
  assert.match(result.insights[0], /sinken/);
  assert.match(result.insights[1], /fällt/);
  assert.match(result.insights[2], /sinken/);
});

test("report receives the same timeline; invalid input is rejected", () => {
  const report = generateHouseholdReport(input, controls, "2026-11-30T12:00:00Z");
  const entries = generateTimelineEntries(input);
  assert.deepEqual(report.reportData.timeline, { model: createDemoTimeline(input, "2026-11-30T12:00:00Z"), summary: generateTimelineSummary(entries) });
  assert.equal(report.reportData.timeline.model.smartMeterReady, false);
  assert.deepEqual(report.reportData.timeline.model.meterSources, []);
  assert.deepEqual(report.reportData.timeline.model.supportedMeters, []);
  assert.equal(report.reportData.timeline.model.importStatus, "not-connected");
  assert.throws(() => generateTimelineEntries({ ...input, area: 0 }), RangeError);
  assert.throws(() => generateTimelineTrend([]), RangeError);
  assert.throws(() => generateTimelineTrend([{ ...entries[0], uvi: NaN }, entries[1]]), RangeError);
});
