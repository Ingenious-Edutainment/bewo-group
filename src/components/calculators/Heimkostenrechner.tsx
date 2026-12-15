"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";

const careGradeOptions = [
  { value: "1", label: "Pflegegrad 1" },
  { value: "2", label: "Pflegegrad 2" },
  { value: "3", label: "Pflegegrad 3" },
  { value: "4", label: "Pflegegrad 4" },
  { value: "5", label: "Pflegegrad 5" },
];

const monthlySubsidies: Record<string, number> = {
  "1": 0,
  "2": 805,
  "3": 1319,
  "4": 1855,
  "5": 2096,
};

const euroFormat = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

function parseNonNegativeNumber(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function Heimkostenrechner() {
  const [monthlyCostInput, setMonthlyCostInput] = useState("");
  const [careGrade, setCareGrade] = useState("");

  const monthlyCost = parseNonNegativeNumber(monthlyCostInput);
  const monthlySubsidy =
    careGrade === "" ? null : monthlySubsidies[careGrade] ?? null;
  const monthlyOwnShare =
    monthlyCost !== null && monthlySubsidy !== null
      ? Math.max(0, monthlyCost - monthlySubsidy)
      : null;

  return (
    <CalculatorLayout
      category="Pflege"
      title="Heimkostenrechner"
      description="Schätzen Sie den monatlichen und jährlichen Eigenanteil im Pflegeheim anhand Ihrer Heimkosten und des Pflegegrads."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Heimkosten und Pflegegrad
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="monthly-home-cost"
            label="Monatliche Heimkosten"
            unit="€"
            value={monthlyCostInput}
            onChange={setMonthlyCostInput}
          />
          <CalculatorInput
            id="home-care-grade"
            label="Pflegegrad"
            unit=""
            value={careGrade}
            onChange={setCareGrade}
            options={careGradeOptions}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Heimkosten pro Monat"
            value={monthlyCost === null ? null : euroFormat.format(monthlyCost)}
            unit=""
          />
          <ResultCard
            title="Heimkosten pro Jahr"
            value={
              monthlyCost === null
                ? null
                : euroFormat.format(monthlyCost * 12)
            }
            unit=""
          />
          <ResultCard
            title="Pflegekassen-Zuschuss pro Monat"
            value={
              monthlySubsidy === null
                ? null
                : euroFormat.format(monthlySubsidy)
            }
            unit=""
          />
          <ResultCard
            title="Pflegekassen-Zuschuss pro Jahr"
            value={
              monthlySubsidy === null
                ? null
                : euroFormat.format(monthlySubsidy * 12)
            }
            unit=""
          />
          <ResultCard
            title="Verbleibender Eigenanteil pro Monat"
            value={
              monthlyOwnShare === null ? null : euroFormat.format(monthlyOwnShare)
            }
            unit=""
          />
          <ResultCard
            title="Verbleibender Eigenanteil pro Jahr"
            value={
              monthlyOwnShare === null
                ? null
                : euroFormat.format(monthlyOwnShare * 12)
            }
            unit=""
          />
        </div>
      </section>

      <InfoCard title="Was zeigt der Heimkostenrechner?">
        Der Rechner liefert eine grobe Orientierung über den möglichen
        Eigenanteil im Pflegeheim. Die tatsächlichen Kosten können je nach
        Einrichtung und Pflegegrad abweichen.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
