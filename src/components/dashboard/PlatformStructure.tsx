const stages = [
  "UVI", "Health", "Risk", "Sustainability", "DNA", "Advisor",
  "Strategy", "Benchmark", "Opportunity", "Scenario Lab", "Workspace",
];

export default function PlatformStructure() {
  return (
    <>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Der UVI fließt in weitere Bewertungen ein. Die Module nutzen teils gemeinsame
        Eingaben und weitere Faktoren; die Darstellung zeigt eine Übersicht, keine
        ausschließlich lineare Berechnungskette.
      </p>
      <ol className="mt-4 flex flex-wrap gap-2" aria-label="Übersicht der Plattformmodule">
        {stages.map((stage, index) => (
          <li key={stage} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-950">
            {index + 1}. {stage}
          </li>
        ))}
      </ol>
    </>
  );
}
