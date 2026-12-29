"use client";

import { useEffect, useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  energyPriceNotice,
  getEnergyPrice,
  getEnergyUnit,
} from "../../utils/energyPriceProvider";
import {
  applyHouseholdHeatingTransfer,
  clearHouseholdHeatingTransfer,
  readHouseholdHeatingTransfer,
  type HouseholdHeatingEnergyType,
  type HouseholdHeatingTransfer,
} from "../../lib/householdDataTransfer";

const energyOptions = [
  { value: "gas", label: "Gas" },
  { value: "heatingOil", label: "Heizöl" },
  { value: "districtHeating", label: "Fernwärme" },
  { value: "heatPump", label: "Wärmepumpe" },
] satisfies { value: HouseholdHeatingEnergyType; label: string }[];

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
  const [energyType, setEnergyType] =
    useState<HouseholdHeatingEnergyType>("gas");
  const [priceInput, setPriceInput] = useState(String(getEnergyPrice("gas")));
  const [period, setPeriod] = useState("");
  const [energyTypeTouched, setEnergyTypeTouched] = useState(false);
  const [dashboardTransfer, setDashboardTransfer] =
    useState<HouseholdHeatingTransfer | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setDashboardTransfer(readHouseholdHeatingTransfer());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function takeOverDashboardValues() {
    if (!dashboardTransfer) {
      return;
    }

    const applied = applyHouseholdHeatingTransfer(
      { area: areaInput, consumption: consumptionInput, energyType, period },
      dashboardTransfer,
      energyTypeTouched,
    );

    setAreaInput(applied.area);
    setConsumptionInput(applied.consumption);
    setPeriod(applied.period);

    if (!energyTypeTouched) {
      setEnergyType(applied.energyType);
      setPriceInput(String(getEnergyPrice(applied.energyType)));
    }

    clearHouseholdHeatingTransfer();
    setDashboardTransfer(null);
  }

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
        {dashboardTransfer ? (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-green-200 bg-green-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-green-950">
              Angaben aus dem Haushalts-Dashboard verfügbar.
              Bereits manuell ausgefüllte Felder bleiben unverändert.
              Die Verbräuche werden als Jahreswerte übernommen.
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
                setEnergyTypeTouched(true);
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
