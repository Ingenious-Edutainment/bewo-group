import { generateTimelineEntries, generateTimelineSummary } from "../../utils/householdTimelineEngine";
import type { UviInput } from "../../utils/uviEngine";

const currency = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const abbreviations = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

export default function HouseholdTimelineCard({ input }: { input: UviInput | null }) {
  const entries = input ? generateTimelineEntries(input) : null;
  const summary = entries ? generateTimelineSummary(entries) : null;
  const points = entries?.map((entry, index) => `${40 + index * 46},${120 - entry.uvi}`).join(" ");

  return (
    <section aria-labelledby="timeline-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Lokaler Demo-Modus</p>
      <h2 id="timeline-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Household Timeline</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Fiktive Vergleichsmonate, keine gespeicherten oder gemessenen Verlaufsdaten.
        Dezember dient ausschließlich als Referenz für die aktuellen Eingaben;
        Januar bis November werden mit pauschalen Faktoren daraus abgeleitet.
      </p>
      {!entries || !summary ? (
        <p className="mt-4 text-sm text-slate-600">Vervollständigen Sie die Haushaltseingaben für einen Demo-Verlauf.</p>
      ) : (
        <>
          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-blue-950">
            <h3 className="font-bold">Demo-Trend gegenüber November</h3>
            <p className="mt-2 text-sm">Vorheriger UVI {summary.previousUvi} → aktueller UVI {summary.currentUvi} ({summary.change > 0 ? "+" : ""}{summary.change} Punkte) · {summary.direction}</p>
            <p className="mt-1 text-sm">{summary.message}</p>
          </div>
          <div className="mt-6">
            <h3 className="font-bold text-slate-950">UVI Verlauf</h3>
            <svg role="img" aria-label="Demo-UVI von Januar bis Dezember, Skala 0 bis 100" viewBox="0 0 565 155" className="mt-3 block h-auto w-full" xmlns="http://www.w3.org/2000/svg">
              <line x1="40" y1="20" x2="546" y2="20" stroke="#cbd5e1" />
              <line x1="40" y1="120" x2="546" y2="120" stroke="#cbd5e1" />
              <text x="0" y="24" fontSize="12" fill="#475569">100</text>
              <text x="18" y="124" fontSize="12" fill="#475569">0</text>
              <polyline points={points} fill="none" stroke="#1e40af" strokeWidth="3" strokeLinejoin="round" />
              {entries.map((entry, index) => (
                <g key={entry.month}>
                  <circle cx={40 + index * 46} cy={120 - entry.uvi} r="3" fill="#1e40af" />
                  <text x={40 + index * 46} y="142" textAnchor="middle" fontSize="10" fill="#475569">{abbreviations[index]}</text>
                </g>
              ))}
            </svg>
          </div>
          <div className="mt-5">
            <h3 className="font-bold text-slate-950">Verlauf &amp; Erkenntnisse</h3>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-slate-700">
              {summary.insights.map((insight) => <li key={insight}>{insight}</li>)}
            </ul>
          </div>
          <div className="mt-5">
            <h3 className="font-bold text-slate-950">Kostenverlauf · Demo-Werte pro Monat</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {entries.map((entry) => (
                <div key={entry.month} className="min-w-0 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  <p className="font-bold text-slate-950">{entry.month} · UVI {entry.uvi} · Klasse {entry.grade}</p>
                  <p className="mt-1 break-words">Wohnen {currency.format(entry.housing)} · Energie {currency.format(entry.energy)}</p>
                  <p className="break-words">Wasser {currency.format(entry.water)} · Gesamt {currency.format(entry.total)}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">Gesamt enthält gegebenenfalls Zusatzkosten. UVI und Kosten sind Rechenbeispiele, keine tatsächlichen Monatswerte.</p>
        </>
      )}
    </section>
  );
}
