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

const monthlyBenefits: Record<string, number | null> = {
  "1": null,
  "2": 347,
  "3": 599,
  "4": 800,
  "5": 990,
};

const euroFormat = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export default function PflegegeldRechner() {
  const [careGrade, setCareGrade] = useState("");
  const monthlyBenefit =
    careGrade === "" ? undefined : monthlyBenefits[careGrade];

  return (
    <CalculatorLayout
      category="Pflege"
      title="Pflegegeld-Rechner"
      description="Ermitteln Sie einen monatlichen Orientierungsbetrag anhand des ausgewählten Pflegegrads."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Pflegegrad auswählen
        </h2>
        <div className="mt-6">
          <CalculatorInput
            id="care-grade"
            label="Pflegegrad"
            unit=""
            value={careGrade}
            onChange={setCareGrade}
            options={careGradeOptions}
          />
        </div>
        <div className="mt-6">
          <ResultCard
            title="Monatlicher Orientierungsbetrag"
            value={
              monthlyBenefit === undefined
                ? null
                : monthlyBenefit === null
                  ? "Pflegegeld derzeit nicht vorgesehen"
                  : euroFormat.format(monthlyBenefit)
            }
            unit=""
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Die angezeigten Beträge dienen der Orientierung. Maßgeblich sind die
          jeweils aktuellen Regelungen der Pflegeversicherung.
        </p>
      </section>

      <InfoCard title="Was ist Pflegegeld?">
        Pflegegeld ist eine Leistung der Pflegeversicherung für
        pflegebedürftige Personen, die zuhause gepflegt werden.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
