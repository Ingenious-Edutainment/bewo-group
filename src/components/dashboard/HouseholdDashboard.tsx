"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  clearHouseholdCostTransfer,
  clearHouseholdElectricityTransfer,
  clearHouseholdConsumptionTransfer,
  clearHouseholdHeatingTransfer,
  clearHouseholdWaterTransfer,
  saveHouseholdCostTransfer,
  saveHouseholdElectricityTransfer,
  saveHouseholdConsumptionTransfer,
  saveHouseholdHeatingTransfer,
  saveHouseholdWaterTransfer,
} from "../../lib/householdDataTransfer";
import CalculatorInput from "../calculators/CalculatorInput";
import CalculatorDisclaimer from "../calculators/CalculatorDisclaimer";
import {
  getEnergyPrice,
  getEnergyUnit,
  type EnergyType,
} from "../../utils/energyPriceProvider";
import {
  getBaseFee,
  getWaterPrice,
  getWasteWaterPrice,
} from "../../utils/waterPriceProvider";
import {
  calculateUviInsights,
  calculateUviScore,
  calculateProjectedUvi,
  createActionPlan,
  createMilestones,
  getQuickWins,
  getStrongestNegativeFactor,
  getStrongestPositiveFactor,
  getUviFactors,
  getUviRecommendations,
  type UviGrade,
} from "../../utils/uviEngine";
import InsightsCard, { type HouseholdInsight } from "./InsightsCard";
import UviIntelligenceCard from "./UviIntelligenceCard";
import UviActionPlanCard from "./UviActionPlanCard";
import UviScenarioSimulator from "./UviScenarioSimulator";
import HouseholdReportCard from "./HouseholdReportCard";
import HouseholdVaultCard from "./HouseholdVaultCard";
import HouseholdHealthCard from "./HouseholdHealthCard";
import HouseholdRiskCard from "./HouseholdRiskCard";
import HouseholdSustainabilityCard from "./HouseholdSustainabilityCard";
import HouseholdDnaCard from "./HouseholdDnaCard";
import HouseholdAdvisorCard from "./HouseholdAdvisorCard";
import HouseholdStrategyCard from "./HouseholdStrategyCard";
import ScoreExplainabilityCard from "./ScoreExplainabilityCard";
import HouseholdBenchmarkCard from "./HouseholdBenchmarkCard";
import HouseholdOpportunityCard from "./HouseholdOpportunityCard";
import ScenarioLabCard from "./ScenarioLabCard";
import HouseholdWorkspaceCard from "./HouseholdWorkspaceCard";
import PlatformStructure from "./PlatformStructure";
import AdPlaceholder from "../advertising/AdPlaceholder";
import SmartMeterRoadmapCard from "./SmartMeterRoadmapCard";
import HouseholdTimelineCard from "./HouseholdTimelineCard";
import { calculateHouseholdAssessment, type ScenarioControls } from "../../utils/uviScenarioEngine";
import type { ScenarioType } from "../../utils/scenarioLabEngine";

const energyOptions = [
  { value: "gas", label: "Gas" },
  { value: "heatingOil", label: "Heizöl" },
  { value: "districtHeating", label: "Fernwärme" },
  { value: "heatPump", label: "Wärmepumpe" },
] satisfies { value: EnergyType; label: string }[];

const householdTools = [
  {
    title: "Haushaltskostenrechner",
    href: "/haushaltskostenrechner",
    description:
      "Miete, Strom, Heizung und Wasser als monatliche Haushaltskosten betrachten.",
  },
  {
    title: "Heizkostenrechner",
    href: "/heizkostenrechner",
    description:
      "Heizkosten anhand von Wohnfläche, Verbrauch und Energiepreis einschätzen.",
  },
  {
    title: "Stromkostenrechner",
    href: "/stromkostenrechner",
    description: "Jährliche Stromkosten aus Verbrauch und Preis berechnen.",
  },
  {
    title: "Wasserkostenrechner",
    href: "/wasserkostenrechner",
    description: "Wasserkosten anhand von Verbrauch und Preis einordnen.",
  },
  {
    title: "Verbrauchsrechner",
    href: "/verbrauchsrechner",
    description: "Den durchschnittlichen Verbrauch pro Person berechnen.",
  },
  {
    title: "BEWO UVI Hub",
    href: "/uvi",
    description:
      "Das interne BEWO-Modell Universal Value Index kennenlernen – nicht die gesetzliche uVi.",
  },
  {
    title: "Unterjährige Verbrauchsinformation (uVi)",
    href: "/wissen/unterjaehrige-verbrauchsinformation",
    description:
      "Erfahren Sie, wie regelmäßige Informationen über Heiz- und Warmwasserverbräuche helfen, den eigenen Verbrauch besser einzuordnen. Die Seite informiert; eine automatische uVi-Funktion bietet das Dashboard nicht.",
  },
];

