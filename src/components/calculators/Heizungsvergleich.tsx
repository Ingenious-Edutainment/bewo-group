"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  energyPriceNotice,
  GAS_CALORIFIC_VALUE_KWH_PER_M3,
  GAS_CONDITIONING_FACTOR,
  getEnergyPrice,
  getEnergyUnit,
  HEATING_OIL_KWH_PER_LITER,
  type EnergyType,
} from "../../utils/energyPriceProvider";

const energyOptions = [
  { value: "gas", label: "Gas" },
  { value: "heatingOil", label: "Heizöl" },
  { value: "districtHeating", label: "Fernwärme" },
  { value: "heatPump", label: "Wärmepumpe" },
  { value: "electricity", label: "Strom" },
] satisfies { value: EnergyType; label: string }[];

const euroFormat = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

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

function getConsumptionInKwh(consumption: number, energyType: EnergyType) {
  if (energyType === "gas") {
    return consumption * GAS_CALORIFIC_VALUE_KWH_PER_M3 * GAS_CONDITIONING_FACTOR;
  }

  if (energyType === "heatingOil") {
    return consumption * HEATING_OIL_KWH_PER_LITER;
  }

  return consumption;
}

function getAnnualCostFromKwh(consumptionKwh: number, energyType: EnergyType) {
  if (energyType === "heatingOil") {
    return (consumptionKwh / HEATING_OIL_KWH_PER_LITER) *
      getEnergyPrice("heatingOil");
  }

  return consumptionKwh * getEnergyPrice(energyType);
}

export default function Heizungsvergleich() {
  const [energyType, setEnergyType] = useState<EnergyType>("gas");
  const [consumptionInput, setConsumptionInput] = useState("");
  const [areaInput, setAreaInput] = useState("");

  const consumption = parseNonNegativeNumber(consumptionInput);
  const area = parseNonNegativeNumber(areaInput);
  const consumptionUnit = getEnergyUnit(energyType);
  const annualConsumptionKwh =
    consumption === null ? null : getConsumptionInKwh(consumption, energyType);
  const annualCost =
    consumption === null
      ? null
      : getAnnualCostFromKwh(annualConsumptionKwh ?? 0, energyType);
  const validAnnualCost =
    annualCost !== null && Number.isFinite(annualCost) ? annualCost : null;
  const costPerSquareMeter =
    validAnnualCost !== null && area !== null && area > 0
      ? validAnnualCost / area
      : null;
  const validCostPerSquareMeter =
    costPerSquareMeter !== null && Number.isFinite(costPerSquareMeter)
      ? costPerSquareMeter
      : null;
  const selectedEnergyLabel =
    energyOptions.find((option) => option.value === energyType)?.label ??
    "Energieart";

  return (
    <CalculatorLayout
      category="Verbrauch"
      title="Heizungsvergleich"
      description="Vergleichen Sie den geschätzten Verbrauch und die jährlichen Kosten verschiedener Energiearten."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          1. Energieart auswählen
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="heating-comparison-type"
            label="Energieart"
            unit=""
            value={energyType}
            onChange={(value) => {
              const selected = energyOptions.find(
                (option) => option.value === value,
              );
              if (selected) {
                setEnergyType(selected.value);
              }
            }}
            options={energyOptions}
          />
          <CalculatorInput
            id="heating-comparison-consumption"
            label={`Jahresverbrauch (${selectedEnergyLabel})`}
            unit={consumptionUnit}
            value={consumptionInput}
            onChange={setConsumptionInput}
          />
          <CalculatorInput
            id="heating-comparison-area"
            label="Wohnfläche (optional)"
            unit="m²"
            value={areaInput}
            onChange={setAreaInput}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Verbrauch pro Jahr"
            value={
              consumption === null ? null : numberFormat.format(consumption)
            }
            unit={consumptionUnit}
          />
          <ResultCard
            title="Umgerechneter Verbrauch pro Jahr"
            value={
              annualConsumptionKwh === null
                ? null
                : numberFormat.format(annualConsumptionKwh)
            }
            unit="kWh"
          />
          <ResultCard
            title="Kosten pro Monat"
            value={
              validAnnualCost === null
                ? null
                : euroFormat.format(validAnnualCost / 12)
            }
            unit=""
          />
          <ResultCard
            title="Kosten pro Jahr"
            value={
              validAnnualCost === null ? null : euroFormat.format(validAnnualCost)
            }
            unit=""
          />
          <ResultCard
            title="Kosten pro m² und Jahr"
            value={
              validCostPerSquareMeter === null
                ? null
                : euroFormat.format(validCostPerSquareMeter)
            }
            unit=""
          />
        </div>
        <h3 className="mt-8 text-lg font-bold text-slate-950">
          Vergleich zu alternativen Energiearten
        </h3>
        <div className="mt-4 grid gap-4">
          {energyOptions
            .filter((option) => option.value !== energyType)
            .map((option) => (
              <ResultCard
                key={option.value}
                title={`Geschätzte Kosten ${option.label} pro Jahr`}
                value={
                  annualConsumptionKwh === null
                    ? null
                    : euroFormat.format(
                        getAnnualCostFromKwh(
                          annualConsumptionKwh,
                          option.value,
                        ),
                      )
                }
                unit=""
              />
            ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {energyPriceNotice} Gas wird mit Brennwert 10,5 und Zustandszahl 0,95
          umgerechnet; Heizöl vereinfacht mit 10 kWh je Liter.
        </p>
      </section>
      <InfoCard title="Was zeigt der Heizungsvergleich?">
        Die Kosten sind vereinfachte Schätzungen auf Basis der BEWO-Standardpreise.
        Die Vergleichswerte beziehen sich auf denselben umgerechneten
        Energieverbrauch.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
