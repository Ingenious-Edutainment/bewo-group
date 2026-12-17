import { test } from "node:test";
import assert from "node:assert/strict";

const { partners } = await import("../src/data/partners.ts");

test("partner profile includes the supplied logo and approved copy", () => {
  assert.equal(partners.length, 1);
  const [partner] = partners;
  assert.equal(partner.name, "PreSalesMe.me");
  assert.equal(partner.website, "https://presalesme.me");
  assert.equal(partner.logo, "/logos/PreSalesMe-Logo-Slogan.png");
  assert.equal(
    partner.logoAlt,
    "PreSalesMe.me – Plattform für Krypto-Sicherheit und digitale Aufklärung",
  );
  assert.equal(partner.focusAreas.length, 5);
  assert.deepEqual(partner.trustFeatures, [
    "Transparente Analysemethodik",
    "Strukturierte Scam Pattern Library",
  ]);
  assert.equal(partner.description.length, 6);
  const description = partner.description.join(" ");
  assert.ok(description.includes("PreSalesMe.me ist eine unabhängige Informations- und Rechercheplattform"));
  assert.ok(description.includes("die offen erläuterte Analysemethodik und die strukturierte Scam Pattern Library"));
  assert.ok(description.includes("Transparenz, Aufklärung und verständliche Analysen"));
  assert.doesNotMatch(description, /garantierte Sicherheit|Investmenterfolge|behördliche Anerkennung/i);
});
