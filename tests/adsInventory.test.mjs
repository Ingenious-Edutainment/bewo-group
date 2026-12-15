import { test } from "node:test";
import assert from "node:assert/strict";

const { adsInventory, getActiveAdSlotCount } = await import("../src/config/adsInventory.ts");

test("inventory records existing placeholder coverage and prepared placements", () => {
  assert.equal(adsInventory.publisherId, "ca-pub-4643534156415263");
  assert.equal(adsInventory.auditedRouteCount, 50);
  assert.equal(adsInventory.pagesWithoutActiveAds.length, 50);
  assert.equal(adsInventory.pagesWithActiveAds.length, 0);
  assert.equal(adsInventory.pagesWithPreparedPlacements.length, 24);
  assert.equal(adsInventory.pagesWithoutPreparedPlacements.length, 26);
  assert.equal(adsInventory.legacyPlaceholderInstancesBeforeSprint, 23);
  assert.equal(adsInventory.newPreparedPlacements, 6);
  assert.equal(adsInventory.preparedPlacementInstanceCount, 29);
});

test("slots remain inactive until real slot IDs and consent are configured", () => {
  assert.equal(getActiveAdSlotCount(), 0);
  assert.ok(adsInventory.slots.every((slot) => !slot.enabled && slot.slotId === null));
  assert.ok(adsInventory.slots.every((slot) => !slot.page.includes("report")));
  for (const id of [
    "knowledge-top-banner",
    "knowledge-after-area-5",
    "knowledge-bottom",
    "dashboard-after-opportunity",
    "dashboard-after-scenario",
    "dashboard-after-workspace",
  ]) {
    assert.ok(adsInventory.slots.some((slot) => slot.id === id), id);
  }
});
