"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  getBaseFee,
  getWaterPrice,
  getWasteWaterPrice,
  waterPriceNotice,
} from "../../utils/waterPriceProvider";

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});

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

function parsePositiveInteger(value: string): number | null {
  const parsed = parseNonNegativeNumber(value);
  return parsed !== null && Number.isInteger(parsed) && parsed > 0
    ? parsed
    : null;
}

export default function Wasserkostenrechner() {
  const [postalCode, setPostalCode] = useState("");
  const [consumptionInput, setConsumptionInput] = useState("");
  const [peopleInput, setPeopleInput] = useState("");
  const [waterPriceInput, setWaterPriceInput] = useState(
    String(getWaterPrice()),
  );
  const [wasteWaterPriceInput, setWasteWaterPriceInput] = useState(
    String(getWasteWaterPrice()),
  );
  const [baseFeeInput, setBaseFeeInput] = useState(String(getBaseFee()));

  const annualConsumption = parseNonNegativeNumber(consumptionInput);
  const people = parsePositiveInteger(peopleInput);
  const waterPrice = parseNonNegativeNumber(waterPriceInput);
  const wasteWaterPrice = parseNonNegativeNumber(wasteWaterPriceInput);
  const baseFee = parseNonNegativeNumber(baseFeeInput);
  const hasValidPrices =
    waterPrice !== null && wasteWaterPrice !== null && baseFee !== null;
  const annualWaterCost =
    annualConsumption !== null && waterPrice !== null
      ? annualConsumption * waterPrice
      : null;
  const annualWasteWaterCost =
    annualConsumption !== null && wasteWaterPrice !== null
      ? annualConsumption * wasteWaterPrice
      : null;
  const annualTotal =
    annualWaterCost !== null &&
    annualWasteWaterCost !== null &&
    baseFee !== null
      ? annualWaterCost + annualWasteWaterCost + baseFee
      : null;
  const validAnnualWaterCost =
    annualWaterCost !== null && Number.isFinite(annualWaterCost)
      ? annualWaterCost
      : null;
  const validAnnualWasteWaterCost =
    annualWasteWaterCost !== null && Number.isFinite(annualWasteWaterCost)
      ? annualWasteWaterCost
      : null;
  const validAnnualTotal =
    annualTotal !== null && Number.isFinite(annualTotal) ? annualTotal : null;
  const averageMonthlyCost =
    validAnnualTotal === null ? null : validAnnualTotal / 12;
  const costPerPerson =
    validAnnualTotal !== null && people !== null
      ? validAnnualTotal / people
      : null;

  return (
    <CalculatorLayout
      category="Verbrauch"
      title="Wasserkostenrechner"
      description="Schätzen Sie Wasser-, Abwasser- und Grundkosten anhand Ihres Jahresverbrauchs und lokaler BEWO-Orientierungswerte."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Verbrauch und Preise eingeben
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Die PLZ ist optional und dient derzeit nur als Eingabe, nicht zur
          Preisermittlung.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="water-postal-code"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              PLZ (optional)
            </label>
            <div className="rounded-xl border border-slate-300 bg-white shadow-sm transition focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-700/20">
              <input
                id="water-postal-code"
                name="water-postal-code"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={postalCode}
                onChange={(event) => setPostalCode(event.target.value)}
                className="min-h-12 w-full rounded-xl bg-transparent px-4 py-3 text-base text-slate-950 outline-none"
              />
            </div>
          </div>
          <CalculatorInput
            id="water-consumption"
            label="Verbrauch pro Jahr"
            unit="m³"
            value={consumptionInput}
            onChange={setConsumptionInput}
          />
          <CalculatorInput
            id="water-people"
            label="Personen im Haushalt"
            unit="Personen"
            value={peopleInput}
            onChange={setPeopleInput}
          />
          <CalculatorInput
            id="water-price"
            label="Wasserpreis pro m³"
            unit="€"
            value={waterPriceInput}
            onChange={setWaterPriceInput}
          />
          <CalculatorInput
            id="waste-water-price"
            label="Abwasserpreis pro m³"
            unit="€"
            value={wasteWaterPriceInput}
            onChange={setWasteWaterPriceInput}
          />
          <CalculatorInput
            id="water-base-fee"
            label="Grundgebühr pro Jahr"
            unit="€"
            value={baseFeeInput}
            onChange={setBaseFeeInput}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Wasserkosten pro Jahr"
            value={
              validAnnualWaterCost === null
                ? null
                : euroFormat.format(validAnnualWaterCost)
            }
            unit=""
            description={
              annualConsumption === null || waterPrice === null
                ? "Geben Sie Verbrauch und Wasserpreis ein."
                : `${numberFormat.format(annualConsumption)} m³ × ${numberFormat.format(waterPrice)} €/m³`
            }
          />
          <ResultCard
            title="Abwasserkosten pro Jahr"
            value={
              validAnnualWasteWaterCost === null
                ? null
                : euroFormat.format(validAnnualWasteWaterCost)
            }
            unit=""
            description={
              annualConsumption === null || wasteWaterPrice === null
                ? "Geben Sie Verbrauch und Abwasserpreis ein."
                : `${numberFormat.format(annualConsumption)} m³ × ${numberFormat.format(wasteWaterPrice)} €/m³`
            }
          />
          <ResultCard
            title="Grundgebühr pro Jahr"
            value={
              !hasValidPrices || baseFee === null
                ? null
                : euroFormat.format(baseFee)
            }
            unit=""
          />
          <ResultCard
            title="Gesamtkosten pro Jahr"
            value={
              validAnnualTotal === null ? null : euroFormat.format(validAnnualTotal)
            }
            unit=""
          />
          <ResultCard
            title="Durchschnitt pro Monat"
            value={
              averageMonthlyCost === null
                ? null
                : euroFormat.format(averageMonthlyCost)
            }
            unit=""
          />
          <ResultCard
            title="Kosten pro Person und Jahr"
            value={
              costPerPerson === null || !Number.isFinite(costPerPerson)
                ? null
                : euroFormat.format(costPerPerson)
            }
            unit=""
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {waterPriceNotice}
        </p>
      </section>

      <InfoCard title="Wasser-, Abwasser- und Grundkosten">
        Wasser wird nach Verbrauch berechnet. Abwasser orientiert sich hier am
        Wasserverbrauch; die Grundgebühr fällt jährlich unabhängig davon an.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
