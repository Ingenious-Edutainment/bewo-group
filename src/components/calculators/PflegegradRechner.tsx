"use client";

import { useState } from "react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import CalculatorLayout from "./CalculatorLayout";
import InfoCard from "./InfoCard";
import ResultCard from "./ResultCard";

const selfRelianceOptions = [
  { value: "1", label: "1 – geringe Beeinträchtigung" },
  { value: "2", label: "2 – erhebliche Beeinträchtigung" },
  { value: "3", label: "3 – schwere Beeinträchtigung" },
  { value: "4", label: "4 – schwerste Beeinträchtigung" },
  {
    value: "5",
    label: "5 – schwerste Beeinträchtigung mit besonderen Anforderungen",
  },
];

export default function PflegegradRechner() {
  const [selfReliance, setSelfReliance] = useState("");

  return (
    <CalculatorLayout
      category="Pflege"
      title="Pflegegrad-Rechner"
      description="Erhalten Sie eine erste Orientierung zum möglichen Pflegegrad."
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">
          Selbstständigkeit einschätzen
        </h2>
        <div className="mt-6">
          <CalculatorInput
            id="self-reliance"
            label="Wie stark ist die Selbstständigkeit eingeschränkt?"
            unit=""
            value={selfReliance}
            onChange={setSelfReliance}
            options={selfRelianceOptions}
          />
        </div>
        <div className="mt-6">
          <ResultCard
            title="Empfohlener Pflegegrad"
            value={selfReliance ? `Pflegegrad ${selfReliance}` : null}
            unit=""
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Dieser Rechner dient nur der Orientierung und ersetzt keine offizielle
          Begutachtung.
        </p>
      </section>

      <InfoCard title="Was ist ein Pflegegrad?">
        Pflegegrade helfen dabei, den Unterstützungsbedarf pflegebedürftiger
        Menschen einzuschätzen. Die endgültige Einstufung erfolgt durch die
        zuständige Pflegekasse beziehungsweise deren Begutachtungsdienst.
      </InfoCard>
      <CalculatorDisclaimer />
    </CalculatorLayout>
  );
}
