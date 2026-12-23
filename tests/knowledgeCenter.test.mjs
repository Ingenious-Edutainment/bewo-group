import { test } from "node:test";
import assert from "node:assert/strict";

const { knowledgeAreas } = await import("../src/data/knowledgeCenter.ts");

test("knowledge center has seventeen unique topics and at least forty unique questions", () => {
  assert.equal(knowledgeAreas.length, 17);
  assert.equal(new Set(knowledgeAreas.map((area) => area.id)).size, knowledgeAreas.length);
  const questions = knowledgeAreas.flatMap((area) => area.questions);
  assert.ok(questions.length >= 40);
  assert.equal(new Set(questions.map((item) => item.question)).size, questions.length);
  assert.ok(knowledgeAreas.every((area) => area.title && area.description && area.questions.length));
  assert.ok(questions.every((item) => item.question && item.answer));
});

test("required questions and important limitations are documented", () => {
  const questions = knowledgeAreas.flatMap((area) => area.questions);
  for (const question of ["Was ist der UVI?", "Wie wird der UVI berechnet?", "Was bedeutet Klasse A?", "Was bedeutet Klasse E?", "Wie verbessere ich meinen UVI?", "Warum verändert sich mein UVI?", "Ist der UVI eine offizielle Kennzahl?", "Wird aktuell bereits etwas verbunden?"]) {
    assert.ok(questions.some((item) => item.question === question), question);
  }
  assert.match(questions.find((item) => item.question === "Wird aktuell bereits etwas verbunden?").answer, /^Nein\./);
  assert.match(questions.find((item) => item.question === "Ist der Sustainability Score ein CO₂-Rechner?").answer, /^Nein\./);
  for (const question of ["Was bedeutet Benchmark?", "Womit werde ich verglichen?", "Sind das echte Vergleichsdaten?", "Wie entsteht die Bewertung?"]) {
    assert.ok(questions.some((item) => item.question === question), question);
  }
  assert.match(questions.find((item) => item.question === "Sind das echte Vergleichsdaten?").answer, /keine realen Bevölkerungsdaten/);
  for (const question of ["Was ist die Opportunity Engine?", "Wie werden Chancen erkannt?", "Sind Chancen garantiert?", "Warum unterscheiden sich Chancen von Risiken?"]) {
    assert.ok(questions.some((item) => item.question === question), question);
  }
  assert.match(questions.find((item) => item.question === "Sind Chancen garantiert?").answer, /keine garantierten Verbesserungen oder Einsparungen/);
  for (const question of ["Was ist das Scenario Lab?", "Sind die Ergebnisse Prognosen?", "Wie werden Szenarien berechnet?", "Warum können Ergebnisse von der Realität abweichen?"]) {
    assert.ok(questions.some((item) => item.question === question), question);
  }
  assert.match(questions.find((item) => item.question === "Sind die Ergebnisse Prognosen?").answer, /keine Prognosen/);
  for (const question of ["Was ist der Household Workspace?", "Welche Informationen werden zusammengeführt?", "Werden neue Bewertungen berechnet?", "Wie hilft mir der Workspace?"]) {
    assert.ok(questions.some((item) => item.question === question), question);
  }
  assert.match(questions.find((item) => item.question === "Werden neue Bewertungen berechnet?").answer, /keine zusätzlichen Scores/);
  const dashboard = knowledgeAreas.find((area) => area.id === "bewo-dashboard");
  assert.ok(dashboard);
  for (const question of ["Was ist das Dashboard?", "Was ist der UVI?", "Warum werden mehrere Werte kombiniert?", "Wie hängen die Bewertungen zusammen?", "Warum reicht ein einzelner Rechner nicht aus?"]) {
    assert.ok(dashboard.questions.some((item) => item.question === question), question);
  }
  const partners = knowledgeAreas.find((area) => area.id === "partnernetzwerk");
  assert.ok(partners);
  assert.match(partners.description, /Transparenz.*Wissensvermittlung.*fundierte Entscheidungen/);
  const uvi = knowledgeAreas.find((area) => area.id === "uvi-2027");
  assert.ok(uvi);
  assert.equal(uvi.title, "Unterjährige Verbrauchsinformation (uVi)");
  assert.equal(uvi.cta.href, "/wissen/unterjaehrige-verbrauchsinformation");
  assert.equal(uvi.questions.length, 17);
  const uviIndex = knowledgeAreas.findIndex((area) => area.id === "uvi");
  assert.equal(knowledgeAreas[uviIndex].title, "BEWO Universal Value Index (UVI)");
  assert.equal(knowledgeAreas[uviIndex + 1].id, "uvi-2027");
  assert.match(knowledgeAreas[uviIndex].description, /gesetzlichen Begriff unterjährige Verbrauchsinformation \(uVi\)/);
});

test("uVi FAQ covers the requested topics without confusing the BEWO UVI", () => {
  const uvi = knowledgeAreas.find((area) => area.id === "uvi-2027");
  assert.ok(uvi);
  assert.deepEqual(
    uvi.questions.map((item) => item.question),
    [
      "Was bedeutet uVi?",
      "Was ändert sich ab 2027?",
      "Seit wann gibt es die monatliche Verbrauchsinformation?",
      "Welche Vermieter sind betroffen?",
      "Welche Gebäude können ausgenommen sein?",
      "Welche Daten müssen monatlich bereitgestellt werden?",
      "Was bedeutet fernablesbar?",
      "Welche Messgeräte werden benötigt?",
      "Ist ein Smart Meter zwingend notwendig?",
      "Wie werden die Verbrauchsdaten übertragen?",
      "Kann die Information digital erfolgen?",
      "Welche Rolle spielen Messdienstleister?",
      "Was passiert bei fehlender uVi?",
      "Welche Datenschutzvorgaben gelten?",
      "Ersetzt die uVi die jährliche Heizkostenabrechnung?",
      "Können Verbraucher ihre Daten selbst auswerten?",
      "Was unterscheidet uVi vom BEWO Universal Value Index (UVI)?",
    ],
  );
  const distinction = uvi.questions.at(-1).answer;
  assert.match(distinction, /uVi bedeutet unterjährige Verbrauchsinformation/);
  assert.match(distinction, /BEWO Universal Value Index \(UVI\)/);
  assert.match(distinction, /nicht gesetzlich vorgeschrieben/);
});

test("sitemap preserves Partnernetzwerk and includes the uVi canonical route", async () => {
  const { default: sitemap } = await import("../src/app/sitemap.ts");
  const urls = sitemap().map(({ url }) => url);
  assert.ok(urls.includes("https://www.bewo-group.de/haushalts-dashboard"));
  assert.ok(urls.includes("https://www.bewo-group.de/uvi"));
  assert.ok(urls.includes("https://www.bewo-group.de/heizkostenrechner"));
  assert.ok(urls.includes("https://www.bewo-group.de/stromkostenrechner"));
  assert.ok(urls.includes("https://www.bewo-group.de/wasserkostenrechner"));
  assert.ok(urls.includes("https://www.bewo-group.de/verbrauchsrechner"));
  assert.ok(urls.includes("https://bewo-group.com/partnernetzwerk"));
  assert.ok(
    urls.includes(
      "https://bewo-group.com/wissen/unterjaehrige-verbrauchsinformation",
    ),
  );
});
