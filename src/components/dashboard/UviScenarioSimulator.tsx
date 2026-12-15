"use client";

import type { Dispatch, SetStateAction } from "react";
import { calculateUviScore, type UviGrade, type UviInput } from "../../utils/uviEngine";
import {
  getScenarioSimulation,
  scenarioFactorLabels,
  type ScenarioControls,
} from "../../utils/uviScenarioEngine";

const ampelLabels = {
  green: "Grün · im Orientierungsbereich",
  yellow: "Gelb · prüfen",
  red: "Rot · genauer ansehen",
};
const ampelStyles = {
  green: "border-green-300 bg-green-50 text-green-950",
  yellow: "border-amber-300 bg-amber-50 text-amber-950",
  red: "border-red-300 bg-red-50 text-red-950",
};
const grades: UviGrade[] = ["E", "D", "C", "B", "A"];

function signed(value: number) {
  return value > 0 ? `+${value}` : String(value);
}

function PercentControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block rounded-2xl bg-slate-50 p-4">
      <span className="flex flex-wrap justify-between gap-2 text-sm font-bold text-slate-900">
        <span>{label}</span>
        <span>{signed(value)} %</span>
      </span>
      <input
        type="range"
        aria-label={label}
        min="-30"
        max="30"
        step="5"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 w-full accent-blue-700"
      />
      <span className="flex justify-between text-xs text-slate-500">
        <span>−30 %</span><span>+30 %</span>
      </span>
    </label>
  );
}

