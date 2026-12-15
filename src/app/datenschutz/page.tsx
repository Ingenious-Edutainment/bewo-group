import type { Metadata } from "next";
import LegalPage from "../../components/legal/LegalPage";
import { legalContact } from "../../config/legal";

export const metadata: Metadata = {
  title: "Datenschutz | BEWO Group",
  description: "Datenschutzerklärung der Plattform BEWO Group.",
};

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <p className="leading-7 text-slate-600">
        Diese Datenschutzerklärung bildet eine erste Struktur. Vor dem
        öffentlichen Betrieb müssen insbesondere Hosting, tatsächliche
        Speicherdauern und gegebenenfalls eingesetzte Drittanbieter anhand der
        konkreten Website-Konfiguration ergänzt und geprüft werden.
      </p>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Allgemeine Hinweise
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Der Schutz personenbezogener Daten ist wichtig. Personenbezogene
          Daten werden nur im Rahmen des Betriebs dieser Website und nach den
          jeweils geltenden Datenschutzvorschriften verarbeitet. Diese
          Website enthält Informationsseiten und Rechner. Die Eingaben der
          Rechner werden für die Berechnung im Browser verarbeitet; die
          Rechner übermitteln diese Eingaben nicht an BEWO Group.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Verantwortlicher</h2>
        <address className="mt-3 not-italic leading-7 text-slate-700">
          {legalContact.name}
          <br />
          {legalContact.address.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
          E-Mail:{" "}
          <a
            className="text-blue-800 underline underline-offset-4"
            href={`mailto:${legalContact.email}`}
          >
            {legalContact.email}
          </a>
        </address>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Erhebung technischer Daten
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Beim Aufruf einer Website können technisch erforderliche
          Verbindungsdaten anfallen. Welche Daten dabei konkret verarbeitet
          werden, hängt insbesondere von der eingesetzten Hosting- und
          Serverkonfiguration ab und muss vor dem Livegang ergänzt werden.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Server-Logfiles</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Hosting-Anbieter können Zugriffe in Server-Logfiles protokollieren,
          etwa zur Sicherstellung des technischen Betriebs und zur
          Fehleranalyse. Verantwortlicher, Umfang, Zweck, Rechtsgrundlage und
          konkrete Löschfristen sind anhand des tatsächlich beauftragten
          Hostings zu ergänzen; hierzu liegen in dieser Datenschutzerklärung
          keine verifizierten Anbieter- oder Fristangaben vor.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Kontaktaufnahme</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Wenn Sie per E-Mail oder Telefon Kontakt aufnehmen, werden die von
          Ihnen übermittelten Angaben zur Bearbeitung Ihrer Anfrage verwendet.
          Die Daten werden gelöscht, sobald die Anfrage erledigt ist, soweit
          keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Bitte
          übermitteln Sie keine sensiblen Informationen, die für Ihre Anfrage
          nicht erforderlich sind.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Cookies</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Ob und welche Cookies oder vergleichbaren Speichertechnologien durch
          Hosting, eingebundene Dienste oder die endgültige Website-Version
          eingesetzt werden, ist vor dem Livegang anhand der tatsächlichen
          Konfiguration zu prüfen und hier konkret zu beschreiben. Nicht
          erforderliche Technologien dürfen nicht ohne die dafür erforderliche
          Grundlage aktiviert werden.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Analyse-Tools</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Werden Analyse-Tools eingesetzt, müssen deren Anbieter, Zwecke,
          Datenarten, Rechtsgrundlagen, Empfänger und Speicherdauern vor ihrer
          Aktivierung hier ergänzt werden. Derzeit werden in dieser
          Datenschutzerklärung keine konkreten Analyse-Anbieter benannt.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Google AdSense (Vorbereitung)
        </h2>
        <p className="mt-3 leading-7 text-slate-700">
          Dieser Abschnitt ist für eine mögliche spätere Einbindung von Google
          AdSense vorgesehen. Vor einer Aktivierung müssen die dann geltenden
          Informationen zu Datenverarbeitung, Cookies, Einwilligungen,
          Empfängern und gegebenenfalls Drittlandübermittlungen ergänzt werden.
          Dieser Hinweis beschreibt keine aktuell aktive AdSense-Einbindung.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Speicherdauer</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Personenbezogene Daten werden nur so lange gespeichert, wie es für
          den jeweiligen Zweck erforderlich ist oder gesetzliche Pflichten
          bestehen. Die konkrete Speicherdauer technischer Daten richtet sich
          auch nach der tatsächlichen Hosting-Konfiguration und ist vor dem
          Livegang einzutragen.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Rechte der Nutzer</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Betroffene Personen können im Rahmen der gesetzlichen Voraussetzungen
          Auskunft über personenbezogene Daten sowie deren Berichtigung,
          Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit
          verlangen. Außerdem können sie einer Verarbeitung widersprechen und
          sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Anfragen
          hierzu können an die oben genannte Kontaktadresse gerichtet werden.
        </p>
      </section>
    </LegalPage>
  );
}