const currencyFormat = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 1,
});

const orientation = {
  heatingCostPerSquareMeter: { green: 15, yellow: 25 },
  waterConsumptionPerPerson: { green: 40, yellow: 50 },
  monthlyCostPerPerson: 250,
} as const;

type AmpelGrade = "green" | "yellow" | "red";

function parseNonNegativeNumber(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function parsePositiveInteger(value: string): number | null {
  const parsed = parseNonNegativeNumber(value);
  return parsed !== null && Number.isSafeInteger(parsed) && parsed > 0
    ? parsed
    : null;
}

const gradeStyles: Record<AmpelGrade, string> = {
  green: "border-green-300 bg-green-50 text-green-950",
  yellow: "border-amber-300 bg-amber-50 text-amber-950",
  red: "border-red-300 bg-red-50 text-red-950",
};

const gradeLabels: Record<AmpelGrade, string> = {
  green: "Grün · im Orientierungsbereich",
  yellow: "Gelb · prüfen",
  red: "Rot · genauer ansehen",
};

const uviGrades: Record<UviGrade, { label: string; style: string; bar: string }> = {
  A: { label: "Sehr effizient", style: "border-green-300 bg-green-50 text-green-950", bar: "bg-green-700" },
  B: { label: "Gut", style: "border-lime-300 bg-lime-50 text-lime-950", bar: "bg-lime-600" },
  C: { label: "Durchschnittlich", style: "border-yellow-300 bg-yellow-50 text-yellow-950", bar: "bg-yellow-600" },
  D: { label: "Verbesserbar", style: "border-orange-300 bg-orange-50 text-orange-950", bar: "bg-orange-600" },
  E: { label: "Hohe Belastung", style: "border-red-300 bg-red-50 text-red-950", bar: "bg-red-700" },
};

function DashboardCard({
  eyebrow,
  title,
  amount,
  detail,
  accent,
}: {
  eyebrow: string;
  title: string;
  amount: string;
  detail: string;
  accent: string;
}) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className={`mb-5 h-1.5 w-12 rounded-full ${accent}`} />
      <p className="text-sm font-semibold text-slate-500">{eyebrow}</p>
      <h3 className="mt-1 text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950">
        {amount}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
    </article>
  );
}