export default function UviScenarioSimulator({ input, controls, setControls }: {
  input: UviInput | null;
  controls: ScenarioControls;
  setControls: Dispatch<SetStateAction<ScenarioControls>>;
}) {
  const { housing, energy, water, livingSpace, peopleDelta } = controls;
  const setControl = (key: keyof ScenarioControls, value: number) =>
    setControls((previous) => ({ ...previous, [key]: value }));

  const canSimulate = input !== null && input.people <= 10;
  const people = canSimulate ? Math.min(10, Math.max(1, input.people + peopleDelta)) : 1;
  const current = canSimulate ? calculateUviScore(input) : null;
  const simulation = canSimulate ? getScenarioSimulation(input, controls) : null;
  const scenario = simulation?.scenario ?? null;
  const extremes = simulation?.extremes ?? null;
  const assessment = simulation?.assessment ?? null;
  const scenarioScore = scenario?.uvi.score ?? null;
  const scenarioGrade = scenario?.uvi.grade ?? null;
  const scenarioImpact = current && scenarioScore !== null ? scenarioScore - current.score : null;
  const bestCase = extremes?.bestCase ?? null;
  const worstCase = extremes?.worstCase ?? null;
  const firstGrade = current && scenarioGrade
    ? Math.min(grades.indexOf(current.grade), grades.indexOf(scenarioGrade))
    : 0;

  return (
    <section aria-labelledby="scenario-title" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Simulation</p>
      <h2 id="scenario-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
        Haushalts-Simulator
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Prüfen Sie, wie sich Veränderungen auf Ihren UVI auswirken könnten.
      </p>
      {!input ? (
        <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für eine Simulation.</p>
      ) : !canSimulate ? (
        <p className="mt-4 text-sm text-slate-600">Für den Simulator muss die Personenzahl im Dashboard zwischen 1 und 10 liegen.</p>
      ) : (
        <>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <PercentControl label="Wohnkosten ändern" value={housing} onChange={(value) => setControl("housing", value)} />
            <PercentControl label="Energiekosten ändern" value={energy} onChange={(value) => setControl("energy", value)} />
            <PercentControl label="Wasserkosten ändern" value={water} onChange={(value) => setControl("water", value)} />
            <PercentControl label="Wohnfläche ändern" value={livingSpace} onChange={(value) => setControl("livingSpace", value)} />
            <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-2">
              <p className="text-sm font-bold text-slate-900">Personenzahl verändern</p>
              <div className="mt-3 flex items-center gap-4">
                <button type="button" aria-label="Personenzahl verringern" disabled={people <= 1} onClick={() => setControl("peopleDelta", people - 1 - input.people)} className="h-10 w-10 rounded-xl border border-slate-300 bg-white font-bold text-slate-900 disabled:opacity-40">−</button>
                <output aria-live="polite" className="min-w-8 text-center font-bold">{people}</output>
                <button type="button" aria-label="Personenzahl erhöhen" disabled={people >= 10} onClick={() => setControl("peopleDelta", people + 1 - input.people)} className="h-10 w-10 rounded-xl border border-slate-300 bg-white font-bold text-slate-900 disabled:opacity-40">+</button>
                <span className="text-sm text-slate-600">Aktuell: {input.people}</span>
              </div>
            </div>
          </div>

          {simulation?.error && <p role="alert" className="mt-5 text-sm text-red-700">{simulation.error}</p>}
          {current && scenario && assessment && scenarioImpact !== null && (
            <div aria-live="polite" aria-atomic="true" className="mt-6 space-y-5">
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-blue-950">
                <h3 className="font-bold">UVI- und Klassenvergleich</h3>
                <p className="mt-2 text-sm leading-6">
                  Aktuell: UVI {current.score}, Klasse {current.grade} → Simulation: UVI {scenarioScore}, Klasse {scenarioGrade} ({signed(scenarioImpact)} Punkte)
                </p>
                <p className="mt-2 text-sm">
                  {scenarioImpact > 0 ? "Dieses Szenario verbessert den UVI." : scenarioImpact < 0 ? "Dieses Szenario verschlechtert den UVI." : "Dieses Szenario verändert den UVI nicht."}
                </p>
                <div role="progressbar" aria-label="Simulierter UVI" aria-valuemin={0} aria-valuemax={100} aria-valuenow={scenarioScore ?? 0} className="mt-3 h-3 overflow-hidden rounded-full bg-blue-200">
                  <div className="h-full rounded-full bg-blue-700" style={{ width: `${scenarioScore}%` }} />
                </div>
              </div>

              <div className={`rounded-2xl border p-4 ${ampelStyles[assessment.grade]}`}>
                <h3 className="font-bold">Simulierte Haushaltsampel</h3>
                <p className="mt-1 text-sm">{ampelLabels[assessment.grade]} · {assessment.score}/100</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-green-50 p-4">
                  <h3 className="font-bold text-green-950">Bestes Szenario</h3>
                  <p className="mt-1 text-sm text-green-950">{bestCase ? `${scenarioFactorLabels[bestCase.factor]}: UVI ${bestCase.score} (+${bestCase.impact} Punkte).` : "Keine gewählte Einzeländerung verbessert den UVI."}</p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4">
                  <h3 className="font-bold text-amber-950">Risikoszenario</h3>
                  <p className="mt-1 text-sm text-amber-950">{worstCase ? `${scenarioFactorLabels[worstCase.factor]}: UVI ${worstCase.score} (${worstCase.impact} Punkte).` : "Keine gewählte Einzeländerung verschlechtert den UVI."}</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-slate-950">UVI Roadmap</h3>
                <p className="mt-1 text-sm text-slate-600">Aktueller Pfad bis Klasse A; die simulierte Klasse ist markiert.</p>
                <ol className="mt-3 flex flex-wrap items-center gap-2" aria-label="UVI Klassenpfad">
                  {grades.slice(firstGrade).map((grade) => (
                    <li key={grade} className={`rounded-xl border px-3 py-2 text-sm ${grade === scenarioGrade ? "border-blue-700 bg-blue-50 font-bold text-blue-950" : "border-slate-200 text-slate-700"}`}>
                      {grade}{grade === current.grade ? " · aktuell" : ""}{grade === scenarioGrade ? " · Simulation" : ""}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
          <p className="mt-5 text-xs leading-5 text-slate-500">
            Rechenbeispiele ohne Speicherung: Alle Regler wirken gemeinsam, Bestes und Risikoszenario zeigen dagegen jede gewählte Änderung einzeln gegenüber dem Ausgangswert. Bei Gleichstand zählt die zuerst angezeigte Kategorie. Die vereinfachten UVI-Schwellen und Kostenanteile können dazu führen, dass eine Senkung oder Erhöhung den Score nicht wie erwartet verändert. Bei Personen- und Flächenänderungen bleiben die Kosten unverändert; Wasserfixkosten lassen sich möglicherweise nicht senken.
          </p>
        </>
      )}
    </section>
  );
}
