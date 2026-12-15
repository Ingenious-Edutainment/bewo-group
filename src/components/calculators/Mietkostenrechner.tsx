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

const heatingTypes = [
  { value: "Zentralheizung", label: "Zentralheizung" },
  { value: "Gas", label: "Gas" },
  { value: "Heizöl", label: "Heizöl" },
  { value: "Fernwärme", label: "Fernwärme" },
  { value: "Wärmepumpe", label: "Wärmepumpe" },
];

const expenseLabels = [
  ["Kaltmiete", "rent"],
  ["Nebenkosten", "additionalCosts"],
  ["Stromkosten", "electricity"],
  ["Wasserkosten", "water"],
  ["Heizkosten", "heating"],
  ["Garage", "garage"],
  ["Stellplatz", "parking"],
  ["Sonstige Kosten", "other"],
] as const;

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

export default function Mietkostenrechner() {
  const [rentInput, setRentInput] = useState("");
  const [additionalCostsInput, setAdditionalCostsInput] = useState("");
  const [electricityInput, setElectricityInput] = useState("");
  const [waterInput, setWaterInput] = useState("");
  const [heatingType, setHeatingType] = useState("");
  const [heatingInput, setHeatingInput] = useState("");
  const [garageInput, setGarageInput] = useState("");
  const [parkingInput, setParkingInput] = useState("");
  const [otherInput, setOtherInput] = useState("");

  const expenseInputs = [
    rentInput,
    additionalCostsInput,
    electricityInput,
    waterInput,
    heatingInput,
    garageInput,
    parkingInput,
    otherInput,
  ];
  const amounts = expenseInputs.map(parseAmount);
  const hasInput = expenseInputs.some((value) => value.trim() !== "");
  const monthlyTotal =
    hasInput && amounts.every((amount) => amount !== null)
      ? amounts.reduce<number>((total, amount) => total + (amount ?? 0), 0)
      : null;
  const validMonthlyTotal =
    monthlyTotal !== null && Number.isFinite(monthlyTotal)
      ? monthlyTotal
      : null;
  const annualTotal =
    validMonthlyTotal === null ? null : validMonthlyTotal * 12;
  const detailAmounts = amounts.map((amount) =>
    amount !== null && Number.isFinite(amount) ? amount : null,
  );

  return (
    <CalculatorLayout
      title="Mietkostenrechner"
      description="Ermitteln Sie Ihre monatlichen und jährlichen Wohnkosten aus Miete, Versorgungs- und Zusatzkosten."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Monatliche Wohnkosten
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="monthly-cold-rent"
            label="Monatliche Kaltmiete"
            unit="€"
            value={rentInput}
            onChange={setRentInput}
          />
          <CalculatorInput
            id="monthly-additional-costs"
            label="Monatliche Nebenkosten"
            unit="€"
            value={additionalCostsInput}
            onChange={setAdditionalCostsInput}
          />
          <CalculatorInput
            id="monthly-electricity-costs"
            label="Monatliche Stromkosten"
            unit="€"
            value={electricityInput}
            onChange={setElectricityInput}
          />
          <CalculatorInput
            id="monthly-water-costs"
            label="Monatliche Wasserkosten"
            unit="€"
            value={waterInput}
            onChange={setWaterInput}
          />
          <CalculatorInput
            id="heating-type"
            label="Heizungstyp"
            unit=""
            value={heatingType}
            onChange={setHeatingType}
            options={heatingTypes}
          />
          <CalculatorInput
            id="monthly-heating-costs"
            label="Heizkosten pro Monat"
            unit="€"
            value={heatingInput}
            onChange={setHeatingInput}
          />
          <CalculatorInput
            id="monthly-garage-costs"
            label="Garage (optional)"
            unit="€"
            value={garageInput}
            onChange={setGarageInput}
          />
          <CalculatorInput
            id="monthly-parking-costs"
            label="Stellplatz (optional)"
            unit="€"
            value={parkingInput}
            onChange={setParkingInput}
          />
          <CalculatorInput
            id="monthly-other-costs"
            label="Sonstige Kosten (optional)"
            unit="€"
            value={otherInput}
            onChange={setOtherInput}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Monatliche Wohnkosten"
            value={
              validMonthlyTotal === null
                ? null
                : numberFormat.format(validMonthlyTotal)
            }
            unit="€"
          />
          <ResultCard
            title="Jährliche Wohnkosten"
            value={
              annualTotal === null || !Number.isFinite(annualTotal)
                ? null
                : numberFormat.format(annualTotal)
            }
            unit="€"
            description="Monatliche Wohnkosten × 12"
          />
        </div>
        <div className="mt-6 rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-950">Einzelaufstellung pro Monat</h3>
          <dl className="mt-3 space-y-2 text-sm">
            {expenseLabels.map(([label], index) => (
              <div
                key={label}
                className="flex justify-between gap-4 text-slate-700"
              >
                <dt>{label}</dt>
                <dd className="font-medium">
                  {detailAmounts[index] === null
                    ? "—"
                    : formatAmount(detailAmounts[index] ?? 0)}
                </dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 border-t border-slate-200 pt-3 font-bold text-slate-950">
              <dt>Heizungstyp</dt>
              <dd>{heatingType || "Nicht ausgewählt"}</dd>
            </div>
          </dl>
        </div>
      </section>
      <InfoCard title="Was zählt zu den Wohnkosten?">
        Die monatlichen Wohnkosten umfassen die eingegebenen Wohn-, Energie-
        und Zusatzkosten. Nicht ausgefüllte Kostenfelder werden als 0 € gewertet.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
