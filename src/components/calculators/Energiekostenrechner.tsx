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

const euroFormat = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

const energyOptions = [
  { value: "gas", label: "Gas" },
  { value: "heatingOil", label: "Heizöl" },
  { value: "districtHeating", label: "Fernwärme" },
  { value: "heatPump", label: "Wärmepumpe" },
] satisfies { value: EnergyType; label: string }[];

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

export default function Energiekostenrechner() {
  const [areaInput, setAreaInput] = useState("");
  const [peopleInput, setPeopleInput] = useState("");
  const [electricityConsumptionInput, setElectricityConsumptionInput] =
    useState("");
  const [heatingConsumptionInput, setHeatingConsumptionInput] = useState("");
  const [energyType, setEnergyType] = useState<EnergyType>("gas");

  const area = parseNonNegativeNumber(areaInput);
  const people = parsePositiveInteger(peopleInput);
  const electricityConsumption = parseNonNegativeNumber(
    electricityConsumptionInput,
  );
  const heatingConsumption = parseNonNegativeNumber(heatingConsumptionInput);
  const heatingUnit = getEnergyUnit(energyType);
  const annualHeatingKwh =
    heatingConsumption === null
      ? null
      : energyType === "gas"
        ? heatingConsumption *
          GAS_CALORIFIC_VALUE_KWH_PER_M3 *
          GAS_CONDITIONING_FACTOR
        : energyType === "heatingOil"
          ? heatingConsumption * HEATING_OIL_KWH_PER_LITER
          : heatingConsumption;
  const electricityCost =
    electricityConsumption === null
      ? null
      : electricityConsumption * getEnergyPrice("electricity");
  const heatingCost =
    heatingConsumption === null
      ? null
      : energyType === "heatingOil"
        ? heatingConsumption * getEnergyPrice("heatingOil")
        : annualHeatingKwh === null
          ? null
          : annualHeatingKwh * getEnergyPrice(energyType);
  const annualCost =
    electricityCost !== null && heatingCost !== null
      ? electricityCost + heatingCost
      : null;
  const validAnnualCost =
    annualCost !== null && Number.isFinite(annualCost) ? annualCost : null;
  const annualTotalKwh =
    electricityConsumption !== null && annualHeatingKwh !== null
      ? electricityConsumption + annualHeatingKwh
      : null;
  const validMonthlyCost =
    validAnnualCost === null ? null : validAnnualCost / 12;
  const costPerPerson =
    validAnnualCost !== null && people !== null
      ? validAnnualCost / people
      : null;
  const costPerSquareMeter =
    validAnnualCost !== null && area !== null && area > 0
      ? validAnnualCost / area
      : null;
  const consumptionPerSquareMeter =
    annualTotalKwh !== null && area !== null && area > 0
      ? annualTotalKwh / area
      : null;

  return (
    <CalculatorLayout
      category="Energie"
      title="Energiekostenrechner"
      description="Schätzen Sie jährliche und monatliche Energiekosten anhand von Verbrauch, Wohnfläche, Haushaltsgröße und Energieart."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Jährliche Verbräuche und Haushaltsdaten
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="annual-energy-area"
            label="Wohnfläche"
            unit="m²"
            value={areaInput}
            onChange={setAreaInput}
          />
          <CalculatorInput
            id="annual-energy-people"
            label="Personenzahl"
            unit="Personen"
            value={peopleInput}
            onChange={setPeopleInput}
          />
          <CalculatorInput
            id="annual-electricity-consumption"
            label="Jährlicher Stromverbrauch"
            unit="kWh"
            value={electricityConsumptionInput}
            onChange={setElectricityConsumptionInput}
          />
          <CalculatorInput
            id="annual-heating-energy-type"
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
            id="annual-heating-consumption"
            label="Jährlicher Heizverbrauch"
            unit={heatingUnit}
            value={heatingConsumptionInput}
            onChange={setHeatingConsumptionInput}
          />
        </div>
        <div className="mt-6 grid gap-4">
          <ResultCard
            title="Jährliche Energiekosten"
            value={
              validAnnualCost === null ? null : euroFormat.format(validAnnualCost)
            }
            unit=""
            description={
              validAnnualCost === null
                ? "Geben Sie Strom- und Heizverbrauch ein."
                : `Strom und ${energyOptions.find((option) => option.value === energyType)?.label ?? "Heizung"}`
            }
          />
          <ResultCard
            title="Monatliche Energiekosten"
            value={
              validMonthlyCost === null
                ? null
                : euroFormat.format(validMonthlyCost)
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
          <ResultCard
            title="Kosten pro m² und Jahr"
            value={
              costPerSquareMeter === null ||
              !Number.isFinite(costPerSquareMeter)
                ? null
                : euroFormat.format(costPerSquareMeter)
            }
            unit=""
          />
          <ResultCard
            title="Verbrauch pro m² und Jahr"
            value={
              consumptionPerSquareMeter === null ||
              !Number.isFinite(consumptionPerSquareMeter)
                ? null
                : new Intl.NumberFormat("de-DE", {
                    maximumFractionDigits: 2,
                  }).format(consumptionPerSquareMeter)
            }
            unit="kWh/m²"
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {energyPriceNotice}
        </p>
      </section>
      <InfoCard title="So werden die Energiekosten geschätzt">
        Verwendet werden lokale BEWO-Orientierungswerte. Gas wird aus m³ in kWh
        umgerechnet; für Heizöl gilt eine vereinfachte Umrechnung von 10 kWh je
        Liter.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
