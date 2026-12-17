import type { Metadata } from "next";
import Link from "next/link";
import FAQSection from "../../../components/seo/FAQSection";
import FAQSchema from "../../../components/seo/FAQSchema";
import { uviQuestions } from "../../../data/knowledgeCenter";

const pageUrl =
  "https://bewo-group.com/wissen/unterjaehrige-verbrauchsinformation";

export const metadata: Metadata = {
  title: "Unterjährige Verbrauchsinformation (uVi) 2027 | BEWO Group",
  description:
    "Unterjährige Verbrauchsinformation (uVi): Pflichten ab 2027, Fristen, Heizkostenverordnung, Fernablesbarkeit und wichtige Informationen für Vermieter und Mieter.",
  alternates: { canonical: pageUrl },
};

const legalSources = [
  {
    title: "§ 5 HeizkostenV – Ausstattung zur Verbrauchserfassung",
    href: "https://www.gesetze-im-internet.de/heizkostenv/__5.html",
  },
  {
    title: "§ 6a HeizkostenV – Abrechnungs- und Verbrauchsinformationen",
    href: "https://www.gesetze-im-internet.de/heizkostenv/__6a.html",
  },
  {
    title: "§ 6b HeizkostenV – Verarbeitung von Daten",
    href: "https://www.gesetze-im-internet.de/heizkostenv/__6b.html",
  },
  {
    title: "§ 12 HeizkostenV – Kürzungsrecht",
    href: "https://www.gesetze-im-internet.de/heizkostenv/__12.html",
  },
  {
    title: "dena/KEDi – Unterjährige Verbrauchsinformationen",
    href: "https://www.kedi-dena.de/gebaeude/foerderung-regulatorik/unterjaehrige-verbrauchsinformationen/",
  },
];

const keyDates = [
  {
    date: "1. Dezember 2021",
    description:
      "Neu installierte Ausstattungen zur Verbrauchserfassung müssen grundsätzlich fernablesbar sein. § 5 Absatz 2 HeizkostenV enthält eine Ausnahme für einzelne Geräte in bestimmten nicht fernablesbaren Gesamtsystemen.",
  },
  {
    date: "1. Januar 2022",
    description:
      "Sind fernablesbare Ausstattungen installiert, müssen Verbrauchsinformationen nach § 6a HeizkostenV monatlich mitgeteilt werden.",
  },
  {
    date: "1. Dezember 2022",
    description:
      "Neu installierte fernablesbare Geräte müssen grundsätzlich sicher an ein Smart-Meter-Gateway angebunden werden können. Das Gesetz verlangt damit nicht automatisch, dass ein Gateway bereits vorhanden ist.",
  },
  {
    date: "31. Dezember 2026",
    description:
      "Die Nachrüstfrist für ältere, nicht fernablesbare Ausstattungen endet grundsätzlich. § 5 Absatz 3 nennt Ausnahmen, wenn die Umrüstung im Einzelfall technisch unmöglich wäre oder einen unangemessenen Aufwand beziehungsweise eine unbillige Härte bedeuten würde.",
  },
  {
    date: "Ab 2027",
    description:
      "Mit dem Ende der Nachrüstfrist wird die monatliche uVi für weitere betroffene Nutzer relevant. Die dena/KEDi beschreibt hierfür insbesondere vermietete Wohngebäude mit zentraler Heizungsanlage und mehr als zwei Wohneinheiten. Ausnahmen und die konkreten gesetzlichen Voraussetzungen bleiben zu beachten.",
  },
];

const monthlyInformation = [
  "Verbrauch des Nutzers im letzten Monat in Kilowattstunden.",
  "Vergleich mit dem Verbrauch des Vormonats desselben Nutzers.",
  "Vergleich mit dem entsprechenden Vorjahresmonat desselben Nutzers, soweit diese Daten erhoben wurden.",
  "Vergleich mit einem normierten oder durch Vergleichstests ermittelten Durchschnittsnutzer derselben Nutzerkategorie.",
];

