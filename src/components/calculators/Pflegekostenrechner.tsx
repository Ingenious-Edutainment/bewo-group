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

const careFormOptions = [
  { value: "home", label: "Häusliche Pflege" },
  { value: "nursingHome", label: "Pflegeheim" },
];

const monthlyCareAllowance: Record<string, number> = {
  "1": 0,
  "2": 347,
  "3": 599,
  "4": 800,
  "5": 990,
};

const monthlyNursingHomeBenefits: Record<string, number> = {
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

export default function Pflegekostenrechner() {
  const [careForm, setCareForm] = useState("");
  const [careGrade, setCareGrade] = useState("");
  const [homeCareCostInput, setHomeCareCostInput] = useState("");
  const [nursingHomeCostInput, setNursingHomeCostInput] = useState("");

  const isHomeCare = careForm === "home";
  const monthlyCost = parseNonNegativeNumber(
    isHomeCare ? homeCareCostInput : nursingHomeCostInput,
  );
  const hasCareForm = careForm === "home" || careForm === "nursingHome";
  const monthlyCareCost =
    careGrade === "" ? null : monthlyCareAllowance[careGrade] ?? null;
  const monthlyNursingHomeBenefit =
    careGrade === "" ? null : monthlyNursingHomeBenefits[careGrade] ?? null;
  const relevantBenefit = isHomeCare
    ? monthlyCareCost
    : monthlyNursingHomeBenefit;
  const monthlyOwnShare =
    monthlyCost !== null && relevantBenefit !== null
      ? Math.max(0, monthlyCost - relevantBenefit)
      : null;

  return (
    <CalculatorLayout
      category="Pflege"
      title="Pflegekostenrechner"
      description="Ordnen Sie monatliche Kosten und mögliche Leistungen nach Pflegeform und Pflegegrad ein."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Pflegeform und Pflegegrad
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="care-form"
            label="Pflegeform"
            unit=""
            value={careForm}
            onChange={setCareForm}
            options={careFormOptions}
          />
          <CalculatorInput
            id="care-cost-grade"
            label="Pflegegrad"
            unit=""
            value={careGrade}
            onChange={setCareGrade}
            options={careGradeOptions}
          />
          {isHomeCare ? (
            <CalculatorInput
              id="monthly-home-care-cost"
              label="Monatliche Pflegekosten"
              unit="€"
              value={homeCareCostInput}
              onChange={setHomeCareCostInput}
            />
          ) : careForm === "nursingHome" ? (
            <CalculatorInput
              id="monthly-nursing-home-cost"
              label="Monatliche Heimkosten"
              unit="€"
              value={nursingHomeCostInput}
              onChange={setNursingHomeCostInput}
            />
          ) : null}
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Kosten pro Monat"
            value={
              !hasCareForm || monthlyCost === null
                ? null
                : euroFormat.format(monthlyCost)
            }
            unit=""
          />
          <ResultCard
            title="Kosten pro Jahr"
            value={
              !hasCareForm || monthlyCost === null
                ? null
                : euroFormat.format(monthlyCost * 12)
            }
            unit=""
          />
          <ResultCard
            title="Pflegegeld pro Monat"
            value={
              monthlyCareCost === null
                ? null
                : euroFormat.format(isHomeCare ? monthlyCareCost : 0)
            }
            unit=""
          />
          <ResultCard
            title="Pflegegeld pro Jahr"
            value={
              monthlyCareCost === null
                ? null
                : euroFormat.format((isHomeCare ? monthlyCareCost : 0) * 12)
            }
            unit=""
          />
          <ResultCard
            title="Pflegekassen-Leistung pro Monat"
            value={
              monthlyNursingHomeBenefit === null
                ? null
                : euroFormat.format(
                    careForm === "nursingHome" ? monthlyNursingHomeBenefit : 0,
                  )
            }
            unit=""
          />
          <ResultCard
            title="Pflegekassen-Leistung pro Jahr"
            value={
              monthlyNursingHomeBenefit === null
                ? null
                : euroFormat.format(
                    (careForm === "nursingHome"
                      ? monthlyNursingHomeBenefit
                      : 0) * 12,
                  )
            }
            unit=""
          />
          <ResultCard
            title="Eigenanteil pro Monat"
            value={
              monthlyOwnShare === null
                ? null
                : euroFormat.format(monthlyOwnShare)
            }
            unit=""
          />
          <ResultCard
            title="Eigenanteil pro Jahr"
            value={
              monthlyOwnShare === null
                ? null
                : euroFormat.format(monthlyOwnShare * 12)
            }
            unit=""
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Die Leistungswerte sind Orientierungswerte. Bei häuslicher Pflege wird
          das Pflegegeld, im Pflegeheim der hinterlegte Pflegekassen-Zuschuss
          berücksichtigt.
        </p>
      </section>
      <InfoCard title="Pflegekosten einordnen">
        Die mögliche Unterstützung hängt von Pflegeform und Pflegegrad ab. Der
        Rechner bildet nur die angezeigten Orientierungswerte ab und ersetzt
        keine individuelle Beratung.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
