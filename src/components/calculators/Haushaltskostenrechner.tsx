"use client";

import { useEffect, useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  applyHouseholdCostTransfer,
  clearHouseholdCostTransfer,
  readHouseholdCostTransfer,
  type HouseholdCostTransfer,
} from "../../lib/householdDataTransfer";

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});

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

export default function Haushaltskostenrechner() {
  const [rentInput, setRentInput] = useState("");
  const [electricityInput, setElectricityInput] = useState("");
  const [heatingInput, setHeatingInput] = useState("");
  const [waterInput, setWaterInput] = useState("");
  const [additionalCostsInput, setAdditionalCostsInput] = useState("");
  const [customLabel, setCustomLabel] = useState("");
  const [customCostInput, setCustomCostInput] = useState("");
  const [dashboardTransfer, setDashboardTransfer] =
    useState<HouseholdCostTransfer | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setDashboardTransfer(readHouseholdCostTransfer());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function takeOverDashboardValues() {
    if (!dashboardTransfer) {
      return;
    }

    const applied = applyHouseholdCostTransfer(
      {
        rent: rentInput,
        electricity: electricityInput,
        heating: heatingInput,
        water: waterInput,
        additionalCosts: additionalCostsInput,
        customLabel,
        customCost: customCostInput,
      },
      dashboardTransfer,
    );

    setRentInput(applied.rent);
    setElectricityInput(applied.electricity);
    setHeatingInput(applied.heating);
    setWaterInput(applied.water);
    setAdditionalCostsInput(applied.additionalCosts);
    setCustomLabel(applied.customLabel);
    setCustomCostInput(applied.customCost);
    clearHouseholdCostTransfer();
    setDashboardTransfer(null);
  }

  const costInputs = [
    rentInput,
    electricityInput,
    heatingInput,
    waterInput,
    additionalCostsInput,
    customCostInput,
  ];
  const parsedCosts = costInputs.map(parseAmount);
  const hasInput =
    costInputs.some((value) => value.trim() !== "") ||
    customLabel.trim() !== "";
  const monthlyTotal =
    hasInput && parsedCosts.every((value) => value !== null)
      ? parsedCosts.reduce<number>((total, value) => total + (value ?? 0), 0)
      : null;
  const validMonthlyTotal =
    monthlyTotal !== null && Number.isFinite(monthlyTotal)
      ? monthlyTotal
      : null;
  const annualTotal =
    validMonthlyTotal === null ? null : validMonthlyTotal * 12;

  const breakdown = [
    ["Miete", parseAmount(rentInput)],
    ["Stromkosten", parseAmount(electricityInput)],
    ["Heizkosten", parseAmount(heatingInput)],
    ["Wasserkosten", parseAmount(waterInput)],
    ["Nebenkosten", parseAmount(additionalCostsInput)],
    [customLabel.trim() || "Zusatzposition", parseAmount(customCostInput)],
  ] as const;

  return (
    <CalculatorLayout
      category="Verbrauch"
      title="Haushaltskostenrechner"
      description="Schätzen Sie Ihre monatlichen und jährlichen Haushaltskosten mit einer frei benennbaren Zusatzposition."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Monatliche Kosten eingeben
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Nicht ausgefüllte Kostenfelder werden als 0 € gerechnet.
        </p>
        {dashboardTransfer ? (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-green-200 bg-green-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-green-950">
              Angaben aus dem Haushalts-Dashboard verfügbar.
              Bereits manuell ausgefüllte Felder bleiben unverändert.
            </p>
            <button
              type="button"
              onClick={takeOverDashboardValues}
              className="min-h-11 shrink-0 rounded-xl bg-green-700 px-4 py-2 text-sm font-bold text-white hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            >
              Angaben aus dem Haushalts-Dashboard übernehmen
            </button>
          </div>
        ) : (
          <p className="mt-5 text-sm leading-6 text-slate-600">
            Ohne Angaben aus dem Dashboard können Sie alle Werte weiterhin
            manuell eingeben.
          </p>
        )}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="household-rent"
            label="Miete pro Monat"
            unit="€"
            value={rentInput}
            onChange={setRentInput}
          />
          <CalculatorInput
            id="household-electricity"
            label="Stromkosten pro Monat"
            unit="€"
            value={electricityInput}
            onChange={setElectricityInput}
          />
          <CalculatorInput
            id="household-heating"
            label="Heizkosten pro Monat"
            unit="€"
            value={heatingInput}
            onChange={setHeatingInput}
          />
          <CalculatorInput
            id="household-water"
            label="Wasserkosten pro Monat"
            unit="€"
            value={waterInput}
            onChange={setWaterInput}
          />
          <CalculatorInput
            id="household-additional-costs"
            label="Monatliche Nebenkosten"
            unit="€"
            value={additionalCostsInput}
            onChange={setAdditionalCostsInput}
          />
          <div>
            <label
              htmlFor="household-custom-label"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Zusatzposition – Bezeichnung
            </label>
            <input
              id="household-custom-label"
              type="text"
              value={customLabel}
              onChange={(event) => setCustomLabel(event.target.value)}
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20"
            />
          </div>
          <CalculatorInput
            id="household-custom-cost"
            label="Zusatzposition – Kosten pro Monat"
            unit="€"
            value={customCostInput}
            onChange={setCustomCostInput}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Gesamte Haushaltskosten pro Monat"
            value={
              validMonthlyTotal === null
                ? null
                : numberFormat.format(validMonthlyTotal)
            }
            unit="€"
          />
          <ResultCard
            title="Gesamte Haushaltskosten pro Jahr"
            value={
              annualTotal === null || !Number.isFinite(annualTotal)
                ? null
                : numberFormat.format(annualTotal)
            }
            unit="€"
            description="Monatliche Haushaltskosten × 12"
          />
        </div>
        <div className="mt-6 rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-950">
            Einzelaufstellung pro Monat
          </h3>
          <dl className="mt-3 space-y-2 text-sm">
            {breakdown.map(([label, value], index) => (
              <div
                key={`${label}-${index}`}
                className="flex justify-between gap-4 text-slate-700"
              >
                <dt>{label}</dt>
                <dd className="font-medium">
                  {value === null ? "—" : formatAmount(value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <InfoCard title="Was sind Haushaltskosten?">
        Zu den Haushaltskosten zählen laufende Ausgaben für Wohnen, Energie und
        Versorgung. Nicht ausgefüllte Kostenfelder werden als 0 € gerechnet.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