export default function UnterjaehrigeVerbrauchsinformationPage() {
  return (
    <main className="min-w-0 flex-1 bg-slate-50 text-slate-900">
      <FAQSchema items={uviQuestions} />
      <header className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">
            BEWO Group · Wissen &amp; Orientierung
          </p>
          <h1 className="mt-4 max-w-4xl break-words text-3xl font-extrabold tracking-tight sm:text-5xl">
            Unterjährige Verbrauchsinformation (uVi) 2027
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            Pflichten, Fristen und Verbrauchstransparenz für Vermieter,
            Eigentümer und Mieter.
          </p>
          <p className="mt-5 max-w-3xl leading-7 text-slate-200">
            Die unterjährige Verbrauchsinformation ermöglicht Nutzern einen
            regelmäßigen Überblick über ihren Heiz- und Warmwasserverbrauch.
            Die gesetzlichen Vorgaben der Heizkostenverordnung sollen die
            Verbrauchstransparenz verbessern und einen bewussteren
            Energieverbrauch fördern.
          </p>
          <p className="mt-4 max-w-3xl rounded-xl border border-blue-800 bg-slate-900 p-4 text-sm leading-6 text-blue-100">
            Zum Jahreswechsel 2026/2027 endet grundsätzlich die Frist, ältere
            Verbrauchserfassungsgeräte fernablesbar nachzurüsten. Dadurch kann
            die monatliche uVi für weitere Nutzer relevant werden; sie gilt
            jedoch nicht ausnahmslos für alle Vermieter und Gebäude.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0 space-y-8">
            <section
              id="gesetzliche-grundlagen"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Welche gesetzlichen Regelungen gelten?
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                Die Heizkostenverordnung (HeizkostenV) regelt unter anderem die
                verbrauchsabhängige Abrechnung zentraler Heizungs- und
                Warmwasserversorgungen. § 5 behandelt die Messausstattung,
                § 6a die Abrechnungs- und Verbrauchsinformationen, § 6b den
                zulässigen Umfang der Datenverarbeitung und § 12 mögliche
                Kürzungsrechte.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                Seit dem 1. Januar 2022 ist die monatliche Mitteilung
                vorgeschrieben, wenn fernablesbare Ausstattungen zur
                Verbrauchserfassung installiert sind. Für ältere, nicht
                fernablesbare Geräte endet die Nachrüstfrist grundsätzlich am
                31. Dezember 2026. Das ist keine pauschale Pflicht ohne
                Ausnahmen: § 5 Absatz 3 berücksichtigt technische
                Unmöglichkeit, unangemessenen Aufwand und unbillige Härten.
                Weitere Ausnahmen enthält § 11 HeizkostenV im dort bestimmten
                Anwendungsbereich.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                Die dena/KEDi beschreibt die ab 2027 erwartete Reichweite
                insbesondere für vermietete Wohngebäude mit zentraler
                Heizungsanlage und mehr als zwei Wohneinheiten. Maßgeblich
                bleiben im Einzelfall die gesetzlichen Voraussetzungen, die
                konkrete Versorgungssituation und einschlägige Ausnahmen.
              </p>
              <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
                <strong>Begriffe klar getrennt:</strong> Die gesetzliche{" "}
                <strong>uVi</strong> bedeutet unterjährige
                Verbrauchsinformation. Der{" "}
                <Link
                  href="/uvi"
                  className="font-bold text-blue-800 underline underline-offset-4"
                >
                  BEWO Universal Value Index (UVI)
                </Link>{" "}
                ist dagegen ein eigenständiges, internes Bewertungsmodell. Der
                BEWO UVI ist nicht gesetzlich vorgeschrieben und nicht mit der
                uVi gleichzusetzen.
              </div>
            </section>

            <section
              id="betroffene"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Wer ist betroffen?
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                Die HeizkostenV verteilt Kosten auf Nutzer, die mit Wärme oder
                Warmwasser versorgt werden. Bei zentraler Versorgung ist der
                Gebäudeeigentümer grundsätzlich für die Pflichten gegenüber
                den Nutzern verantwortlich. Je nach Eigentums- und
                Vertragsverhältnis können auch eine
                Wohnungseigentümergemeinschaft, ein zur Nutzungsüberlassung
                Berechtigter oder ein Wärmelieferer die gesetzlich bestimmten
                Rechte und Pflichten haben.
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  [
                    "Vermieter und Eigentümer",
                    "Sorgen im Rahmen ihrer gesetzlichen Zuständigkeit für geeignete Erfassung und die Mitteilung der vorgeschriebenen Informationen.",
                  ],
                  [
                    "Hausverwaltungen und WEG",
                    "Organisieren Abläufe für die zuständige Eigentümerseite. Die konkrete Verantwortung richtet sich nach Rechtsverhältnis und Aufgabe.",
                  ],
                  [
                    "Messdienstleister",
                    "Können mit Erfassung, Abrechnung oder Bereitstellung beauftragt werden. Das ersetzt nicht automatisch die Prüfung der Zuständigkeit.",
                  ],
                  [
                    "Mieter und andere Nutzer",
                    "Erhalten die Informationen, wenn die gesetzlichen Voraussetzungen erfüllt sind. Für Rückfragen sind regelmäßig Vermieter, Verwaltung oder Messdienstleister die passenden Anlaufstellen.",
                  ],
                ].map(([title, description]) => (
                  <li
                    key={title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <h3 className="font-bold text-slate-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {description}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Die Regeln betreffen nicht pauschal jede Gebäude- und
                Vertragsart. Maßgeblich sind unter anderem die zentrale
                Wärmeversorgung, die installierte Messtechnik und mögliche
                gesetzliche Ausnahmen.
              </p>
            </section>

            <section
              id="fristen"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Fristen 2021 bis 2027
              </h2>
              <ol className="mt-5 space-y-4 border-l-2 border-blue-200 pl-5">
                {keyDates.map(({ date, description }) => (
                  <li key={date} className="relative min-w-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full bg-blue-700 ring-4 ring-white"
                    />
                    <h3 className="font-bold text-blue-900">{date}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-700">
                      {description}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                Übergangsregeln und Ausnahmen können im Einzelfall entscheidend
                sein. Diese Übersicht ersetzt keine Prüfung des Gesetzes und
                der konkreten Gebäudesituation.
              </p>
            </section>

            <section
              id="inhalt-der-uvi"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Welche Informationen muss die uVi enthalten?
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                § 6a Absatz 2 HeizkostenV nennt für die monatliche
                Verbrauchsinformation insbesondere:
              </p>
              <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-700 marker:font-bold marker:text-blue-800">
                {monthlyInformation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              <p className="mt-4 leading-7 text-slate-700">
                Die Angaben sollen den eigenen Verbrauch zeitlich und im
                Vergleich zu einer Nutzerkategorie einordnen. Weitere
                Auswertungen, Tipps oder Prognosen können ergänzend angeboten
                werden, sind aber nicht automatisch gesetzlich vorgeschriebene
                Bestandteile der monatlichen uVi.
              </p>
            </section>

            <section
              id="technik"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Wie werden Verbrauchsdaten erfasst?
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                § 5 HeizkostenV nennt Wärmezähler oder Heizkostenverteiler für
                den anteiligen Wärmeverbrauch sowie Warmwasserzähler für den
                anteiligen Warmwasserverbrauch. Welche Ausstattung passt,
                hängt vom Heizsystem und der konkreten Messstelle ab.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  [
                    "Fernablesbare Geräte",
                    "Sie können nach § 5 ohne Zugang zu einzelnen Nutzeinheiten abgelesen werden.",
                  ],
                  [
                    "Walk-by und Drive-by",
                    "Funkwerte können außerhalb der Wohnung beziehungsweise des Gebäudes ausgelesen werden; die konkrete Reichweite hängt vom System ab.",
                  ],
                  [
                    "Gateways",
                    "Ein Gateway kann Messwerte über eine technische Schnittstelle weiterleiten. Geräte, Netz und Dienstleister müssen dafür zusammenpassen.",
                  ],
                  [
                    "Anbindung an Smart-Meter-Gateways",
                    "Für bestimmte ab dem 1. Dezember 2022 installierte Geräte ist die sichere Anbindbarkeit gesetzlich vorgesehen. Das bedeutet nicht, dass überall bereits ein Smart-Meter-Gateway verbunden ist.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-slate-200 p-4"
                  >
                    <h3 className="font-bold text-slate-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Ein Smart Meter für Strom stellt nicht automatisch sämtliche
                Heiz- oder Warmwasserdaten bereit. Eine Übertragung setzt
                geeignete Geräte und Schnittstellen sowie passende
                Berechtigungen und Abläufe mit dem Dienstleister voraus.
                BEWO verbindet keine Zähler und liest keine Messdaten
                automatisch aus.
              </p>
            </section>

            <section
              id="bereitstellung"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="break-words text-2xl font-extrabold tracking-tight text-slate-950">
                Wie erhalten Mieter ihre Verbrauchsinformationen?
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                Die dena/KEDi beschreibt kurze digitale oder gedruckte Berichte
                als mögliche Form. Je nach Umsetzung können Informationen etwa
                über ein Portal, eine App, per E-Mail oder postalisch
                bereitgestellt werden. § 6a HeizkostenV verlangt, dass die
                Informationen den Nutzern mitgeteilt werden; ein bloß
                vorhandenes Online-Angebot erfüllt diese Anforderung nicht
                automatisch. Die konkrete Mitteilung und der Zugang müssen
                zuverlässig organisiert sein.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                Nicht jede App erfüllt allein durch ihre Existenz sämtliche
                gesetzlichen Anforderungen. Nutzer können bei Vermieter,
                Hausverwaltung oder Messdienstleister nachfragen, über welchen
                Weg die monatliche Information mitgeteilt wird.
              </p>
            </section>

            <section
              id="datenschutz"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Datenschutz bei Verbrauchsdaten
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                Verbrauchswerte, die einer Nutzeinheit zugeordnet werden
 können, können personenbezogene Daten sein. § 6b HeizkostenV begrenzt
                ihre Erhebung, Speicherung und Verwendung: Zulässig ist die
                Verarbeitung durch den Gebäudeeigentümer oder einen
                beauftragten Dritten nur, soweit sie für die
                verbrauchsabhängige Kostenverteilung und Abrechnung oder für
                die Informationspflichten nach § 6a erforderlich ist.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                Eigentümer und beauftragte Dienstleister müssen Zuständigkeiten,
                Zugriffe und Übermittlungswege entsprechend absichern. BEWO
                verarbeitet keine uVi-Messdaten und bietet keine geprüfte
                Messdatenverarbeitung oder Zähleranbindung an.
              </p>
            </section>

            <section
              id="folgen"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Welche Folgen haben Verstöße?
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                Nach § 12 Absatz 1 HeizkostenV kann ein Nutzer den auf ihn
                entfallenden Kostenanteil unter den gesetzlichen
                Voraussetzungen um 3 Prozent kürzen, wenn erforderliche
                fernablesbare Ausstattung entgegen § 5 nicht installiert ist
                oder die Informationen nach § 6a nicht beziehungsweise nicht
                vollständig mitgeteilt werden. Das ist kein automatischer
                Anspruch in jeder Situation. Die Vorschrift enthält zudem eine
                besondere Regelung für das Verhältnis eines einzelnen
                Wohnungseigentümers zur Wohnungseigentümergemeinschaft.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                Ob die Voraussetzungen erfüllt sind, hängt vom Einzelfall ab.
                Diese Seite berechnet keine Ansprüche und bietet keine
                individuelle Rechtsberatung.
              </p>
            </section>

            <section
              id="faq"
              className="scroll-mt-28"
              aria-label="Häufige Fragen zur unterjährigen Verbrauchsinformation"
            >
              <FAQSection
                title="Häufige Fragen zur uVi"
                items={uviQuestions}
              />
            </section>

            <section
              id="quellen"
              className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                Rechtsgrundlagen und weiterführende Informationen
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {legalSources.map(({ title, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-14 items-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-blue-800 underline underline-offset-4 hover:bg-blue-50"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Die dena/KEDi-Seite ist mit Stand November 2026 veröffentlicht.
                Gesetzliche Regelungen können sich ändern; prüfen Sie für
                verbindliche Informationen den aktuellen Gesetzeswortlaut.
              </p>
            </section>

            <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600">
              Hinweis: Die bereitgestellten Informationen dienen der
              allgemeinen Orientierung und ersetzen keine individuelle
              rechtliche Beratung.
            </p>
          </div>

          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <nav
              aria-label="Inhalte dieser Seite"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="font-extrabold text-slate-950">Auf dieser Seite</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  ["gesetzliche-grundlagen", "Gesetzliche Grundlagen"],
                  ["betroffene", "Wer ist betroffen?"],
                  ["fristen", "Fristen 2021–2027"],
                  ["inhalt-der-uvi", "Inhalte der uVi"],
                  ["technik", "Messtechnik"],
                  ["bereitstellung", "Bereitstellung"],
                  ["datenschutz", "Datenschutz"],
                  ["folgen", "Rechte und Pflichten"],
                  ["faq", "Häufige Fragen"],
                  ["quellen", "Quellen"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={`#${href}`}
                      className="text-blue-800 underline underline-offset-4 hover:text-blue-950"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        <section className="mt-10 rounded-3xl border border-blue-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
            Verbrauch verstehen und Haushaltskosten besser einschätzen
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">
            Das BEWO Haushalts-Dashboard unterstützt Sie dabei, Wohn-, Energie-
            und Verbrauchskosten gemeinsam zu betrachten.
          </p>
          <Link
            href="/haushalts-dashboard"
            className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-white hover:bg-blue-900"
          >
            Zum Haushalts-Dashboard
          </Link>
        </section>
      </div>
    </main>
  );
}
