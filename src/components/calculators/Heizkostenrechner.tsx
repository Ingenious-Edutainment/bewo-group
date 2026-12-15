"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  energyPriceNotice,
  getEnergyPrice,
  getEnergyUnit,
  type EnergyType,
} from "../../utils/energyPriceProvider";

const energyOptions = [
  { value: "gas", label: "Gas" },
  { value: "heatingOil", label: "Heizöl" },
  { value: "districtHeating", label: "Fernwärme" },
  { value: "heatPump", label: "Wärmepumpe" },
] satisfies { value: EnergyType; label: string }[];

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

export default function Heizkostenrechner() {
  const [areaInput, setAreaInput] = useState("");
  const [consumptionInput, setConsumptionInput] = useState("");
  const [energyType, setEnergyType] = useState<EnergyType>("gas");
  const [priceInput, setPriceInput] = useState(String(getEnergyPrice("gas")));
  const [period, setPeriod] = useState("");

  const area = parseNonNegativeNumber(areaInput);
  const consumption = parseNonNegativeNumber(consumptionInput);
  const pricePerUnit = parseNonNegativeNumber(priceInput);
  const selectedEnergy = energyOptions.find(
    (option) => option.value === energyType,
  );
  const consumptionUnit = getEnergyUnit(energyType);
  const energyTypeLabel = selectedEnergy?.label ?? "Energieart";
  const hasValidInputs =
    area !== null &&
    area > 0 &&
    consumption !== null &&
    pricePerUnit !== null &&
    selectedEnergy !== undefined &&
    period !== "";
  const annualConsumption =
    hasValidInputs && consumption !== null
      ? consumption * (period === "month" ? 12 : 1)
      : null;
  const monthlyConsumption =
    annualConsumption !== null ? annualConsumption / 12 : null;
  const consumptionPerSquareMeter =
    hasValidInputs && area !== null && consumption !== null
      ? consumption / area
      : null;
  const monthlyHeatingCost =
    monthlyConsumption !== null && pricePerUnit !== null
      ? monthlyConsumption * pricePerUnit
      : null;
  const annualHeatingCost =
    annualConsumption !== null && pricePerUnit !== null
      ? annualConsumption * pricePerUnit
      : null;
  const validConsumptionPerSquareMeter =
    consumptionPerSquareMeter !== null &&
    Number.isFinite(consumptionPerSquareMeter)
      ? consumptionPerSquareMeter
      : null;
  const validMonthlyHeatingCost =
    monthlyHeatingCost !== null && Number.isFinite(monthlyHeatingCost)
      ? monthlyHeatingCost
      : null;
  const validAnnualHeatingCost =
    annualHeatingCost !== null && Number.isFinite(annualHeatingCost)
      ? annualHeatingCost
      : null;
  const periodLabel = period === "month" ? "Monat" : "Jahr";

  return (
    <CalculatorLayout
      category="Energie"
      title="Heizkostenrechner"
      description="Schätzen Sie Ihren Verbrauch und Ihre Heizkosten anhand von Wohnfläche, Energieart, Zeitraum und Preis."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Angaben zum Heizverbrauch
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Wählen Sie Ihre Energieart. Der Preisvorschlag kann angepasst werden.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="heating-area"
            label="Wohnfläche"
            unit="m²"
            value={areaInput}
            onChange={setAreaInput}
          />
          <CalculatorInput
            id="heating-energy-type"
            label="Energieart"
            unit=""
            value={energyType}
            onChange={(value) => {
              const selectedOption = energyOptions.find(
                (option) => option.value === value,
              );
              if (selectedOption) {
                setEnergyType(selectedOption.value);
                setPriceInput(String(getEnergyPrice(selectedOption.value)));
              }
            }}
            options={energyOptions.map(({ value, label }) => ({
              value,
              label,
            }))}
          />
          <CalculatorInput
            id="heating-consumption"
            label="Verbrauch"
            unit={consumptionUnit}
            value={consumptionInput}
            onChange={setConsumptionInput}
          />
          <CalculatorInput
            id="heating-period"
            label="Zeitraum"
            unit=""
            value={period}
            onChange={setPeriod}
            options={[
              { value: "month", label: "Monat" },
              { value: "year", label: "Jahr" },
            ]}
          />
          <CalculatorInput
            id="heating-price"
            label={`Preis pro ${consumptionUnit}`}
            unit="€"
            value={priceInput}
            onChange={setPriceInput}
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {energyPriceNotice}
        </p>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Gesamtverbrauch"
            value={
              !hasValidInputs || consumption === null
                ? null
                : numberFormat.format(consumption)
            }
            unit={`${consumptionUnit} pro ${periodLabel}`}
            description={
              !hasValidInputs
                ? "Geben Sie Wohnfläche, Verbrauch, Zeitraum und Preis ein."
                : `${energyTypeLabel} · ${areaInput} m² Wohnfläche`
            }
          />
          <ResultCard
            title="Verbrauch pro m²"
            value={
              validConsumptionPerSquareMeter === null
                ? null
                : numberFormat.format(validConsumptionPerSquareMeter)
            }
            unit={`${consumptionUnit}/m² pro ${periodLabel}`}
          />
          <ResultCard
            title="Heizkosten pro Monat"
            value={
              validMonthlyHeatingCost === null
                ? null
                : numberFormat.format(validMonthlyHeatingCost)
            }
            unit="€"
          />
          <ResultCard
            title="Heizkosten pro Jahr"
            value={
              validAnnualHeatingCost === null
                ? null
                : numberFormat.format(validAnnualHeatingCost)
            }
            unit="€"
          />
        </div>
      </section>

      <InfoCard title="Was sind Heizkosten?">
        Die Heizkosten hängen von Wohnfläche, Energieverbrauch und dem
        Energiepreis ab. Der Rechner liefert eine vereinfachte Schätzung der
        jährlichen Kosten.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
