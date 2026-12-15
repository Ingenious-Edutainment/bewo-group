"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorLayout from "./CalculatorLayout";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});

function parseNonNegativeNumber(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function Kautionsrechner() {
  const [rentInput, setRentInput] = useState("");

  const monthlyColdRent = parseNonNegativeNumber(rentInput);
  const deposit =
    monthlyColdRent === null ? null : monthlyColdRent * 3;
  const validDeposit =
    deposit !== null && Number.isFinite(deposit) ? deposit : null;

  return (
    <CalculatorLayout
      title="Kautionsrechner"
      description="Berechnen Sie einen Orientierungswert für die Mietkaution auf Basis der monatlichen Kaltmiete."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Monatliche Kaltmiete eingeben
        </h2>
        <div className="mt-6">
          <CalculatorInput
            id="deposit-cold-rent"
            label="Monatliche Kaltmiete"
            unit="€"
            value={rentInput}
            onChange={setRentInput}
          />
        </div>
        <div className="mt-6">
          <ResultCard
            title="Maximale gesetzliche Mietkaution"
            value={validDeposit === null ? null : numberFormat.format(validDeposit)}
            unit="€"
            description={
              validDeposit === null
                ? "Geben Sie die monatliche Kaltmiete ein."
                : `3 × ${rentInput} € Kaltmiete`
            }
          />
        </div>
      </section>
      <InfoCard title="Wie wird die Mietkaution berechnet?">
        Der Rechner verwendet die vorgegebene Berechnung von drei monatlichen
        Kaltmieten als Orientierungswert. Prüfen Sie die für Ihren Mietvertrag
        geltenden Bedingungen.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
