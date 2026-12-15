import { calculateHouseholdDna, getHouseholdDna } from "../../utils/householdDnaEngine";
import { generateTimelineEntries } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

export function DnaDetails({ dna }: { dna: ReturnType<typeof calculateHouseholdDna> }) {
  return <>
    <p className="mt-2 text-sm leading-6">{dna.description}</p>
    <h3 className="mt-4 font-bold">Top 3 relative Stärken</h3>
    <ul className="mt-2 list-inside list-disc text-sm leading-6">{dna.strengths.map((factor) => <li key={factor.id}>{factor.label}: {factor.score}/100</li>)}</ul>
    <h3 className="mt-4 font-bold">Top 3 relative Schwächen</h3>
    <ul className="mt-2 list-inside list-disc text-sm leading-6">{dna.weaknesses.map((factor) => <li key={factor.id}>{factor.label}: {factor.score}/100</li>)}</ul>
    <h3 className="mt-4 font-bold">DNA Insights</h3>
    <ul className="mt-2 list-inside list-disc text-sm leading-6">{dna.insights.map((insight) => <li key={insight}>{insight}</li>)}</ul>
    <p className="mt-4 text-xs leading-5 text-slate-600">
      Der DNA Score ist der gerundete Mittelwert aus UVI, Health, Risk und Sustainability.
      Die Bewertungen überschneiden sich und enthalten vereinfachte Annahmen; das Profil ist keine wissenschaftliche Bewertung.
      Stärken und Schwächen sind relative Ranglisten, keine absoluten Aussagen: Bei vier Bereichen können sie sich überschneiden.
      Risikohaushalt gilt bei Risk oder ungerundetem Durchschnitt unter 50; sonst entscheidet zunächst ein Abstand
      von höchstens 10 Punkten über Ausgewogenheit. Zukunftsorientiert setzt mindestens 75 Punkte in Health,
      Risk und Sustainability sowie 65 im UVI voraus. Andernfalls bestimmt der höchste Bereich ab 75 den
      Schwerpunkt Effizienz, Stabilität oder Nachhaltigkeit. Ist Risk am höchsten oder kein Wert erreicht 75,
      gilt Ausgewogenheit; bei Gleichstand gilt die Reihenfolge UVI, Health, Risk, Sustainability.
    </p>
  </>;
}

export default function HouseholdDnaCard({ input, annualWaterM3 }: { input: UviInput | null; annualWaterM3: number | null }) {
  const dna = input && annualWaterM3 !== null ? getHouseholdDna(input, annualWaterM3, generateTimelineEntries(input)) : null;
  return <section aria-labelledby="dna-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">BEWO Orientierung</p>
    <h2 id="dna-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Household DNA</h2>
    {!dna ? <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für die Household DNA.</p> : <>
      <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-5 text-green-950">
        <p className="text-2xl font-extrabold">DNA Score {dna.score} / 100</p>
        <p className="mt-1 font-bold">Haushaltstyp: {dna.profile}</p>
      </div>
      <DnaDetails dna={dna} />
    </>}
  </section>;
}
