"use client";

import { useEffect, useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  getEnergyUnit,
  type ConsumptionType,
} from "../../utils/energyPriceProvider";
import {
  applyHouseholdConsumptionTransfer,
  clearHouseholdConsumptionTransfer,
  readHouseholdConsumptionTransfer,
  type HouseholdConsumptionTransfer,
  type HouseholdConsumptionKind,
} from "../../lib/householdDataTransfer";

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
  const [unit, setUnit] = useState<"kWh" | "Liter" | "m³">(
    getEnergyUnit("electricity"),
  );
  const [period, setPeriod] = useState("");
  const [kindTouched, setKindTouched] = useState(false);
  const [dashboardTransfer, setDashboardTransfer] =
    useState<HouseholdConsumptionTransfer | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setDashboardTransfer(readHouseholdConsumptionTransfer());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function takeOverDashboardValues() {
    if (!dashboardTransfer) {
      return;
    }

    const applied = applyHouseholdConsumptionTransfer(
      {
        area: areaInput,
        consumption: consumptionInput,
        kind: consumptionType as HouseholdConsumptionKind,
        unit,
        period,
      },
      dashboardTransfer,
      kindTouched,
    );

    setAreaInput(applied.area);
    setConsumptionInput(applied.consumption);
    setPeriod(applied.period);

    if (!kindTouched) {
      setConsumptionType(applied.kind);
      setUnit(applied.unit);
    }

    clearHouseholdConsumptionTransfer();
    setDashboardTransfer(null);
  }

  const area = parseNonNegativeNumber(areaInput);
  const consumption = parseNonNegativeNumber(consumptionInput);
  const selectedConsumptionType = consumptionTypes.find(
    (type) => type.value === consumptionType,
  );
  const hasValidInputs =
    area !== null &&
    area > 0 &&
    consumption !== null &&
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
        {dashboardTransfer ? (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-green-200 bg-green-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-green-950">
              Angaben aus dem Haushalts-Dashboard verfügbar.
              Bereits manuell ausgefüllte Felder bleiben unverändert.
              Übernommen werden Wohnfläche und Jahresverbrauch in kWh.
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
                setKindTouched(true);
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
            onChange={(value) => {
              if (value === "kWh" || value === "Liter" || value === "m³") {
                setUnit(value);
              }
            }}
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
