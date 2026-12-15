"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});

const costCategories = [
  { id: "water", label: "Wasser" },
  { id: "sewage", label: "Abwasser" },
  { id: "waste", label: "Müll" },
  { id: "caretaker", label: "Hausmeister" },
  { id: "common-electricity", label: "Gemeinschaftsstrom" },
  { id: "building-insurance", label: "Gebäudeversicherung" },
  { id: "property-tax", label: "Grundsteuer" },
  { id: "chimney-sweep", label: "Kaminkehrer" },
  { id: "winter-service", label: "Winterdienst" },
  { id: "elevator", label: "Aufzug" },
  { id: "other-costs", label: "Sonstige Nebenkosten" },
] as const;

type CostCategoryId = (typeof costCategories)[number]["id"];
type CostValues = Record<CostCategoryId, string>;

const emptyCosts: CostValues = {
  water: "",
  sewage: "",
  waste: "",
  caretaker: "",
  "common-electricity": "",
  "building-insurance": "",
  "property-tax": "",
  "chimney-sweep": "",
  "winter-service": "",
  elevator: "",
  "other-costs": "",
};

function parseAmount(value: string): number | null {
  if (value.trim() === "") {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function formatAmount(value: number): string {
  return `${numberFormat.format(value)} €`;
}

export default function Nebenkostenrechner() {
  const [costs, setCosts] = useState<CostValues>(emptyCosts);
  const enteredValues = Object.values(costs);
  const hasInput = enteredValues.some((value) => value.trim() !== "");
  const parsedValues = costCategories.map(({ id }) => parseAmount(costs[id]));
  const monthlyTotal =
    hasInput && parsedValues.every((value) => value !== null)
      ? parsedValues.reduce<number>((total, value) => total + (value ?? 0), 0)
      : null;
  const validMonthlyTotal =
    monthlyTotal !== null && Number.isFinite(monthlyTotal)
      ? monthlyTotal
      : null;
  const annualTotal =
    validMonthlyTotal === null ? null : validMonthlyTotal * 12;

  function updateCost(id: CostCategoryId, value: string) {
    setCosts((previous) => ({ ...previous, [id]: value }));
  }

  return (
    <CalculatorLayout
      title="Nebenkostenrechner"
      description="Berechnen Sie Ihre monatlichen und jährlichen Nebenkosten aus einzelnen Kostenpositionen."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Monatliche Nebenkosten eingeben
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Tragen Sie die monatlichen Beträge ein. Nicht ausgefüllte Felder
          werden als 0 € gerechnet.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {costCategories.map(({ id, label }) => (
            <CalculatorInput
              key={id}
              id={`monthly-${id}`}
              label={label}
              unit="€"
              value={costs[id]}
              onChange={(value) => updateCost(id, value)}
            />
          ))}
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Gesamte Nebenkosten pro Monat"
            value={
              validMonthlyTotal === null
                ? null
                : numberFormat.format(validMonthlyTotal)
            }
            unit="€"
          />
          <ResultCard
            title="Gesamte Nebenkosten pro Jahr"
            value={
              annualTotal === null || !Number.isFinite(annualTotal)
                ? null
                : numberFormat.format(annualTotal)
            }
            unit="€"
            description="Monatliche Nebenkosten × 12"
          />
        </div>
        <div className="mt-6 rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-950">
            Aufschlüsselung pro Monat
          </h3>
          <dl className="mt-3 space-y-2 text-sm">
            {costCategories.map(({ id, label }) => {
              const value = parseAmount(costs[id]);

              return (
                <div
                  key={id}
                  className="flex justify-between gap-4 text-slate-700"
                >
                  <dt>{label}</dt>
                  <dd className="font-medium">
                    {value === null ? "—" : formatAmount(value)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
      <InfoCard title="Wie setzen sich Nebenkosten zusammen?">
        Nebenkosten können verschiedene laufende Ausgaben rund um das Gebäude
        umfassen. Tragen Sie nur die für Ihren Haushalt relevanten Monatsbeträge ein.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
