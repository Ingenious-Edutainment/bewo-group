import { test } from "node:test";
import assert from "node:assert/strict";

const { applyHouseholdCostTransfer } =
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
