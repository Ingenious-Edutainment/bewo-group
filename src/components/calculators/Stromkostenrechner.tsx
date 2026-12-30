"use client";

import { useEffect, useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";
import {
  applyHouseholdElectricityTransfer,
  clearHouseholdElectricityTransfer,
  readHouseholdElectricityTransfer,
  type HouseholdElectricityTransfer,
} from "../../lib/householdDataTransfer";
import {
  calculateElectricityMeterCosts,
  type ElectricityMeterPeriod,
} from "../../lib/electricityMeterCosts";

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
  const [meterAmountInput, setMeterAmountInput] = useState("");
  const [meterPeriod, setMeterPeriod] =
    useState<ElectricityMeterPeriod>("monthly");
  const [dashboardTransfer, setDashboardTransfer] =
    useState<HouseholdElectricityTransfer | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setDashboardTransfer(readHouseholdElectricityTransfer());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function takeOverDashboardValues() {
    if (!dashboardTransfer) {
      return;
    }

    const applied = applyHouseholdElectricityTransfer(
      { consumption: consumptionInput },
      dashboardTransfer,
    );

    setConsumptionInput(applied.consumption);
    clearHouseholdElectricityTransfer();
    setDashboardTransfer(null);
  }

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
  const meterCosts = calculateElectricityMeterCosts(
    meterAmountInput,
    meterPeriod,
  );
  const validMeterCosts =
    meterCosts !== null &&
    Number.isFinite(meterCosts.monthly) &&
    Number.isFinite(meterCosts.yearly)
      ? meterCosts
      : null;
  const annualTotalElectricityCost =
    validAnnualElectricityCost !== null && validMeterCosts !== null
      ? validAnnualElectricityCost + validMeterCosts.yearly
      : null;
  const monthlyTotalElectricityCost =
    annualTotalElectricityCost === null
      ? null
      : annualTotalElectricityCost / 12;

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
        {dashboardTransfer ? (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-green-200 bg-green-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-green-950">
              Angaben aus dem Haushalts-Dashboard verfügbar.
              Bereits manuell ausgefüllte Felder bleiben unverändert.
              Übernommen wird nur der Jahresverbrauch in kWh.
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
          <CalculatorInput
            id="electricity-meter-cost"
            label="Stromzähler-Miete / Messentgelt"
            unit="€"
            value={meterAmountInput}
            onChange={setMeterAmountInput}
          />
          <CalculatorInput
            id="electricity-meter-period"
            label="Zeitraum für Zählerkosten"
            unit=""
            value={meterPeriod}
            onChange={(value) => {
              if (value === "monthly" || value === "yearly") {
                setMeterPeriod(value);
              }
            }}
            options={[
              { value: "monthly", label: "Monatlich" },
              { value: "yearly", label: "Jährlich" },
            ]}
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Nur eintragen, wenn die Zählerkosten separat berechnet werden und
          nicht bereits im Grundpreis enthalten sind.
        </p>
        <div className="mt-6 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <ResultCard
              title="Verbrauchskosten pro Jahr"
              value={
                validAnnualElectricityCost === null
                  ? null
                  : numberFormat.format(validAnnualElectricityCost)
              }
              unit="€"
            />
            <ResultCard
              title="Zusätzliche Zählerkosten pro Monat"
              value={
                validMeterCosts === null
                  ? null
                  : numberFormat.format(validMeterCosts.monthly)
              }
              unit="€"
            />
            <ResultCard
              title="Zusätzliche Zählerkosten pro Jahr"
              value={
                validMeterCosts === null
                  ? null
                  : numberFormat.format(validMeterCosts.yearly)
              }
              unit="€"
            />
            <ResultCard
              title="Gesamtkosten pro Monat"
              value={
                monthlyTotalElectricityCost === null
                  ? null
                  : numberFormat.format(monthlyTotalElectricityCost)
              }
              unit="€"
            />
          </div>
          <ResultCard
            title="Geschätzte Stromkosten pro Jahr"
            value={
              annualTotalElectricityCost === null
                ? null
                : numberFormat.format(annualTotalElectricityCost)
            }
            unit="€"
            description={
              validAnnualElectricityCost === null
                ? "Geben Sie Jahresverbrauch und Strompreis ein."
                : validMeterCosts === null
                  ? "Geben Sie einen gültigen Zählerkostenbetrag ein."
                  : `${consumptionInput} kWh × ${priceInput} € je kWh plus ${numberFormat.format(validMeterCosts.yearly)} € Zählerkosten pro Jahr`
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
