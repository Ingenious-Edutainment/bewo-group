import type { Metadata } from "next";
import LegalPage from "../../components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Nutzungsbedingungen | BEWO Group",
  description: "Nutzungsbedingungen der Plattform BEWO Group.",
};

export default function NutzungsbedingungenPage() {
  return (
    <LegalPage title="Nutzungsbedingungen">
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Zweck der Plattform
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          BEWO Group stellt Informationen und einfache Online-Rechner zu
          Wohnen, Energie, Verbrauch und Pflege bereit, um Themen des
          bewussten Wohnens verständlich aufzubereiten.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Kostenfreie Nutzung</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Die derzeit angebotenen Inhalte und Rechner können kostenfrei genutzt
          werden. Für die Nutzung ist keine Registrierung erforderlich.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Informationscharakter
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Die Inhalte dienen der allgemeinen Information und Orientierung. Sie
          ersetzen keine individuelle Beratung oder Prüfung des Einzelfalls.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Nutzung der Rechner
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Die bereitgestellten Rechner dienen ausschließlich Informations- und
          Orientierungszwecken. Ergebnisse beruhen auf den eingegebenen Werten
          und den jeweils beschriebenen vereinfachten Berechnungen.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Eigenverantwortung der Nutzer
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Nutzerinnen und Nutzer prüfen, ob Informationen und Ergebnisse für
          ihren konkreten Zweck geeignet sind. Entscheidungen sollten nicht
          allein auf Grundlage einer Rechnerausgabe getroffen werden.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Änderungen des Angebots
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Inhalte, Funktionen und die Verfügbarkeit der Plattform können
          weiterentwickelt, geändert oder eingestellt werden.
        </p>
      </section>
    </LegalPage>
  );
}
