import type { Metadata } from "next";
import LegalPage from "../../components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Haftungsausschluss | BEWO Group",
  description: "Haftungsausschluss für Inhalte und Rechner von BEWO Group.",
};

export default function HaftungsausschlussPage() {
  return (
    <LegalPage title="Haftungsausschluss">
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Haftung für Inhalte
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Die Inhalte werden mit Sorgfalt erstellt und gepflegt. Dennoch kann
          keine Gewähr für Vollständigkeit, Richtigkeit oder Aktualität
          übernommen werden. Gesetzliche Haftung bleibt unberührt.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Haftung für Berechnungen
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Rechner verwenden vereinfachte Formeln und die von Nutzern
          eingegebenen Werte. Die Berechnungsergebnisse stellen keine Beratung
          dar und dienen ausschließlich der Orientierung. Prüfen Sie wichtige
          Werte und Entscheidungen anhand geeigneter, aktueller Informationen.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Verfügbarkeit der Webseite
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Eine ununterbrochene oder jederzeit störungsfreie Verfügbarkeit der
          Website kann nicht zugesagt werden. Wartung, technische Störungen oder
          Umstände außerhalb des Einflussbereichs des Betreibers können die
          Verfügbarkeit beeinträchtigen.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Externe Verweise</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Sofern diese Website auf externe Angebote verweist, liegen deren
          Inhalte und Datenschutzpraktiken außerhalb des Einflussbereichs des
          Betreibers. Für die Inhalte der verlinkten Seiten sind deren jeweilige
          Anbieter verantwortlich.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Keine Beratung</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Die bereitgestellten Informationen und Ergebnisse stellen keine
          rechtliche, steuerliche, finanzielle, medizinische oder pflegerische
          Beratung dar und ersetzen keine individuelle Beratung durch
          qualifizierte Stellen.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Keine Gewähr</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Für die Nutzung der Inhalte und Rechner wird keine Gewähr für
          Vollständigkeit, Richtigkeit oder Aktualität übernommen. Zwingende
          gesetzliche Ansprüche bleiben unberührt.
        </p>
      </section>
    </LegalPage>
  );
}
