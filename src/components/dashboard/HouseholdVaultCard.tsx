import { createDigitalTwinOverview } from "../../utils/digitalTwinFoundation";
import type { UviInput } from "../../utils/uviEngine";
import SmartMeterHubCard from "./SmartMeterHubCard";

const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });

export default function HouseholdVaultCard({ input }: { input: UviInput | null }) {
  const vault = createDigitalTwinOverview(input);
  const sections = [
    { title: "Wohnung / Haus", detail: input ? `Wohnfläche: ${number.format(input.area)} m²` : "Noch keine gültigen Angaben" },
    { title: "Bewohner", detail: input ? `${input.people} Personen` : "Noch keine gültigen Angaben" },
    { title: "Energie", detail: input ? "Kosten aus Dashboard-Eingaben" : "Noch keine gültigen Angaben" },
    { title: "Wasser", detail: input ? "Kosten aus Dashboard-Eingaben" : "Noch keine gültigen Angaben" },
    { title: "Smart Meter", detail: "Vorbereitet · nicht verbunden" },
    { title: "Berichte", detail: "Nur während dieser Sitzung im Dashboard" },
    { title: "Timeline", detail: input ? "Fiktiver Demo-Verlauf" : "Nach gültigen Angaben verfügbar" },
  ];
  return (
    <section aria-labelledby="vault-title" className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">Digital Twin · lokale Vorbereitung</p>
      <h2 id="vault-title" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">BEWO Household Vault</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Zentrale Übersicht für zukünftige Haushaltsdaten. Keine Speicherung, kein Konto und keine Geräteanbindung.</p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {sections.map((section) => (
          <div key={section.title} className="min-w-0 rounded-xl bg-slate-50 p-3 text-sm">
            <h3 className="font-bold text-slate-950">{section.title}</h3>
            <p className="mt-1 break-words text-slate-600">{section.detail}</p>
          </div>
        ))}
      </div>
      <h3 className="mt-6 font-bold text-slate-950">Geräte-Register · Demo</h3>
      <p className="mt-1 text-sm text-slate-600">Beispiele, keine erkannten oder registrierten Geräte.</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {vault.devices.map((device) => (
          <li key={device.id} className="flex flex-wrap justify-between gap-x-3 rounded-xl border border-slate-200 p-3 text-sm">
            <span className="font-semibold text-slate-900">{device.label}</span>
            <span className="text-slate-600">Nicht verbunden</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-5 text-slate-500">
        Datenquellen: {input ? "manuelle Eingaben und erzeugte Demo-Werte" : "noch keine"}.
        Smart-Meter-Status „Vorbereitet“ beschreibt nur die Struktur, keine funktionsfähige Verbindung.
        Digital-Twin-Score, Datenabdeckung und Datenqualität sind noch nicht berechnet.
      </p>
      <SmartMeterHubCard />
    </section>
  );
}
