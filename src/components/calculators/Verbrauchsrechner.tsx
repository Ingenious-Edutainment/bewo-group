"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  getEnergyUnit,
  type ConsumptionType,
} from "../../utils/energyPriceProvider";

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});

const unitOptions = [
  { value: "kWh", label: "kWh" },
  { value: "Liter", label: "Liter" },
  { value: "m³", label: "m³" },
];

const periodOptions = [
  { value: "month", label: "Monat" },
  { value: "year", label: "Jahr" },
];

const consumptionTypes = [
  { value: "electricity", label: "Strom" },
  { value: "heatPump", label: "Wärmepumpe" },
  { value: "gas", label: "Gas" },
  { value: "heatingOil", label: "Heizöl" },
  { value: "water", label: "Wasser" },
] satisfies { value: ConsumptionType; label: string }[];

function parseNonNegativeNumber(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function Verbrauchsrechner() {
  const [areaInput, setAreaInput] = useState("");
  const [consumptionInput, setConsumptionInput] = useState("");
  const [consumptionType, setConsumptionType] =
    useState<ConsumptionType>("electricity");
  const [unit, setUnit] = useState<string>(getEnergyUnit("electricity"));
  const [period, setPeriod] = useState("");

  const area = parseNonNegativeNumber(areaInput);
  const consumption = parseNonNegativeNumber(consumptionInput);
  const selectedConsumptionType = consumptionTypes.find(
    (type) => type.value === consumptionType,
  );
  const hasValidInputs =
    area !== null &&
    area > 0 &&
    consumption !== null &&
    unit !== "" &&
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
  const validAnnualConsumption =
    annualConsumption !== null && Number.isFinite(annualConsumption)
      ? annualConsumption
      : null;
  const validMonthlyConsumption =
    monthlyConsumption !== null && Number.isFinite(monthlyConsumption)
      ? monthlyConsumption
      : null;
  const validConsumptionPerSquareMeter =
    consumptionPerSquareMeter !== null &&
    Number.isFinite(consumptionPerSquareMeter)
      ? consumptionPerSquareMeter
      : null;
  const periodLabel = period === "month" ? "Monat" : "Jahr";

  return (
    <CalculatorLayout
      category="Verbrauch"
      title="Verbrauchsrechner"
      description="Berechnen Sie den Verbrauch pro Quadratmeter und vergleichen Sie Monats- und Jahresverbrauch."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Angaben zu Fläche und Verbrauch
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Wählen Sie Einheit und Zeitraum Ihres Verbrauchswerts aus.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="consumption-area"
            label="Wohnfläche"
            unit="m²"
            value={areaInput}
            onChange={setAreaInput}
          />
          <CalculatorInput
            id="consumption-amount"
            label="Verbrauch"
            unit={unit}
            value={consumptionInput}
            onChange={setConsumptionInput}
          />
          <CalculatorInput
            id="consumption-type"
            label="Verbrauchsart"
            unit=""
            value={consumptionType}
            onChange={(value) => {
              const selectedType = consumptionTypes.find(
                (type) => type.value === value,
              );
              if (selectedType) {
                setConsumptionType(selectedType.value);
                setUnit(getEnergyUnit(selectedType.value));
              }
            }}
            options={consumptionTypes.map(({ value, label }) => ({
              value,
              label,
            }))}
          />
          <CalculatorInput
            id="consumption-unit"
            label="Einheit"
            unit=""
            value={unit}
            onChange={setUnit}
            options={unitOptions}
          />
          <CalculatorInput
            id="consumption-period"
            label="Zeitraum"
            unit=""
            value={period}
            onChange={setPeriod}
            options={periodOptions}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Verbrauchsart"
            value={selectedConsumptionType?.label ?? null}
            unit=""
          />
          <ResultCard
            title="Gesamtverbrauch"
            value={
              hasValidInputs && consumption !== null
                ? numberFormat.format(consumption)
                : null
            }
            unit={`${unit || "Einheit"} pro ${periodLabel}`}
          />
          <ResultCard
            title="Verbrauch pro m²"
            value={
              validConsumptionPerSquareMeter === null
                ? null
                : numberFormat.format(validConsumptionPerSquareMeter)
            }
            unit={`${unit || "Einheit"}/m² pro ${periodLabel}`}
          />
          <ResultCard
            title="Monatsverbrauch"
            value={
              validMonthlyConsumption === null
                ? null
                : numberFormat.format(validMonthlyConsumption)
            }
            unit={`${unit || "Einheit"} pro Monat`}
          />
          <ResultCard
            title="Jahresverbrauch"
            value={
              validAnnualConsumption === null
                ? null
                : numberFormat.format(validAnnualConsumption)
            }
            unit={`${unit || "Einheit"} pro Jahr`}
          />
        </div>
      </section>

      <InfoCard title="Verbrauch pro Wohnfläche">
        Der Rechner teilt den eingegebenen Verbrauch durch die Wohnfläche und
        rechnet Monats- und Jahreswerte entsprechend Ihres ausgewählten
        Zeitraums um.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
