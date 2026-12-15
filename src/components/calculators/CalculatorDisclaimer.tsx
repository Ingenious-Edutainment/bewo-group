export default function CalculatorDisclaimer() {
  return (
    <aside className="rounded-2xl border border-blue-200 bg-blue-50 p-6 text-sm leading-6 text-slate-700 lg:col-span-2">
      <h2 className="font-bold text-blue-900">Hinweis</h2>
      <p className="mt-2">
        Die Ergebnisse dieses Rechners dienen ausschließlich Informations- und
        Orientierungszwecken.
      </p>
      <p className="mt-2">
        Es wird keine Gewähr für Vollständigkeit, Richtigkeit oder Aktualität
        übernommen.
      </p>
      <p className="mt-2">
        Die Ergebnisse stellen keine rechtliche, steuerliche, finanzielle,
        medizinische oder pflegerische Beratung dar.
      </p>
    </aside>
  );
}
