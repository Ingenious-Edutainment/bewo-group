import type {
  UviAction,
  UviGrade,
  UviMilestones,
  UviResult,
} from "../../utils/uviEngine";

type Props = {
  current: UviResult | null;
  projected: UviResult | null;
  actionPlan: UviAction[];
  quickWins: UviAction[];
  milestones: UviMilestones | null;
  futureClass: UviGrade | null;
};

const currencyFormat = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
});
const ratioFormat = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 2,
});

export default function UviActionPlanCard({
  current,
  projected,
  actionPlan,
  quickWins,
  milestones,
  futureClass,
}: Props) {
  return (
    <section
      aria-labelledby="uvi-action-plan-title"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
        BEWO Roadmap
      </p>
      <h2
        id="uvi-action-plan-title"
        className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950"
      >
        BEWO Action Plan
      </h2>
      {!current || !projected || !milestones ? (
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Vervollständigen Sie die Haushaltseingaben für einen Aktionsplan.
        </p>
      ) : (
        <>
          {actionPlan.length > 0 ? (
            <ol className="mt-5 space-y-3">
              {actionPlan.map((action, index) => (
                <li
                  key={action.category}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-sm font-bold text-green-700">
                    Schritt {index + 1}
                  </p>
                  <h3 className="mt-1 font-bold text-slate-950">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    Rechenbeispiel: {action.percent} % weniger (
                    {currencyFormat.format(action.annualReduction)} pro Jahr)
                    ergibt nach diesem Schritt UVI {action.resultingScore}{" "}
                    (+{action.points} Punkte).
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-5 text-sm leading-6 text-slate-600">
              Keines der geprüften Einzelszenarien erhöht den UVI. Ein
              Kostenvergleich kann dennoch sinnvoll sein.
            </p>
          )}

          <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-blue-950">
            <h3 className="font-bold">UVI- und Klassenprognose</h3>
            <p className="mt-2 text-sm leading-6">
              Aktuell: UVI {current.score}, Klasse {current.grade}
              {" → "}
              Nach den angezeigten Schritten: UVI {projected.score}, Klasse{" "}
              {futureClass}
            </p>
            <div
              role="progressbar"
              aria-label="Prognostizierter UVI"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={projected.score}
              className="mt-3 h-3 overflow-hidden rounded-full bg-blue-200"
            >
              <div
                className="h-full rounded-full bg-blue-700"
                style={{ width: `${projected.score}%` }}
              />
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-slate-950">Meilensteine</h3>
            {milestones.nextGrade ? (
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Nächste Klasse {milestones.nextGrade}: noch{" "}
                {milestones.pointsToNext} Punkte.{" "}
                {milestones.nextGrade !== "A" &&
                  `Bis Klasse A fehlen ${milestones.pointsToA} Punkte.`}
              </p>
            ) : (
              <p className="mt-2 text-sm text-slate-700">
                Klasse A ist bereits erreicht.
              </p>
            )}
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-slate-950">Quick Wins</h3>
            {quickWins.length ? (
              <ol className="mt-3 space-y-3">
                {quickWins.map((action) => (
                  <li
                    key={action.category}
                    className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-950"
                  >
                    <strong>{action.title}</strong>: {action.percent} % weniger,
                    einzeln +{action.points} UVI-Punkte (
                    {ratioFormat.format(action.points / action.percent)} Punkte
                    je Prozentpunkt Senkung).
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-sm text-slate-600">
                In den Einzelszenarien ist kein unmittelbarer Punktgewinn
                erkennbar.
              </p>
            )}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">
            5 %, 10 % und 15 % sind hypothetische Kostensenkungen, keine
            geprüfte Umsetzbarkeit. Die Schritte werden nacheinander
            neu berechnet; Kostenanteile können sich gegenseitig beeinflussen.
            Fixkosten, insbesondere die Wassergrundgebühr, lassen sich nicht
            unbedingt senken. Quick Wins bewerten Punkte pro Prozentpunkt
            Senkung als Aufwands-Näherung – tatsächlicher Zeit- und
            Kostenaufwand ist unbekannt. Die Auswahl ist schrittweise und prüft
            keine Kombinationen ohne sofortigen Punktgewinn.
          </p>
        </>
      )}
    </section>
  );
}