export default function HouseholdDashboard() {
  const [areaInput, setAreaInput] = useState("");
  const [peopleInput, setPeopleInput] = useState("");
  const [rentInput, setRentInput] = useState("");
  const [additionalHousingInput, setAdditionalHousingInput] = useState("");
  const [electricityInput, setElectricityInput] = useState("");
  const [heatingInput, setHeatingInput] = useState("");
  const [energyType, setEnergyType] = useState<EnergyType>("gas");
  const [waterInput, setWaterInput] = useState("");
  const [extraLabel, setExtraLabel] = useState("");
  const [extraCostInput, setExtraCostInput] = useState("");
  const [scenarioLabType, setScenarioLabType] = useState<ScenarioType>("electricity");
  const [scenarioLabPercent, setScenarioLabPercent] = useState(-20);
  const [scenarioControls, setScenarioControls] = useState<ScenarioControls>({
    housing: 0, energy: 0, water: 0, livingSpace: 0, peopleDelta: 0,
  });

  const area = parseNonNegativeNumber(areaInput);
  const people = parsePositiveInteger(peopleInput);
  const rent = parseNonNegativeNumber(rentInput);
  const additionalHousing = parseNonNegativeNumber(additionalHousingInput);
  const electricityConsumption = parseNonNegativeNumber(electricityInput);
  const heatingConsumption = parseNonNegativeNumber(heatingInput);
  const waterConsumption = parseNonNegativeNumber(waterInput);
  const extraCost =
    extraCostInput.trim() === "" ? 0 : parseNonNegativeNumber(extraCostInput);

  const hasCompleteInputs =
    area !== null &&
    area > 0 &&
    people !== null &&
    rent !== null &&
    additionalHousing !== null &&
    electricityConsumption !== null &&
    heatingConsumption !== null &&
    waterConsumption !== null &&
    extraCost !== null;

  const calculations = useMemo(() => {
    if (!hasCompleteInputs) {
      return null;
    }

    const annualHousing = (rent! + additionalHousing!) * 12;
    const heatingCost =
      heatingConsumption! * getEnergyPrice(energyType);
    const annualEnergy =
      electricityConsumption! * getEnergyPrice("electricity") + heatingCost;
    const annualWater =
      waterConsumption! * (getWaterPrice() + getWasteWaterPrice()) +
      getBaseFee();
    const annualExtra = extraCost! * 12;
    const annualTotal =
      annualHousing + annualEnergy + annualWater + annualExtra;
    if (
      ![annualHousing, annualEnergy, annualWater, annualTotal].every(Number.isFinite) ||
      annualTotal <= 0
    ) {
      return null;
    }
    const monthlyHousing = annualHousing / 12;
    const monthlyEnergy = annualEnergy / 12;
    const monthlyWater = annualWater / 12;
    const monthlyTotal = annualTotal / 12;
    const heatingCostPerSquareMeter = heatingCost / area!;
    const energyCostPerSquareMeter = annualEnergy / area!;
    const waterCostPerPersonPerMonth = monthlyWater / people!;
    const waterConsumptionPerPerson = waterConsumption! / people!;
    const monthlyCostPerPerson = monthlyTotal / people!;
    const annualCostPerSquareMeter = annualTotal / area!;
    const uviDetails = {
      area: area!,
      people: people!,
      annualHousing,
      annualEnergy,
      annualWater,
      annualTotal,
    };
    const { score, grade } = calculateHouseholdAssessment(uviDetails);
    const uvi = calculateUviScore(uviDetails);
    const uviFactors = getUviFactors(uviDetails);
    const uviDrivers = getStrongestPositiveFactor(uviDetails);
    const uviRisks = getStrongestNegativeFactor(uviDetails);
    const uviOpportunities = getUviRecommendations(uviDetails);
    const actionPlan = createActionPlan(uviDetails);
    const projection = calculateProjectedUvi(uviDetails, actionPlan);
    const projectedScore = projection.score;
    const milestones = createMilestones(uvi.score);
    const quickWins = getQuickWins(uviDetails);
    const futureClass = projection.grade;

    return {
      annualHousing,
      annualEnergy,
      annualWater,
      annualExtra,
      annualTotal,
      monthlyHousing,
      monthlyEnergy,
      monthlyWater,
      monthlyTotal,
      costPerPerson: monthlyCostPerPerson,
      annualCostPerSquareMeter,
      heatingCostPerSquareMeter,
      energyCostPerSquareMeter,
      waterCostPerPersonPerMonth,
      waterConsumptionPerPerson,
      score,
      grade,
      uvi,
      uviDetails,
      uviFactors,
      uviDrivers,
      uviRisks,
      uviOpportunities,
      actionPlan,
      projection,
      projectedScore,
      milestones,
      quickWins,
      futureClass,
    };
  }, [
    additionalHousing,
    area,
    electricityConsumption,
    energyType,
    extraCost,
    hasCompleteInputs,
    heatingConsumption,
    people,
    rent,
    waterConsumption,
  ]);

  const insights: HouseholdInsight[] = [];
  if (calculations) {
    insights.push({
      title: `BEWO UVI · Klasse ${calculations.uvi.grade}`,
      message: `${calculateUviInsights(calculations.uvi.grade)} ${
        calculations.uviRisks
          ? `${calculations.uviRisks.label} erreicht ${calculations.uviRisks.score} von 100 Punkten.`
          : "Alle fünf Kriterien erreichen 100 von 100 Punkten."
      }${
        calculations.actionPlan.length
          ? ` Der Action Plan zeigt eine Beispielprognose auf UVI ${calculations.projectedScore}.`
          : ""
      }`,
      kind:
        calculations.uvi.grade === "A" || calculations.uvi.grade === "B"
          ? "positive"
          : calculations.uvi.grade === "C"
            ? "neutral"
            : "attention",
    });
    if (
      calculations.heatingCostPerSquareMeter >
      orientation.heatingCostPerSquareMeter.yellow
    ) {
      insights.push({
        title: "Heizkosten prüfen",
        message:
          "Die Heizkosten pro m² liegen im erhöhten Orientierungsbereich. Prüfen Sie Heizverhalten, Gebäudedämmung und den Energievertrag.",
        kind: "attention",
      });
    }
    if (
      calculations.waterConsumptionPerPerson >
      orientation.waterConsumptionPerPerson.yellow
    ) {
      insights.push({
        title: "Wasserverbrauch erscheint erhöht",
        message:
          "Der jährliche Wasserverbrauch pro Person liegt über dem internen Orientierungswert. Prüfen Sie mögliche Einsparungen und Geräte auf Leckagen.",
        kind: "attention",
      });
    }
    if (
      additionalHousing !== null &&
      rent !== null &&
      additionalHousing > rent * 0.5
    ) {
      insights.push({
        title: "Nebenkosten ungewöhnlich hoch",
        message:
          "Die monatlichen Nebenkosten übersteigen die Hälfte der Kaltmiete. Ein Blick auf die Kostenaufstellung kann sich lohnen.",
        kind: "attention",
      });
    }
    if (
      calculations.costPerPerson <= orientation.monthlyCostPerPerson
    ) {
      insights.push({
        title: "Kosten pro Person im günstigen Bereich",
        message:
          "Die erfassten monatlichen Wohn-, Energie- und Wasserkosten pro Person liegen im internen Orientierungsbereich.",
        kind: "positive",
      });
    }
    if (
      calculations.annualEnergy > 0 &&
      !calculations.actionPlan.some((action) => action.category === "energy")
    ) {
      insights.push({
        title: "Energie-Einsparpotenzial prüfen",
        message:
          "Ein Tarifvergleich sowie die Überprüfung von Heizzeiten und Raumtemperaturen können Hinweise auf mögliche Einsparungen geben.",
        kind: "neutral",
      });
    }
  }

  const costDistribution = calculations
    ? [
        {
          label: "Wohnen",
          amount: calculations.annualHousing,
          color: "bg-blue-700",
        },
        {
          label: "Energie",
          amount: calculations.annualEnergy,
          color: "bg-green-600",
        },
        {
          label: "Wasser",
          amount: calculations.annualWater,
          color: "bg-cyan-600",
        },
        {
          label: "Zusatzkosten",
          amount: calculations.annualExtra,
          color: "bg-amber-500",
        },
      ]
    : [];
  const distributionTotal = costDistribution.reduce(
    (total, category) => total + category.amount,
    0,
  );

  function transferHouseholdCosts() {
    if (!calculations) {
      clearHouseholdCostTransfer();
      return;
    }

    const electricityCostMonthly =
      electricityConsumption !== null
        ? (electricityConsumption * getEnergyPrice("electricity")) / 12
        : null;

    saveHouseholdCostTransfer({
      rentMonthly: rent,
      electricityCostMonthly,
      heatingCostMonthly: calculations.monthlyEnergy - electricityCostMonthly!,
      waterCostMonthly: calculations.monthlyWater,
      additionalHousingCostMonthly: additionalHousing,
      extraLabel: extraLabel.trim() || null,
      extraCostMonthly: extraCost,
    });
  }

  function transferHeatingData() {
    if (area === null && heatingConsumption === null) {
      clearHouseholdHeatingTransfer();
      return;
    }

    if (energyType === "electricity") {
      clearHouseholdHeatingTransfer();
      return;
    }

    saveHouseholdHeatingTransfer({
      area: area !== null && area > 0 ? area : null,
      annualConsumption:
        heatingConsumption !== null && heatingConsumption >= 0
          ? heatingConsumption
          : null,
      energyType,
    });
  }

  function transferElectricityData() {
    if (electricityConsumption === null) {
      clearHouseholdElectricityTransfer();
      return;
    }

    saveHouseholdElectricityTransfer({
      annualConsumptionKwh: electricityConsumption,
    });
  }

  function transferWaterData() {
    if (waterConsumption === null) {
      clearHouseholdWaterTransfer();
      return;
    }

    saveHouseholdWaterTransfer({
      annualConsumptionM3: waterConsumption,
    });
  }

  function transferConsumptionData() {
    if (
      (area === null || area <= 0) &&
      electricityConsumption === null
    ) {
      clearHouseholdConsumptionTransfer();
      return;
    }

    saveHouseholdConsumptionTransfer({
      area: area !== null && area > 0 ? area : null,
      annualConsumption: electricityConsumption,
      kind: "electricity",
      unit: "kWh",
    });
  }

  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">
            BEWO Group · Haushaltsanalyse
          </p>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Haushalts-Dashboard
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-blue-100 sm:text-lg">
                Erfassen Sie Wohn-, Energie- und Wasserkosten zentral und
                erhalten Sie eine übersichtliche Einschätzung Ihres Haushalts.
              </p>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-blue-100">
                Der BEWO Universal Value Index (UVI) bildet eine Grundlage weiterer
                Bewertungen und Empfehlungen. Diese berücksichtigen zusätzlich eigene
                Faktoren und gemeinsame Eingaben.
              </p>
              <a href="/uvi" className="mt-3 inline-block font-semibold text-white underline underline-offset-4">Mehr über den UVI</a>
            </div>
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Der PDF-Export ist noch nicht verfügbar."
              className="inline-flex min-h-12 w-fit cursor-not-allowed items-center justify-center rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white/70"
            >
              PDF-Export · bald verfügbar
            </button>
          </div>
        </div>
      </section>

      <section id="household-dashboard-content" className="px-5 py-10 sm:px-8 sm:py-14">
        <nav
          aria-labelledby="household-tools-title"
          className="mx-auto mb-8 max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2
            id="household-tools-title"
            className="text-2xl font-extrabold tracking-tight text-slate-950"
          >
            Haushaltsrechner, UVI Hub und uVi-Informationen
          </h2>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            Nutzen Sie einzelne Rechner für gezielte Fragestellungen oder
            erfassen Sie Ihre Angaben unten gemeinsam im Dashboard. Die Rechner
            zeigen Schätzungen und Orientierungswerte, keine garantierten
            Ergebnisse oder individuelle Beratung.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {householdTools.map(({ title, href, description }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={
                    href === "/haushaltskostenrechner"
                      ? transferHouseholdCosts
                      : href === "/heizkostenrechner"
                        ? transferHeatingData
                        : href === "/stromkostenrechner"
                          ? transferElectricityData
                          : href === "/wasserkostenrechner"
                            ? transferWaterData
                            : href === "/verbrauchsrechner"
                              ? transferConsumptionData
                              : undefined
                  }
                  className="group flex h-full min-h-28 flex-col rounded-2xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                >
                  <span className="font-bold text-blue-900 underline underline-offset-4 group-hover:text-blue-950">
                    {title}
                  </span>
                  <span className="mt-2 text-sm leading-6 text-slate-700">
                    {description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby="platform-structure-title" className="mx-auto mb-8 max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 id="platform-structure-title" className="text-2xl font-extrabold tracking-tight text-slate-950">Plattformstruktur</h2>
          <PlatformStructure />
        </section>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
                Ihre Angaben
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
                Haushalt erfassen
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Kosten sind monatlich, Verbräuche jährlich. Leere Zusatzkosten
                werden nicht berücksichtigt.
              </p>
            </div>

            <div className="mt-7 space-y-7">
              <fieldset>
                <legend className="text-base font-bold text-slate-950">
                  Haushalt
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <CalculatorInput
                    id="dashboard-area"
                    label="Wohnfläche"
                    unit="m²"
                    value={areaInput}
                    onChange={setAreaInput}
                  />
                  <CalculatorInput
                    id="dashboard-people"
                    label="Personenzahl"
                    unit="Personen"
                    value={peopleInput}
                    onChange={setPeopleInput}
                  />
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-base font-bold text-slate-950">
                  Wohnkosten pro Monat
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <CalculatorInput
                    id="dashboard-rent"
                    label="Kaltmiete"
                    unit="€"
                    value={rentInput}
                    onChange={setRentInput}
                  />
                  <CalculatorInput
                    id="dashboard-additional-housing"
                    label="Nebenkosten"
                    unit="€"
                    value={additionalHousingInput}
                    onChange={setAdditionalHousingInput}
                  />
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-base font-bold text-slate-950">
                  Energie pro Jahr
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <CalculatorInput
                    id="dashboard-electricity"
                    label="Stromverbrauch"
                    unit="kWh"
                    value={electricityInput}
                    onChange={setElectricityInput}
                  />
                  <CalculatorInput
                    id="dashboard-energy-type"
                    label="Heizungsart"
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
                    id="dashboard-heating"
                    label="Heizverbrauch"
                    unit={getEnergyUnit(energyType)}
                    value={heatingInput}
                    onChange={setHeatingInput}
                  />
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-base font-bold text-slate-950">
                  Wasser pro Jahr
                </legend>
                <div className="mt-4">
                  <CalculatorInput
                    id="dashboard-water"
                    label="Wasserverbrauch"
                    unit="m³"
                    value={waterInput}
                    onChange={setWaterInput}
                  />
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-base font-bold text-slate-950">
                  Optionale Zusatzkosten pro Monat
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dashboard-extra-label"
                      className="mb-2 block text-sm font-semibold text-slate-800"
                    >
                      Bezeichnung
                    </label>
                    <input
                      id="dashboard-extra-label"
                      type="text"
                      maxLength={60}
                      value={extraLabel}
                      onChange={(event) => setExtraLabel(event.target.value)}
                      className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 shadow-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20"
                    />
                  </div>
                  <CalculatorInput
                    id="dashboard-extra-cost"
                    label="Kosten"
                    unit="€"
                    value={extraCostInput}
                    onChange={setExtraCostInput}
                  />
                </div>
              </fieldset>
            </div>
            <p className="mt-6 text-xs leading-5 text-slate-500">
              Alle Berechnungen erfolgen lokal in Ihrem Browser. Die Preise
              beruhen auf BEWO-Orientierungswerten und können regional
              abweichen.
            </p>
          </section>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <DashboardCard
                eyebrow="Wohnen · monatlich"
                title="Wohnkosten"
                amount={
                  calculations
                    ? currencyFormat.format(calculations.monthlyHousing)
                    : "—"
                }
                detail={
                  calculations
                    ? `${currencyFormat.format(calculations.annualHousing)} pro Jahr`
                    : "Kaltmiete und Nebenkosten"
                }
                accent="bg-blue-700"
              />
              <DashboardCard
                eyebrow="Energie · monatlich"
                title="Energiekosten"
                amount={
                  calculations
                    ? currencyFormat.format(calculations.monthlyEnergy)
                    : "—"
                }
                detail={
                  calculations
                    ? `${currencyFormat.format(calculations.annualEnergy)} pro Jahr`
                    : "Strom und Heizung"
                }
                accent="bg-green-600"
              />
              <DashboardCard
                eyebrow="Wasser · monatlich"
                title="Wasserkosten"
                amount={
                  calculations
                    ? currencyFormat.format(calculations.monthlyWater)
                    : "—"
                }
                detail={
                  calculations
                    ? `${currencyFormat.format(calculations.annualWater)} pro Jahr`
                    : "Wasser, Abwasser und Grundgebühr"
                }
                accent="bg-cyan-600"
              />
              <DashboardCard
                eyebrow="Haushalt · monatlich"
                title="Gesamtkosten"
                amount={
                  calculations
                    ? currencyFormat.format(calculations.monthlyTotal)
                    : "—"
                }
                detail={
                  calculations
                    ? `${currencyFormat.format(calculations.annualTotal)} pro Jahr`
                    : "Summe aller erfassten Kosten"
                }
                accent="bg-slate-900"
              />
            </div>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
                  Kennzahlen
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
                  Kosten im Überblick
                </h2>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-600">Pro Person / Monat</p>
                  <p className="mt-1 text-xl font-extrabold text-slate-950">
                    {calculations
                      ? currencyFormat.format(calculations.costPerPerson)
                      : "—"}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-600">Pro m² / Jahr</p>
                  <p className="mt-1 text-xl font-extrabold text-slate-950">
                    {calculations
                      ? currencyFormat.format(
                          calculations.annualCostPerSquareMeter,
                        )
                      : "—"}
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-bold text-slate-950">
                    Kostenverteilung pro Jahr
                  </h3>
                  <span className="text-sm text-slate-500">
                    {calculations
                      ? currencyFormat.format(calculations.annualTotal)
                      : "Noch keine Auswertung"}
                  </span>
                </div>
                <div
                  className="mt-3 flex h-3 overflow-hidden rounded-full bg-slate-100"
                  role="img"
                  aria-label="Kostenverteilung Wohnen, Energie, Wasser und Zusatzkosten"
                >
                  {costDistribution.map((category) => (
                    <div
                      key={category.label}
                      className={category.color}
                      style={{
                        width:
                          distributionTotal > 0
                            ? `${(category.amount / distributionTotal) * 100}%`
                            : "0%",
                      }}
                    />
                  ))}
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {costDistribution.map((category) => (
                    <li
                      key={category.label}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="flex items-center gap-2 text-slate-600">
                        <span
                          aria-hidden="true"
                          className={`size-2.5 rounded-full ${category.color}`}
                        />
                        {category.label}
                      </span>
                      <span className="font-semibold text-slate-950">
                        {calculations && distributionTotal > 0
                          ? `${numberFormat.format((category.amount / distributionTotal) * 100)} %`
                          : "—"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section
              aria-labelledby="uvi-title"
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
                Universal Value Index
              </p>
              <h2
                id="uvi-title"
                className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950"
              >
                BEWO UVI
              </h2>
              {!calculations ? (
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Vervollständigen Sie die Eingaben mit gültigen Werten, um
                  Ihren UVI zu berechnen.
                </p>
              ) : (
                <>
                  <div
                    className={`mt-5 rounded-2xl border p-5 ${uviGrades[calculations.uvi.grade].style}`}
                  >
                    <p className="text-3xl font-extrabold">
                      UVI {calculations.uvi.bewoIndex} / 100
                    </p>
                    <p className="mt-2 text-lg font-bold">
                      Klasse {calculations.uvi.grade} ·{" "}
                      {uviGrades[calculations.uvi.grade].label}
                    </p>
                  </div>
                  <h3 className="mt-6 font-bold text-slate-950">
                    UVI-Detailanalyse
                  </h3>
                  <div className="mt-4 space-y-4">
                    {[
                      { label: "Wohnkosten-Score", score: calculations.uvi.housingScore },
                      { label: "Energie-Score", score: calculations.uvi.energyScore },
                      { label: "Wasser-Score", score: calculations.uvi.waterScore },
                      { label: "Gesamt-Score", score: calculations.uvi.score },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <span className="font-semibold text-slate-700">
                            {item.label}
                          </span>
                          <span className="font-bold text-slate-950">
                            {item.score} / 100
                          </span>
                        </div>
                        <div
                          role="progressbar"
                          aria-label={item.label}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={item.score}
                          className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"
                        >
                          <div
                            className={`h-full rounded-full ${uviGrades[calculations.uvi.grade].bar}`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
              <details className="mt-6 text-sm leading-6 text-slate-600">
                <summary className="cursor-pointer font-semibold text-blue-800">
                  Wie wird der UVI berechnet?
                </summary>
                <p className="mt-3">
                  Fünf Kriterien zählen gleich viel. Jeder Wert erhält 100
                  Punkte bis zur ersten Schwelle, 50 bis zur zweiten und
                  ansonsten 0: Wohnkosten pro m² und Jahr (200 / 350 €),
                  Gesamtkosten pro Person und Monat (250 / 500 €), Energieanteil
                  (10 / 20 %), Wasseranteil (3 / 7 %) und Gesamtkosten pro Monat
                  (1.500 / 3.000 €). Der Gesamt-Score ist ihr gerundeter
                  Durchschnitt; der BEWO Index entspricht diesem Score.
                </p>
                <p className="mt-2">
                  Die internen Schwellen sind keine statistischen Durchschnittswerte.
                  Anteile hängen auch von den übrigen Kosten ab. Ohne Einkommen
                  und regionale Daten ist dies keine individuelle finanzielle
                  oder wissenschaftliche Bewertung.
                </p>
              </details>
            </section>

            <UviIntelligenceCard
              uvi={calculations?.uvi ?? null}
              positive={calculations?.uviDrivers ?? null}
              negative={calculations?.uviRisks ?? null}
              factors={calculations?.uviFactors ?? []}
              recommendations={calculations?.uviOpportunities ?? []}
            />

            <HouseholdHealthCard input={calculations?.uviDetails ?? null} />
            <HouseholdRiskCard input={calculations?.uviDetails ?? null} />
            <HouseholdSustainabilityCard input={calculations?.uviDetails ?? null} annualWaterM3={calculations ? waterConsumption : null} />
            <HouseholdDnaCard input={calculations?.uviDetails ?? null} annualWaterM3={calculations ? waterConsumption : null} />
            <HouseholdAdvisorCard input={calculations?.uviDetails ?? null} annualWaterM3={calculations ? waterConsumption : null} />
            <HouseholdStrategyCard input={calculations?.uviDetails ?? null} annualWaterM3={calculations ? waterConsumption : null} />
            <ScoreExplainabilityCard input={calculations?.uviDetails ?? null} annualWaterM3={calculations ? waterConsumption : null} />
            <HouseholdBenchmarkCard input={calculations?.uviDetails ?? null} annualWaterM3={calculations ? waterConsumption : null} />
            <HouseholdOpportunityCard input={calculations?.uviDetails ?? null} annualWaterM3={calculations ? waterConsumption : null} />
            <AdPlaceholder slotName="dashboard-after-opportunity" className="md:col-span-2" />
            {calculations && waterConsumption !== null && (
              <>
                <ScenarioLabCard
                  input={calculations.uviDetails}
                  annualWaterM3={waterConsumption}
                  context={
                    electricityConsumption !== null &&
                    heatingConsumption !== null &&
                    waterConsumption !== null
                      ? { electricityConsumption, heatingConsumption, energyType, waterConsumption }
                      : null
                  }
                  scenarioType={scenarioLabType}
                  setScenarioType={setScenarioLabType}
                  percentChange={scenarioLabPercent}
                  setPercentChange={setScenarioLabPercent}
                />
                <AdPlaceholder slotName="dashboard-after-scenario" className="md:col-span-2" />
                <HouseholdWorkspaceCard
                  input={calculations.uviDetails}
                  annualWaterM3={waterConsumption}
                />
                <AdPlaceholder slotName="dashboard-after-workspace" className="md:col-span-2" />
              </>
            )}

            <UviActionPlanCard
              current={calculations?.uvi ?? null}
              projected={calculations?.projection ?? null}
              actionPlan={calculations?.actionPlan ?? []}
              quickWins={calculations?.quickWins ?? []}
              milestones={calculations?.milestones ?? null}
              futureClass={calculations?.futureClass ?? null}
            />

            <UviScenarioSimulator input={calculations?.uviDetails ?? null} controls={scenarioControls} setControls={setScenarioControls} />

            <HouseholdTimelineCard input={calculations?.uviDetails ?? null} />

            <HouseholdVaultCard input={calculations?.uviDetails ?? null} />

            <SmartMeterRoadmapCard />

            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
                Haushaltsampel
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
                Orientierende Einschätzung
              </h2>
              {!calculations ? (
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Vervollständigen Sie die Eingaben, um die Haushaltsampel
                  anzuzeigen.
                </p>
              ) : (
                <div
                  className={`mt-5 rounded-2xl border p-5 ${gradeStyles[calculations.grade]}`}
                >
                  <p className="text-lg font-extrabold">
                    {gradeLabels[calculations.grade]}
                  </p>
                  <p className="mt-1 text-sm">
                    Vereinfachter Kennwert: {calculations.score}/100
                  </p>
                </div>
              )}
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Bewertung nach internen Schwellen für Kosten pro m²,
                Energiekosten und Wasserkosten. Die Haushaltsampel ist eine
                separate Orientierung und kein regionaler Vergleich.
              </p>
            </section>

            <InsightsCard insights={insights} isComplete={calculations !== null} />
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl print:mt-0">
          <HouseholdReportCard
            input={calculations?.uviDetails ?? null}
            controls={scenarioControls}
            annualWaterM3={calculations ? waterConsumption : null}
            scenarioLabType={scenarioLabType}
            scenarioLabPercent={scenarioLabPercent}
            scenarioLabContext={calculations && electricityConsumption !== null && heatingConsumption !== null && waterConsumption !== null
              ? { electricityConsumption, heatingConsumption, energyType, waterConsumption }
              : null}
          />
        </div>
        <div className="mx-auto mt-8 max-w-7xl">
          <CalculatorDisclaimer />
        </div>
      </section>
    </main>
  );
}
