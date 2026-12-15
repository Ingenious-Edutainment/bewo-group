const stages = ["Dashboard", "UVI", "Timeline", "Household Vault", "Smart Meter Hub", "Geräteintegration", "Automatische Berichte"];

export default function SmartMeterRoadmapCard() {
  return (
    <section aria-labelledby="smart-meter-roadmap-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Vorbereitung</p>
      <h2 id="smart-meter-roadmap-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Smart Meter Roadmap</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Der Hub ist als Konzept vorbereitet. Geräteintegration und automatische Berichte sind zukünftige Stufen.</p>
      <ol className="mt-5 space-y-2">
        {stages.map((stage, index) => (
          <li key={stage} aria-current={index === 4 ? "step" : undefined} className={`rounded-xl border p-3 text-sm ${index === 4 ? "border-blue-300 bg-blue-50 font-bold text-blue-950" : "border-slate-200 text-slate-700"}`}>
            {index + 1}. {stage}{index === 4 ? " · aktuelle Vorbereitungsstufe" : index > 4 ? " · geplant" : ""}
          </li>
        ))}
      </ol>
    </section>
  );
}
