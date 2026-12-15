import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const targets = ["./uviEngine", "./uviScenarioEngine", "./householdTimelineEngine", "./digitalTwinFoundation", "./smartMeterHub", "./householdHealthEngine", "./householdRiskEngine", "./householdSustainabilityEngine", "./householdDnaEngine", "./householdAdvisorEngine", "./householdStrategyEngine", "./scoreExplainabilityEngine", "./householdBenchmarkEngine", "./householdOpportunityEngine", "./scenarioLabEngine", "./energyPriceProvider", "./waterPriceProvider", "./energyPriceHelpers", "../config/default-energy-costs", "../config/default-water-costs"];
    return nextResolve(targets.includes(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const { getSupportedDevices, getSupportedSources, generateMeterStatus, generateImportPreview, generateDataQualityReport } = await import("../src/utils/smartMeterHub.ts");
const { createDigitalTwinOverview } = await import("../src/utils/digitalTwinFoundation.ts");
const { generateHouseholdReport } = await import("../src/utils/householdReportEngine.ts");

const input = { area: 80, people: 2, annualHousing: 15600, annualEnergy: 2250, annualWater: 390, annualTotal: 18240 };
const controls = { housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0 };

test("planned devices and sources are complete, disconnected, and defensively returned", () => {
  const devices = getSupportedDevices();
  assert.deepEqual(devices.map((device) => device.label), ["Stromzähler", "Gaszähler", "Wasserzähler", "Wärmepumpe", "Photovoltaik", "Batteriespeicher", "Wallbox"]);
  assert.ok(devices.every((device) => device.status === "not-connected" && device.isDemo));
  assert.deepEqual(getSupportedSources(), ["manual", "smart-meter", "utility-provider", "csv-import", "generated"]);
  devices[0].label = "Changed";
  const sources = getSupportedSources();
  sources.pop();
  assert.equal(getSupportedDevices()[0].label, "Stromzähler");
  assert.equal(getSupportedSources().length, 5);
  assert.deepEqual(createDigitalTwinOverview(null).devices, getSupportedDevices());
});

test("hub only prepares the import pipeline, frequencies and no-data status", () => {
  const status = generateMeterStatus();
  assert.equal(status.readiness, "prepared");
  assert.equal(status.importStatus, "not-available");
  assert.deepEqual(status.frequencies.map((frequency) => frequency.label), ["Echtzeit", "Täglich", "Wöchentlich", "Monatlich"]);
  assert.deepEqual(generateImportPreview(), { steps: ["Gerät", "Import", "Prüfung", "Timeline", "UVI", "Report"], available: false });
  assert.deepEqual(generateDataQualityReport(), { status: "no-data", readingCount: 0 });
});

test("report and empty and populated vault retain consistent preparation status", () => {
  const report = generateHouseholdReport(input, controls, "2026-11-30T12:00:00Z");
  for (const data of [null, input]) {
    const vault = createDigitalTwinOverview(data);
    assert.deepEqual(vault.devices, report.reportData.smartMeterReadiness.devices);
    for (const field of ["deviceCoverage", "dataCoverage", "meterReadiness", "integrationReadiness"]) assert.equal(vault.assessment[field], null);
  }
  assert.deepEqual(report.reportData.smartMeterReadiness.sources, getSupportedSources());
  assert.deepEqual(report.reportData.smartMeterReadiness.quality, generateDataQualityReport());
  assert.equal(report.reportData.smartMeterReadiness.status.importStatus, "not-available");
});
