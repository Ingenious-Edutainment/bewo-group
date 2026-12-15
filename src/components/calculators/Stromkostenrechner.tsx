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

function parseNonNegativeNumber(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function Stromkostenrechner() {
  const [consumptionInput, setConsumptionInput] = useState("");
  const [priceInput, setPriceInput] = useState("");

  const annualConsumption = parseNonNegativeNumber(consumptionInput);
  const pricePerKilowattHour = parseNonNegativeNumber(priceInput);
  const annualElectricityCost =
    annualConsumption !== null && pricePerKilowattHour !== null
      ? annualConsumption * pricePerKilowattHour
      : null;
  const validAnnualElectricityCost =
    annualElectricityCost !== null && Number.isFinite(annualElectricityCost)
      ? annualElectricityCost
      : null;

  return (
    <CalculatorLayout
      category="Energie"
      title="Stromkostenrechner"
      description="Berechnen Sie Ihre geschätzten jährlichen Stromkosten aus Verbrauch und Strompreis."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Stromverbrauch eingeben
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Geben Sie Ihren Jahresverbrauch und den Preis je Kilowattstunde ein.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="electricity-consumption"
            label="Jahresverbrauch"
            unit="kWh"
            value={consumptionInput}
            onChange={setConsumptionInput}
          />
          <CalculatorInput
            id="electricity-price"
            label="Strompreis je kWh"
            unit="€"
            value={priceInput}
            onChange={setPriceInput}
          />
        </div>
        <div className="mt-6">
          <ResultCard
            title="Geschätzte Stromkosten pro Jahr"
            value={
              validAnnualElectricityCost === null
                ? null
                : numberFormat.format(validAnnualElectricityCost)
            }
            unit="€"
            description={
              validAnnualElectricityCost === null
                ? "Geben Sie Jahresverbrauch und Strompreis ein."
                : `${consumptionInput} kWh × ${priceInput} € je kWh`
            }
          />
        </div>
      </section>

      <InfoCard title="Wie entstehen Stromkosten?">
        Die Stromkosten ergeben sich aus dem individuellen Verbrauch und dem
        aktuellen Strompreis je Kilowattstunde.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
