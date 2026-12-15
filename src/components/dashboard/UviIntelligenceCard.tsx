import {
  type UviFactor,
  type UviGrade,
  type UviRecommendation,
  type UviResult,
} from "../../utils/uviEngine";

type Props = {
  uvi: UviResult | null;
  positive: UviFactor | null;
  negative: UviFactor | null;
  factors: UviFactor[];
  recommendations: UviRecommendation[];
};

const numberFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});
const gradeMinimums: Record<UviGrade, number> = {
  E: 0,
  D: 35,
  C: 50,
  B: 65,
  A: 80,
};

const nextGrades: Record<UviGrade, UviGrade | null> = {
  E: "D",
  D: "C",
  C: "B",
  B: "A",
  A: null,
};

function factorDescription(factor: UviFactor): string {
  return `${factor.label}: ${numberFormat.format(factor.value)} ${factor.unit} – ${factor.score}/100 Punkte.`;
}

export default function UviIntelligenceCard({
  uvi,
  positive,
  negative,
  factors,
  recommendations,
}: Props) {
  const nextGrade = uvi ? nextGrades[uvi.grade] : null;
  const progress =
    uvi && nextGrade
      ? ((uvi.score - gradeMinimums[uvi.grade]) /
          (gradeMinimums[nextGrade] - gradeMinimums[uvi.grade])) *
        100
      : 100;

  return (
    <section
      aria-labelledby="uvi-analysis-title"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
        BEWO Intelligence
      </p>
      <h2
        id="uvi-analysis-title"
        className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950"
      >
        UVI Analyse
      </h2>
      {!uvi ? (
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Vervollständigen Sie die Haushaltseingaben für eine UVI-Analyse.
        </p>
      ) : (
        <>
          <dl className="mt-5 grid gap-3">
            <div className="rounded-2xl bg-green-50 p-4">
              <dt className="font-bold text-green-950">Stärkster Pluspunkt</dt>
              <dd className="mt-1 text-sm leading-6 text-green-950">
                {positive
                  ? factorDescription(positive)
                  : "Keines der Kriterien erreicht derzeit 100 Punkte."}
              </dd>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <dt className="font-bold text-amber-950">Größte Belastung</dt>
              <dd className="mt-1 text-sm leading-6 text-amber-950">
                {negative
                  ? factorDescription(negative)
                  : "Alle Kriterien erreichen 100 Punkte."}
              </dd>
            </div>
            <div className="rounded-2xl bg-blue-50 p-4">
              <dt className="font-bold text-blue-950">Potenzieller UVI-Gewinn</dt>
              <dd className="mt-1 text-sm leading-6 text-blue-950">
                {recommendations.length > 0
                  ? `+${recommendations[0].points} Punkte, falls die ${recommendations[0].label} um 10 % sinken.`
                  : "Keines der geprüften 10-%-Szenarien erhöht den UVI."}
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Bei Gleichstand wird das zuerst bewertete Kriterium angezeigt.
            Die Kategorien werden anhand ihrer internen UVI-Schwellen bewertet.
            Angezeigte Werte sind gerundet; die Bewertung verwendet ungerundete
            Werte.
          </p>

          <details className="mt-5 text-sm leading-6 text-slate-600">
            <summary className="cursor-pointer font-semibold text-blue-800">
              Alle fünf Faktoren und Schwellen ansehen
            </summary>
            <ul className="mt-3 space-y-3">
              {factors.map((factor) => (
                <li key={factor.id}>
                  <strong>{factorDescription(factor)}</strong>{" "}
                  100 Punkte bis {numberFormat.format(factor.lower)}, 50 bis{" "}
                  {numberFormat.format(factor.upper)}, darüber 0 ({factor.unit}).
                </li>
              ))}
            </ul>
          </details>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            Das 10-%-Szenario ist ein getrenntes Rechenbeispiel, keine
            garantierte Einsparung. Weitere Maßnahmen und deren gemeinsame
            Prognose finden Sie im Action Plan.
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-bold text-slate-950">
              Aufstieg zur nächsten Klasse
            </h3>
            {nextGrade ? (
              <>
                <p className="mt-2 text-sm text-slate-700">
                  Aktuell: Klasse {uvi.grade} · Für Klasse {nextGrade} fehlen{" "}
                  <strong>{gradeMinimums[nextGrade] - uvi.score} Punkte</strong>.
                </p>
                {nextGrade !== "A" && (
                  <p className="mt-1 text-sm text-slate-700">
                    Für Klasse A fehlen {gradeMinimums.A - uvi.score} Punkte.
                  </p>
                )}
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-sm font-bold text-slate-700">{uvi.grade}</span>
                  <div
                    role="progressbar"
                    aria-label="Fortschritt zur nächsten UVI-Klasse"
                    aria-valuemin={gradeMinimums[uvi.grade]}
                    aria-valuemax={gradeMinimums[nextGrade]}
                    aria-valuenow={uvi.score}
                    className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200"
                  >
                    <div className="h-full rounded-full bg-green-600" style={{ width: `${progress}%` }} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{nextGrade}</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Die Punktedifferenz ist ein rechnerisches Ziel; die
                  10-%-Szenarien garantieren keinen Klassenaufstieg.
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-700">
                Aktuell: Klasse A. Die höchste Klasse ist bereits erreicht.
              </p>
            )}
          </div>
        </>
      )}
    </section>
  );
}
