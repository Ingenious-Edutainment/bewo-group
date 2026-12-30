import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateElectricityMeterCosts,
} from "../src/lib/electricityMeterCosts.ts";

const {
  applyHouseholdCostTransfer,
  applyHouseholdHeatingTransfer,
  applyHouseholdElectricityTransfer,
  applyHouseholdWaterTransfer,
  applyHouseholdConsumptionTransfer,
} =
  await import("../src/lib/householdDataTransfer.ts");

test("dashboard cost transfer fills only empty household cost fields", () => {
  const transfer = {
    rentMonthly: 800,
    electricityCostMonthly: 75.5,
    heatingCostMonthly: 120,
    waterCostMonthly: 32.25,
    additionalHousingCostMonthly: 180,
    extraLabel: "Internet",
    extraCostMonthly: 40,
  };

  const applied = applyHouseholdCostTransfer(
    {
      rent: "900",
      electricity: "",
      heating: "130",
      water: "",
      additionalCosts: "",
      customLabel: "",
      customCost: "",
    },
    transfer,
  );

  assert.deepEqual(applied, {
    rent: "900",
    electricity: "75.5",
    heating: "130",
    water: "32.25",
    additionalCosts: "180",
    customLabel: "Internet",
    customCost: "40",
  });
});

test("dashboard cost transfer preserves manual values", () => {
  const transfer = {
    rentMonthly: 800,
    electricityCostMonthly: 75,
    heatingCostMonthly: 120,
    waterCostMonthly: 32,
    additionalHousingCostMonthly: 180,
    extraLabel: "Internet",
    extraCostMonthly: 40,
  };

  const applied = applyHouseholdCostTransfer(
    {
      rent: "950",
      electricity: "60",
      heating: "100",
      water: "25",
      additionalCosts: "200",
      customLabel: "Eigene Zusatzkosten",
      customCost: "55",
    },
    transfer,
  );

  assert.equal(applied.rent, "950");
  assert.equal(applied.electricity, "60");
  assert.equal(applied.heating, "100");
  assert.equal(applied.water, "25");
  assert.equal(applied.additionalCosts, "200");
  assert.equal(applied.customLabel, "Eigene Zusatzkosten");
  assert.equal(applied.customCost, "55");
});

test("dashboard heating transfer fills empty fields with annual consumption", () => {
  const applied = applyHouseholdHeatingTransfer(
    {
      area: "",
      consumption: "",
      energyType: "gas",
      period: "",
    },
    {
      area: 80,
      annualConsumption: 12000,
      energyType: "districtHeating",
    },
    false,
  );

  assert.deepEqual(applied, {
    area: "80",
    consumption: "12000",
    energyType: "districtHeating",
    period: "year",
  });
});

test("dashboard heating transfer preserves manual fields", () => {
  const applied = applyHouseholdHeatingTransfer(
    {
      area: "95",
      consumption: "9000",
      energyType: "heatingOil",
      period: "month",
    },
    {
      area: 80,
      annualConsumption: 12000,
      energyType: "districtHeating",
    },
    true,
  );

  assert.deepEqual(applied, {
    area: "95",
    consumption: "9000",
    energyType: "heatingOil",
    period: "month",
  });
});

test("dashboard electricity transfer fills empty annual consumption", () => {
  const applied = applyHouseholdElectricityTransfer(
    { consumption: "" },
    { annualConsumptionKwh: 2500 },
  );

  assert.deepEqual(applied, { consumption: "2500" });
});

test("dashboard electricity transfer preserves manual consumption", () => {
  const applied = applyHouseholdElectricityTransfer(
    { consumption: "3000" },
    { annualConsumptionKwh: 2500 },
  );

  assert.deepEqual(applied, { consumption: "3000" });
});

test("dashboard water transfer fills empty annual consumption", () => {
  const applied = applyHouseholdWaterTransfer(
    { consumption: "" },
    { annualConsumptionM3: 90 },
  );

  assert.deepEqual(applied, { consumption: "90" });
});

test("dashboard water transfer preserves manual consumption", () => {
  const applied = applyHouseholdWaterTransfer(
    { consumption: "110" },
    { annualConsumptionM3: 90 },
  );

  assert.deepEqual(applied, { consumption: "110" });
});

test("monthly electricity meter costs are converted consistently", () => {
  assert.deepEqual(
    calculateElectricityMeterCosts("36", "monthly"),
    { monthly: 36, yearly: 432 },
  );
});

test("yearly electricity meter costs are converted consistently", () => {
  assert.deepEqual(
    calculateElectricityMeterCosts("36", "yearly"),
    { monthly: 3, yearly: 36 },
  );
});

test("empty or invalid electricity meter costs are handled safely", () => {
  assert.deepEqual(calculateElectricityMeterCosts("", "monthly"), {
    monthly: 0,
    yearly: 0,
  });
  assert.deepEqual(calculateElectricityMeterCosts("0", "yearly"), {
    monthly: 0,
    yearly: 0,
  });
  assert.equal(calculateElectricityMeterCosts("-1", "monthly"), null);
  assert.equal(calculateElectricityMeterCosts("invalid", "yearly"), null);
});

test("dashboard consumption transfer fills electricity data into empty fields", () => {
  const applied = applyHouseholdConsumptionTransfer(
    {
      area: "",
      consumption: "",
      kind: "electricity",
      unit: "kWh",
      period: "",
    },
    {
      area: 80,
      annualConsumption: 2500,
      kind: "electricity",
      unit: "kWh",
    },
    false,
  );

  assert.deepEqual(applied, {
    area: "80",
    consumption: "2500",
    kind: "electricity",
    unit: "kWh",
    period: "year",
  });
});

test("dashboard consumption transfer preserves manual values", () => {
  const applied = applyHouseholdConsumptionTransfer(
    {
      area: "95",
      consumption: "3000",
      kind: "water",
      unit: "m³",
      period: "month",
    },
    {
      area: 80,
      annualConsumption: 2500,
      kind: "electricity",
      unit: "kWh",
    },
    true,
  );

  assert.deepEqual(applied, {
    area: "95",
    consumption: "3000",
    kind: "water",
    unit: "m³",
    period: "month",
  });
});
