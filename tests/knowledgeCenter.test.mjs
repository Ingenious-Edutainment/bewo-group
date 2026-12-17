import { test } from "node:test";
import assert from "node:assert/strict";

const { knowledgeAreas } = await import("../src/data/knowledgeCenter.ts");

test("knowledge center has sixteen unique topics and at least forty unique questions", () => {
  assert.equal(knowledgeAreas.length, 16);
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
});
