import { generateDataQualityReport, generateImportPreview, generateMeterStatus, getSupportedDevices, getSupportedSources } from "../../utils/smartMeterHub";

export default function SmartMeterHubCard() {
  const devices = getSupportedDevices();
  const sources = getSupportedSources();
  const status = generateMeterStatus();
  const preview = generateImportPreview();
  const quality = generateDataQualityReport();
  return (
    <section aria-labelledby="smart-meter-hub-title" className="mt-7 border-t border-slate-200 pt-6">
      <h3 id="smart-meter-hub-title" className="text-xl font-extrabold text-slate-950">Smart Meter Hub</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">Konzeptionelle Vorbereitung für folgende Geräte und Datenquellen. Es sind noch keine Geräte oder Importe angebunden.</p>
      <h4 className="mt-4 font-bold text-slate-950">Vorgesehene Geräte</h4>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {devices.map((device) => (
          <li key={device.id} className="rounded-xl bg-slate-50 p-3 text-sm text-slate-800">
            {device.label} · <span className="text-slate-600">Nicht verbunden</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
        <p><strong>Vorgesehene Lesefrequenzen:</strong> {status.frequencies.map((frequency) => frequency.label).join(" · ")} (nur Anzeige)</p>
        <p className="break-words"><strong>Vorgesehene Datenquellen:</strong> {sources.join(" · ")}</p>
        <p><strong>Importstatus:</strong> Nicht verfügbar · noch kein Import</p>
        <p><strong>Datenqualität:</strong> {quality.status === "no-data" ? "Keine Daten" : quality.status === "partial" ? "Teilweise Daten" : "Vollständige Daten"} ({quality.readingCount} Messwerte)</p>
      </div>
      <h4 className="mt-5 font-bold text-slate-950">Import Pipeline · Konzept</h4>
      <ol aria-label="Geplante Import Pipeline" className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        {preview.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true" className="text-slate-400">→</span>}
            <span className="rounded-lg border border-slate-200 px-2 py-1 text-slate-700">{step}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs leading-5 text-slate-500">Nur eine Darstellung: Es werden keine Messwerte importiert, geprüft oder an Timeline, UVI oder Bericht übergeben.</p>
    </section>
  );
}
