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
} from "../../utils/energyPriceProvider";

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});

const euroFormat = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

const consumptionModes = [
  { value: "m3", label: "m³" },
  { value: "kwh", label: "kWh" },
];

function parseNonNegativeNumber(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function Gaskostenrechner() {
  const [consumptionInput, setConsumptionInput] = useState("");
  const [consumptionMode, setConsumptionMode] = useState("m3");
  const [areaInput, setAreaInput] = useState("");
  const [calorificValueInput, setCalorificValueInput] = useState(
    String(GAS_CALORIFIC_VALUE_KWH_PER_M3),
  );
  const [conditioningFactorInput, setConditioningFactorInput] =
    useState(String(GAS_CONDITIONING_FACTOR));
  const [priceInput, setPriceInput] = useState(String(getEnergyPrice("gas")));

  const consumption = parseNonNegativeNumber(consumptionInput);
  const area = parseNonNegativeNumber(areaInput);
  const calorificValue = parseNonNegativeNumber(calorificValueInput);
  const conditioningFactor = parseNonNegativeNumber(conditioningFactorInput);
  const pricePerKilowattHour = parseNonNegativeNumber(priceInput);
  const hasValidInputs =
    consumption !== null &&
    pricePerKilowattHour !== null &&
    (consumptionMode === "kwh" ||
      (calorificValue !== null && conditioningFactor !== null));
  const annualConsumptionInM3 =
    hasValidInputs && consumptionMode === "m3" ? consumption : null;
  const annualConsumptionInKwh =
    !hasValidInputs || consumption === null
      ? null
      : consumptionMode === "m3"
        ? consumption * (calorificValue ?? 0) * (conditioningFactor ?? 0)
        : consumption;
  const annualCost =
    annualConsumptionInKwh !== null && pricePerKilowattHour !== null
      ? annualConsumptionInKwh * pricePerKilowattHour
      : null;
  const validKwh =
    annualConsumptionInKwh !== null && Number.isFinite(annualConsumptionInKwh)
      ? annualConsumptionInKwh
      : null;
  const validCost =
    annualCost !== null && Number.isFinite(annualCost) ? annualCost : null;
  const consumptionPerSquareMeter =
    validKwh !== null && area !== null && area > 0 ? validKwh / area : null;
  const validConsumptionPerSquareMeter =
    consumptionPerSquareMeter !== null &&
    Number.isFinite(consumptionPerSquareMeter)
      ? consumptionPerSquareMeter
      : null;

  return (
    <CalculatorLayout
      category="Energie"
      title="Gaskostenrechner"
      description="Schätzen Sie Gasverbrauch und Kosten anhand von m³ oder kWh und Ihrem Gaspreis."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Jahresverbrauch und Gaspreis
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Bei m³-Eingabe wird der Verbrauch mit Brennwert und Zustandszahl in
          kWh umgerechnet.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="gas-consumption-mode"
            label="Eingabe in"
            unit=""
            value={consumptionMode}
            onChange={setConsumptionMode}
            options={consumptionModes}
          />
          <CalculatorInput
            id="gas-consumption"
            label="Jahresverbrauch"
            unit={consumptionMode === "m3" ? "m³" : "kWh"}
            value={consumptionInput}
            onChange={setConsumptionInput}
          />
          {consumptionMode === "m3" && (
            <>
              <CalculatorInput
                id="gas-calorific-value"
                label="Brennwert"
                unit="kWh/m³"
                value={calorificValueInput}
                onChange={setCalorificValueInput}
              />
              <CalculatorInput
                id="gas-conditioning-factor"
                label="Zustandszahl"
                unit=""
                value={conditioningFactorInput}
                onChange={setConditioningFactorInput}
              />
            </>
          )}
          <CalculatorInput
            id="gas-price"
            label="Gaspreis pro kWh"
            unit="€"
            value={priceInput}
            onChange={setPriceInput}
          />
          <CalculatorInput
            id="gas-area"
            label="Wohnfläche (optional)"
            unit="m²"
            value={areaInput}
            onChange={setAreaInput}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Verbrauch in m³ pro Jahr"
            value={
              annualConsumptionInM3 === null
                ? null
                : numberFormat.format(annualConsumptionInM3)
            }
            unit="m³"
          />
          <ResultCard
            title="Verbrauch in kWh pro Jahr"
            value={validKwh === null ? null : numberFormat.format(validKwh)}
            unit="kWh"
            description={
              annualConsumptionInM3 === null
                ? "Bei direkter kWh-Eingabe entspricht der Verbrauch dem eingegebenen Wert."
                : `${numberFormat.format(annualConsumptionInM3)} m³ × ${calorificValueInput} kWh/m³ × ${conditioningFactorInput}`
            }
          />
          <ResultCard
            title="Kosten pro Monat"
            value={validCost === null ? null : euroFormat.format(validCost / 12)}
            unit=""
          />
          <ResultCard
            title="Kosten pro Jahr"
            value={validCost === null ? null : euroFormat.format(validCost)}
            unit=""
          />
          <ResultCard
            title="Verbrauch pro m² und Jahr"
            value={
              validConsumptionPerSquareMeter === null
                ? null
                : numberFormat.format(validConsumptionPerSquareMeter)
            }
            unit="kWh/m²"
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {energyPriceNotice}
        </p>
      </section>
      <InfoCard title="Gasverbrauch umrechnen">
        {`Für die Umrechnung gilt: m³ × Brennwert × Zustandszahl = kWh. Die Vorschlagswerte sind ${numberFormat.format(GAS_CALORIFIC_VALUE_KWH_PER_M3)} kWh/m³ und ${numberFormat.format(GAS_CONDITIONING_FACTOR)} und können angepasst werden.`}
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
