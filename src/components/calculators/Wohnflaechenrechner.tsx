"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";

export default function Wohnflaechenrechner() {
  const [lengthInput, setLengthInput] = useState("");
  const [widthInput, setWidthInput] = useState("");

  const length = lengthInput.trim() === "" ? null : Number(lengthInput);
  const width = widthInput.trim() === "" ? null : Number(widthInput);
  const area =
    length !== null &&
    width !== null &&
    Number.isFinite(length) &&
    Number.isFinite(width) &&
    length >= 0 &&
    width >= 0
      ? length * width
      : null;
  const formattedArea =
    area !== null && Number.isFinite(area)
      ? new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(
          area,
        )
      : null;

  return (
    <CalculatorLayout
      title="Wohnflächenrechner"
      description="Berechnen Sie die Fläche eines rechteckigen Raumes einfach aus Länge und Breite."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Raummaße eingeben
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Geben Sie Länge und Breite des Raumes in Metern an.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <CalculatorInput
            id="length"
            label="Länge des Raumes"
            unit="m"
            value={lengthInput}
            onChange={setLengthInput}
          />
          <CalculatorInput
            id="width"
            label="Breite des Raumes"
            unit="m"
            value={widthInput}
            onChange={setWidthInput}
          />
        </div>
        <div className="mt-6">
          <ResultCard
            title="Berechnete Wohnfläche"
            value={formattedArea}
            unit="m²"
            description={
              formattedArea === null
                ? "Geben Sie Länge und Breite ein, um die Fläche zu berechnen."
                : `${lengthInput} m × ${widthInput} m`
            }
          />
        </div>
      </section>

      <InfoCard title="Was ist die Wohnfläche?">
        Die Wohnfläche beschreibt die nutzbare Fläche einer Wohnung oder eines
        Hauses und wird üblicherweise in Quadratmetern (m²) angegeben.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
