export type HouseholdInsight = {
  title: string;
  message: string;
  kind: "positive" | "attention" | "neutral";
};

type InsightsCardProps = {
  insights: HouseholdInsight[];
  isComplete: boolean;
};

const kindStyles: Record<HouseholdInsight["kind"], string> = {
  positive: "border-green-200 bg-green-50 text-green-950",
  attention: "border-amber-200 bg-amber-50 text-amber-950",
  neutral: "border-blue-200 bg-blue-50 text-blue-950",
};

export default function InsightsCard({
  insights,
  isComplete,
}: InsightsCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
          Smart Insights
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
          Empfehlungen für Ihren Haushalt
        </h2>
      </div>
      {!isComplete ? (
        <p className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
          Ergänzen Sie Wohnfläche, Personenzahl und Verbrauchswerte, um
          individuelle Hinweise zu erhalten.
        </p>
      ) : insights.length === 0 ? (
        <p className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-950">
          Aktuell ergeben sich aus den eingegebenen Werten keine besonderen
          Hinweise. Ein Tarif- und Verbrauchsvergleich kann trotzdem sinnvoll
          sein.
        </p>
      ) : (
        <ul className="mt-5 grid gap-3">
          {insights.map((insight) => (
            <li
              key={insight.title}
              className={`rounded-2xl border p-4 ${kindStyles[insight.kind]}`}
            >
              <h3 className="font-bold">{insight.title}</h3>
              <p className="mt-1 text-sm leading-6">{insight.message}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs leading-5 text-slate-500">
        Die Hinweise beruhen auf vereinfachten internen Orientierungswerten und
        ersetzen keinen regionalen Tarifvergleich.
      </p>
    </section>
  );
}
