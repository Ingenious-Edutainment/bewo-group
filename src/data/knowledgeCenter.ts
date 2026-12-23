import type { FAQItem } from "../components/seo/FAQSection";

type KnowledgeArea = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  questions: FAQItem[];
  cta?: {
    label: string;
    href: string;
  };
};

export const uviQuestions: FAQItem[] = [
  {
    question: "Was bedeutet uVi?",
    answer: "uVi steht für unterjährige Verbrauchsinformation. Nach § 6a HeizkostenV sind damit regelmäßige Informationen zum Heiz- und Warmwasserverbrauch gemeint, wenn fernablesbare Verbrauchserfassung installiert ist.",
  },
  {
    question: "Was ändert sich ab 2027?",
    answer: "Die Nachrüstfrist für viele ältere, nicht fernablesbare Geräte endet grundsätzlich am 31. Dezember 2026. Werden die Geräte fernablesbar, greift die monatliche Informationspflicht nach § 6a HeizkostenV, soweit keine einschlägige Ausnahme gilt. Das bedeutet nicht, dass ausnahmslos alle Vermieter betroffen sind.",
  },
  {
    question: "Seit wann gibt es die monatliche Verbrauchsinformation?",
    answer: "Seit dem 1. Januar 2022 müssen monatliche Verbrauchsinformationen mitgeteilt werden, wenn fernablesbare Ausstattungen zur Verbrauchserfassung installiert sind. Für frühere Abrechnungszeiträume galten gestufte Informationsintervalle.",
  },
  {
    question: "Welche Vermieter sind betroffen?",
    answer: "Die HeizkostenV betrifft insbesondere die Verteilung von Kosten zentraler Heizungs- und Warmwasserversorgung auf Nutzer. Nach § 6a ist die monatliche uVi an fernablesbare Verbrauchserfassung geknüpft. Die genaue Zuständigkeit hängt unter anderem von Gebäudeversorgung, Vertrags- und Eigentumsverhältnis sowie möglichen Ausnahmen ab.",
  },
  {
    question: "Welche Gebäude können ausgenommen sein?",
    answer: "§ 5 HeizkostenV sieht für bestimmte Nachrüstfälle Ausnahmen vor, wenn die Umrüstung technisch unmöglich wäre oder einen unangemessenen Aufwand beziehungsweise eine unbillige Härte verursachen würde. § 11 enthält weitere Ausnahmen zu bestimmten Pflichten der HeizkostenV. Ob eine Ausnahme im konkreten Fall greift, muss anhand der genauen Umstände geprüft werden.",
  },
  {
    question: "Welche Daten müssen monatlich bereitgestellt werden?",
    answer: "§ 6a Absatz 2 nennt den Verbrauch des letzten Monats in Kilowattstunden, den Vergleich mit dem Vormonat und – soweit erhoben – mit dem entsprechenden Vorjahresmonat desselben Nutzers sowie den Vergleich mit einem normierten oder durch Vergleichstests ermittelten Durchschnittsnutzer derselben Nutzerkategorie.",
  },
  {
    question: "Was bedeutet fernablesbar?",
    answer: "Nach § 5 HeizkostenV ist eine Ausstattung fernablesbar, wenn sie ohne Zugang zu einzelnen Nutzeinheiten abgelesen werden kann. Welche Technik dafür eingesetzt wird, hängt vom Messgerät und der Infrastruktur ab.",
  },
  {
    question: "Welche Messgeräte werden benötigt?",
    answer: "Für Wärme kommen je nach Heizsystem Wärmezähler oder Heizkostenverteiler in Betracht; Warmwasser wird mit Warmwasserzählern erfasst. Die Geräte müssen für das jeweilige System geeignet sein. Die HeizkostenV macht nicht ein einzelnes bestimmtes Fabrikat zur Pflicht.",
  },
  {
    question: "Ist ein Smart Meter zwingend notwendig?",
    answer: "Nicht automatisch. Seit dem 1. Dezember 2022 neu installierte fernablesbare Ausstattungen müssen grundsätzlich sicher an ein Smart-Meter-Gateway angebunden werden können; das ist nicht gleichbedeutend damit, dass in jedem Gebäude bereits ein Gateway installiert oder ein Strom-Smart-Meter vorhanden sein muss. § 5 enthält außerdem eine Ausnahme für bestimmte einzelne Ersatz- oder Ergänzungsgeräte in nicht fernablesbaren Gesamtsystemen.",
  },
  {
    question: "Wie werden die Verbrauchsdaten übertragen?",
    answer: "Mögliche Verfahren sind etwa Walk-by- oder Drive-by-Auslesung sowie Übertragung über Gateways. Ob Daten tatsächlich übertragen werden können, hängt von Geräten, Schnittstellen, Berechtigungen und dem beauftragten Messdienstleister ab. Eine automatische Datenanbindung wird hier nicht angeboten.",
  },
  {
    question: "Kann die Information digital erfolgen?",
    answer: "Die dena/KEDi nennt kurze digitale oder gedruckte Berichte als mögliche Bereitstellungsform. § 6a HeizkostenV verlangt, dass die Informationen den Nutzern mitgeteilt werden; ein bloß vorhandener Portalzugang erfüllt die Pflicht nicht automatisch. Der konkrete Bereitstellungsweg muss im Einzelfall geprüft werden.",
  },
  {
    question: "Welche Rolle spielen Messdienstleister?",
    answer: "Eigentümer können externe Dienstleister mit Messung, Abrechnung oder Bereitstellung beauftragen. § 6b HeizkostenV erlaubt einem beauftragten Dritten die erforderliche Verarbeitung der Verbrauchsdaten. Bei bestimmten Wärmelieferungen, in denen der Lieferer direkt mit Nutzern abrechnet, weist § 1 Absatz 3 die Rechte und Pflichten des Gebäudeeigentümers dem Lieferer zu.",
  },
  {
    question: "Was passiert bei fehlender uVi?",
    answer: "§ 12 HeizkostenV sieht unter den dort genannten Voraussetzungen ein Kürzungsrecht von 3 Prozent vor, wenn erforderliche fernablesbare Ausstattung nicht installiert oder die Information nach § 6a nicht beziehungsweise nicht vollständig mitgeteilt wird. Das Recht gilt nicht automatisch in jedem Fall; § 12 enthält auch eine Regelung für das Verhältnis eines Wohnungseigentümers zur Gemeinschaft.",
  },
  {
    question: "Welche Datenschutzvorgaben gelten?",
    answer: "Nach § 6b HeizkostenV dürfen Daten aus fernablesbarer Verbrauchserfassung nur durch den Gebäudeeigentümer oder einen beauftragten Dritten und nur verarbeitet werden, soweit dies für die verbrauchsabhängige Kostenverteilung, Abrechnung oder Informationspflichten erforderlich ist. Zugriffe und Datenübermittlungen müssen entsprechend geschützt werden.",
  },
  {
    question: "Ersetzt die uVi die jährliche Heizkostenabrechnung?",
    answer: "Nein. Die unterjährige Verbrauchsinformation ergänzt die Abrechnung. § 6a Absatz 4 stellt ausdrücklich klar, dass die Pflichten zur jährlichen Abrechnung nach § 556 Absatz 3 BGB unberührt bleiben.",
  },
  {
    question: "Können Verbraucher ihre Daten selbst auswerten?",
    answer: "Nutzer können mitgeteilte Werte nachvollziehen und beispielsweise mit früheren Zeiträumen vergleichen. Die gesetzliche uVi muss die vorgeschriebenen Vergleiche enthalten; zusätzliche Analysen, Prognosen oder individuelle Einsparversprechen sind damit nicht automatisch verbunden.",
  },
  {
    question: "Was unterscheidet uVi vom BEWO Universal Value Index (UVI)?",
    answer: "uVi bedeutet unterjährige Verbrauchsinformation und bezeichnet Informationen nach der Heizkostenverordnung. Der BEWO Universal Value Index (UVI) ist dagegen ein eigenes internes Bewertungsmodell für ausgewählte Haushaltskosten. Er ist nicht gesetzlich vorgeschrieben und ersetzt keine uVi.",
  },
];

export const knowledgeAreas: KnowledgeArea[] = [
  {
    id: "bewo-grundlagen",
    title: "BEWO Grundlagen",
    description: "BEWO steht für Bewusstes Wohnen. Die Haushaltsanalyse-Plattform verbindet Informationen und lokale Rechenhilfen für Wohnen, Energie, Verbrauch und Pflege.",
    questions: [
      { question: "Was ist BEWO?", answer: "BEWO Group steht für Bewusstes Wohnen und verbindet Haushaltsanalyse, Informationen und Rechner zur Orientierung." },
      { question: "Wozu dienen die Bewertungen?", answer: "Sie helfen, eingegebene Haushaltswerte anhand vereinfachter interner Regeln einzuordnen und mögliche Ansatzpunkte zu erkennen." },
      { question: "Ersetzen die Ergebnisse eine Beratung?", answer: "Nein. BEWO liefert keine Finanzberatung und ersetzt keine professionelle Energieberatung oder individuelle fachliche Prüfung." },
      { question: "Sind die Bewertungen wissenschaftlich oder amtlich?", answer: "Nein. Es sind vereinfachte interne Modelle, keine amtlichen oder wissenschaftlich validierten Kennzahlen." },
      { question: "Welche Grenzen haben die Ergebnisse?", answer: "Einkommen, regionale Gegebenheiten und individuelle Umstände werden nicht vollständig berücksichtigt. Ergebnisse hängen von den Eingaben und Modellannahmen ab." },
    ],
  },
  {
    id: "uvi",
    title: "BEWO Universal Value Index (UVI)",
    description: "Der BEWO Universal Value Index (UVI) ist eine vereinfachte Einordnung von Haushaltskosten. Er kann auffällige Kostenkennzahlen zeigen, ist aber keine offizielle Effizienz- oder Belastungsmessung. Er ist vom gesetzlichen Begriff unterjährige Verbrauchsinformation (uVi) zu unterscheiden; beide Bereiche verfolgen unterschiedliche Ziele und ergänzen sich.",
    questions: [
      { question: "Wie wird der UVI berechnet?", answer: "Fünf gleich gewichtete Kriterien erhalten anhand interner Schwellen jeweils 0, 50 oder 100 Punkte: Wohnkosten pro m², Gesamtkosten pro Person, Energie- und Wasserkostenanteil sowie monatliche Gesamtkosten. Der Mittelwert wird gerundet." },
      { question: "Was bedeutet Klasse A?", answer: "Klasse A entspricht 80 bis 100 Punkten und bezeichnet im BEWO-Modell eine vergleichsweise günstige Einordnung der gewählten Kriterien." },
      { question: "Was bedeutet Klasse E?", answer: "Klasse E entspricht 0 bis 34 Punkten. Die bewerteten Kennzahlen liegen im Modell überwiegend in ungünstigen Bereichen und sollten geprüft werden." },
      { question: "Wie verbessere ich meinen UVI?", answer: "Prüfen Sie beispielsweise Wohn-, Energie- und Wasserkosten sowie Verbrauch und Tarife. Ob sich der UVI verbessert, hängt von den tatsächlichen Änderungen und Schwellen ab." },
      { question: "Warum verändert sich mein UVI?", answer: "Ändern sich Eingaben wie Fläche, Personenzahl oder Kosten, können Kennzahlen andere Schwellen erreichen. Kostenanteile ändern sich auch, wenn sich andere Kosten ändern." },
      { question: "Ist der UVI eine offizielle Kennzahl?", answer: "Nein. Der UVI ist eine interne Orientierung von BEWO und kein amtlicher, regionaler oder wissenschaftlicher Vergleich." },
      { question: "Welche weiteren UVI-Klassen gibt es?", answer: "Klasse B beginnt bei 65, C bei 50 und D bei 35 Punkten. Die Grenzen sind interne Modellannahmen." },
    ],
  },
  {
    id: "uvi-2027",
    title: "Unterjährige Verbrauchsinformation (uVi)",
    subtitle: "uVi 2027 · Pflichten, Fristen und Verbrauchstransparenz",
    description: "Alles Wichtige zu gesetzlichen Vorgaben, monatlichen Verbrauchsinformationen, Fernablesbarkeit und Verbrauchstransparenz.",
    questions: uviQuestions,
    cta: {
      label: "Mehr über uVi erfahren",
      href: "/wissen/unterjaehrige-verbrauchsinformation",
    },
  },
  {
    id: "bewo-dashboard",
    title: "BEWO Dashboard",
    description: "Das Dashboard bündelt Ihre Eingaben und vorhandene BEWO Auswertungen zu einer persönlichen Haushaltsanalyse.",
    questions: [
      { question: "Was ist das Dashboard?", answer: "Das Dashboard führt Wohn-, Energie- und Wassereingaben sowie darauf basierende Bewertungen und Empfehlungen an einem Ort zusammen." },
      { question: "Was ist der UVI?", answer: "Der BEWO UVI ordnet ausgewählte Wohn- und Haushaltskosten auf einer Skala von 0 bis 100 ein. Höhere Werte sind im Modell günstiger." },
      { question: "Warum werden mehrere Werte kombiniert?", answer: "Mehrere Bewertungen beleuchten unterschiedliche Kosten-, Ressourcen- und Datenindikatoren. Ihre Eingaben und Modelle überschneiden sich teilweise." },
      { question: "Wie hängen die Bewertungen zusammen?", answer: "Der UVI fließt in Health, Risk und Sustainability ein; weitere Module verwenden diese und zusätzliche Faktoren. Die Übersicht ist keine rein lineare Berechnungskette." },
      { question: "Warum reicht ein einzelner Rechner nicht aus?", answer: "Ein einzelner Rechner beantwortet meist eine Teilfrage. Das Dashboard bündelt mehrere Perspektiven und vereinfacht deren gemeinsame Betrachtung, ohne eine individuelle Beratung zu ersetzen." },
    ],
  },
  {
    id: "health",
    title: "Household Health",
    description: "Der Health Score bündelt Kosten- und Datenindikatoren als vereinfachte Orientierung zur Stabilität. Er kann Prüffelder aufzeigen, misst aber weder Einkommen noch finanzielle Belastbarkeit vollständig.",
    questions: [
      { question: "Was misst der Health Score?", answer: "Er bewertet ausgewählte Kostenkennzahlen und vorhandene Datenindikatoren als vereinfachte Orientierung zur Haushaltsstabilität." },
      { question: "Welche Faktoren fließen in Health ein?", answer: "Gleich gewichtet werden monatliche Gesamtkosten, UVI, realer UVI-Trend, Kosten pro Person und pro m² sowie Smart-Meter-Datenqualität. Ohne echten Trend oder Messdaten werden diese Faktoren neutral mit 50 Punkten bewertet." },
      { question: "Ist der Health Score eine Finanzberatung?", answer: "Nein. Einkommen, Rücklagen und persönliche Umstände werden nicht vollständig erfasst; der Score ersetzt keine Finanzberatung." },
      { question: "Was bedeutet ein hoher Health Score?", answer: "Die erfassten Kennzahlen liegen nach den internen Regeln eher günstig. Eine tatsächliche finanzielle Absicherung ist damit nicht nachgewiesen." },
      { question: "Welche Health-Klassen gibt es?", answer: "A+ beginnt bei 90 Punkten, A bei 80, B bei 65, C bei 50 und D bei 35; darunter liegt E." },
    ],
  },
  {
    id: "risk",
    title: "Risk Score",
    description: "Der Risk Score bündelt acht interne Risikoindikatoren. Er macht mögliche Prüffelder sichtbar, erkennt aber keine vollständige individuelle Risikolage.",
    questions: [
      { question: "Was bewertet der Risk Score?", answer: "Er mittelt gleich gewichtet Kosten pro Person und m², Energie- und Wasserkostenanteil, UVI, Health, Datenqualität und realen Verlauf." },
      { question: "Warum bedeutet 100 geringes Risiko?", answer: "Die Skala ist so definiert, dass höhere Punktwerte günstigere Modellindikatoren und damit ein geringeres im Modell erfasstes Risiko anzeigen." },
      { question: "Welche Risiken erkennt BEWO?", answer: "BEWO zeigt auffällige bewertete Kosten- und Verbrauchsanteile sowie Daten- und Verlaufsunsicherheiten. Fehlende Messwerte sind kein Nachweis eines Kostenrisikos." },
      { question: "Was bedeuten die Risk-Klassen?", answer: "A+ beginnt bei 90 Punkten, A bei 80, B bei 65, C bei 50 und D bei 35; E liegt darunter. Höhere Werte bedeuten im Modell weniger Risiko." },
      { question: "Erkennt der Risk Score alle Risiken?", answer: "Nein. Einkommen, Schulden, regionale Preisentwicklung und persönliche Umstände werden nicht vollständig berücksichtigt; zukünftige Schäden werden nicht vorhergesagt." },
    ],
  },
  {
    id: "sustainability",
    title: "Sustainability Score",
    description: "Der Sustainability Score ist eine vereinfachte Ressourcen- und Zukunftsorientierung. Er kann Ansatzpunkte zeigen, ist aber keine CO₂-Messung oder wissenschaftliche Ökobilanz.",
    questions: [
      { question: "Ist der Sustainability Score ein CO₂-Rechner?", answer: "Nein. Es werden keine realen CO₂-Emissionen berechnet oder gemessen." },
      { question: "Wie wird Nachhaltigkeit bewertet?", answer: "Gleich gewichtet werden Energiekosten pro m², Wasserverbrauch pro Person, Wohnfläche pro Person, UVI, Health und Risk. Die ersten drei Kriterien erhalten nach internen Schwellen 0, 50 oder 100 Punkte." },
      { question: "Welche Daten nutzt BEWO für Nachhaltigkeit?", answer: "Verwendet werden die eingegebenen Kosten, Wohnfläche, Personenzahl und der jährliche Wasserverbrauch sowie die daraus abgeleiteten vorhandenen Bewertungen." },
      { question: "Was bedeutet ein hoher Sustainability Score?", answer: "Die verwendeten Indikatoren liegen im Modell eher günstig. Das belegt keine tatsächliche Klimawirkung oder nachhaltig erzeugte Energie." },
      { question: "Erhöht ein vorbereiteter Smart Meter den Score?", answer: "Nein. Die bloße konzeptionelle Vorbereitung einer Verbindung erhöht den Nachhaltigkeitswert nicht." },
    ],
  },
  {
    id: "dna",
    title: "Household DNA",
    description: "Die Household DNA fasst vorhandene Bewertungen zu einem relativen Profil zusammen. Sie erleichtert den Überblick, ist aber keine unabhängige oder wissenschaftliche Diagnose.",
    questions: [
      { question: "Was ist die Household DNA?", answer: "Die Household DNA verbindet UVI, Health, Risk und Sustainability zu einem Profil. Der DNA Score ist ihr gerundeter, gleich gewichteter Mittelwert." },
      { question: "Wie entsteht mein DNA-Profil?", answer: "Interne Regeln vergleichen die vier Scores, ihre Abstände und Schwellen; bei niedriger Risikobewertung oder niedrigem Durchschnitt wird beispielsweise ein Risikohaushalt zugeordnet." },
      { question: "Warum sehe ich Stärken und Schwächen?", answer: "Die jeweils drei höchsten und niedrigsten Bereiche werden relativ zueinander sortiert. Bei nur vier Bereichen können sich die Listen überschneiden." },
      { question: "Ist eine relative Stärke immer gut?", answer: "Nein. Auch ein niedriger Wert kann innerhalb eines insgesamt niedrigen Profils relativ am höchsten sein." },
      { question: "Sind die DNA-Bewertungen unabhängig?", answer: "Nein. Die zugrunde liegenden Scores verwenden teilweise dieselben Kosten und Annahmen und überschneiden sich." },
    ],
  },
  {
    id: "advisor",
    title: "Household Advisor",
    description: "Der Advisor bündelt bestehende Scores und schlägt regelbasiert nächste Schritte vor. Er unterstützt die Orientierung, ersetzt aber keine individuelle Fachberatung.",
    questions: [
      { question: "Wie entstehen die Advisor-Empfehlungen?", answer: "Vorhandene Kosten-, Energie-, Wasser-, Nachhaltigkeits- und Datenindikatoren werden anhand interner Schwellen priorisiert; höchstens fünf Empfehlungen werden angezeigt." },
      { question: "Sind die Vorteile garantiert?", answer: "Nein. Der angegebene Nutzen beschreibt qualitative Möglichkeiten, keine zugesagten Einsparungen oder Punktgewinne." },
      { question: "Was bedeutet Priorität beim Advisor?", answer: "Für bewertete Indikatoren bedeutet unter 50 Punkte hohe, unter 80 mittlere und sonst niedrige Priorität. Datenqualität und Smart-Meter-Vorbereitung folgen gesonderten Regeln." },
      { question: "Wie entsteht der Advisor Score?", answer: "Er ist der gerundete gleich gewichtete Mittelwert aus UVI, Health, Risk, Sustainability und DNA. Diese Werte überschneiden sich; DNA bündelt bereits vier davon." },
      { question: "Sind die Empfehlungen eine Energieberatung?", answer: "Nein. Die Hinweise sind allgemeine Prüfideen und ersetzen keine professionelle Energieberatung oder Prüfung der örtlichen Gegebenheiten." },
    ],
  },
  {
    id: "strategie",
    title: "Personal Strategy",
    description: "Die Personal Strategy interpretiert vorhandene Bewertungen und priorisierte Vorschläge ohne neuen Score. Die Roadmap bietet Orientierung, ist aber kein verbindlicher Zeitplan.",
    questions: [
      { question: "Was ist die Personal Strategy?", answer: "Sie ordnet vorhandene Bewertungen einem Strategieprofil zu und zeigt Ziele, Chancen, Risiken und drei priorisierte nächste Schritte." },
      { question: "Warum sehe ich Chancen und Risiken?", answer: "Chancen greifen Advisor-Empfehlungen auf. Risiken umfassen bestehende Modelltreiber und gegebenenfalls allgemeine Unsicherheiten; diese sind keine festgestellten Schäden." },
      { question: "Wie entsteht mein 12-Monats-Ziel?", answer: "Das Strategieprofil bestimmt eine qualitative Zielrichtung für die nächsten zwölf Monate. Ein bestimmter Erfolg oder Punktgewinn wird nicht vorhergesagt." },
      { question: "Wie wird das Strategieprofil gewählt?", answer: "Ein Risk Score unter 50 priorisiert Risikosenkung. Sonst entscheiden Schwellen der vier Basiswerte und Datenqualität oder der niedrigste Basiswert über den Schwerpunkt." },
      { question: "Wie entsteht die Roadmap?", answer: "Die ersten drei priorisierten Advisor-Empfehlungen werden kurz-, mittel- und langfristig eingeordnet. Diese Reihenfolge ist unverbindlich." },
    ],
  },
  {
    id: "timeline",
    title: "Timeline",
    description: "Die Timeline veranschaulicht einen möglichen Verlauf. Der aktuell angezeigte Verlauf ist erzeugt und darf nicht als gemessene Historie interpretiert werden.",
    questions: [
      { question: "Was zeigt die Household Timeline?", answer: "Sie zeigt zwölf aus den aktuellen Eingaben erzeugte Demo-Monate mit Kosten und UVI." },
      { question: "Sind die Timeline-Werte echte Messungen?", answer: "Nein. Die Monate sind fiktive Rechenbeispiele ohne echte historische Messwerte." },
      { question: "Verändern Demo-Trends den Health Score?", answer: "Nein. Für Health und Risk zählt nur ein verfügbarer echter Verlauf; ein erzeugter Demo-Verlauf wird nicht als solcher verwendet." },
      { question: "Werden Timeline-Daten gespeichert?", answer: "Nein. Die aktuelle Demo-Timeline wird aus den Eingaben erzeugt und nicht als Haushaltshistorie gespeichert." },
    ],
  },
  {
    id: "smart-meter-digital-twin",
    title: "Smart Meter & Digital Twin",
    description: "Smart Meter Hub und Digital Twin sind derzeit Architektur und Demo-Oberfläche. Sie können spätere Integrationen vorbereiten, verbinden aber heute keine Geräte.",
    questions: [
      { question: "Was ist ein Smart Meter?", answer: "Ein Smart Meter ist ein intelligentes Messsystem, das Verbrauchsdaten elektronisch erfassen und je nach Ausstattung und Rahmenbedingungen übermitteln kann." },
      { question: "Welche Geräte werden später unterstützt?", answer: "Vorgesehen sind Strom-, Gas- und Wasserzähler, Wärmepumpen, Photovoltaik, Batteriespeicher und Wallboxen. Dies ist eine Vorbereitung, keine Zusage einer verfügbaren Integration." },
      { question: "Welche Vorteile könnten Smart Meter später bieten?", answer: "Künftig könnten regelmäßigere Messwerte Verbrauchsverläufe besser nachvollziehbar machen. Ob und welche Vorteile entstehen, hängt von einer späteren Umsetzung ab." },
      { question: "Welche Daten könnten künftig verarbeitet werden?", answer: "Denkbar sind beispielsweise Zählerstände, Verbrauchswerte und Zeitpunkte. Konkrete Datenarten und Verarbeitung hängen von einer späteren Umsetzung ab." },
      { question: "Wird aktuell bereits etwas verbunden?", answer: "Nein. Aktuell existieren ausschließlich Vorbereitung und Architektur; es gibt keine Geräteanbindung oder automatischen Messdatenimporte." },
      { question: "Was ist der Digital Twin?", answer: "Der Digital Twin ist eine vorbereitete Struktur für eine spätere digitale Haushaltsübersicht. Geräte sind Demo-Einträge und keine erkannten Geräte." },
      { question: "Werden im Household Vault Daten gespeichert?", answer: "Nein. Der Vault zeigt eine lokale Übersicht und vorbereitete Strukturen; es gibt derzeit kein Konto und keine Speicherung der Haushaltsdaten." },
    ],
  },
  {
    id: "personal-benchmark",
    title: "Personal Benchmark",
    description: "Der BEWO Personal Benchmark ordnet vorhandene Bewertungen anhand interner Referenzklassen ein. Er vergleicht Ihren Haushalt nicht mit realen Haushalten oder Bevölkerungsdaten.",
    questions: [
      { question: "Was bedeutet Benchmark?", answer: "Ein Benchmark ist eine Vergleichs- oder Einordnungsreferenz. Der BEWO Personal Benchmark ordnet Scores anhand interner BEWO Referenzklassen ein." },
      { question: "Womit werde ich verglichen?", answer: "Mit internen BEWO Referenzwerten für UVI, Health, Risk, Sustainability und DNA. Es findet kein Vergleich mit anderen Nutzern oder Haushalten statt." },
      { question: "Sind das echte Vergleichsdaten?", answer: "Nein. BEWO nutzt keine realen Bevölkerungsdaten und simuliert keine echten Durchschnittswerte. Es werden ausschließlich interne Referenzklassen verwendet." },
      { question: "Wie entsteht die Bewertung?", answer: "UVI, Health, Risk, Sustainability und DNA werden gleich gewichtet gemittelt. Der Mittelwert wird anhand interner Schwellen einer BEWO Klasse zugeordnet." },
      { question: "Was bedeuten Stärken und Potenziale?", answer: "Angezeigt werden die drei höchsten und drei niedrigsten Werte der fünf ausgewählten BEWO Scores. Diese Ranglisten sind intern und können sich überschneiden." },
    ],
  },
  {
    id: "opportunity-engine",
    title: "Opportunity Engine",
    description: "Die BEWO Opportunity Engine priorisiert mögliche Ansatzpunkte anhand der vorhandenen Bewertungen und Empfehlungen. Sie sagt keine Einsparungen oder Verbesserungen voraus.",
    questions: [
      { question: "Was ist die Opportunity Engine?", answer: "Sie ordnet mögliche Entwicklungspotenziale in Bereichen wie Energie, Wasser, Wohnkosten, Datenqualität und Nachhaltigkeit. Der Opportunity Score ist eine interne Rangfolge, kein zusätzlicher Haushaltsscore." },
      { question: "Wie werden Chancen erkannt?", answer: "Die Einordnung nutzt vorhandene BEWO Bewertungen, deren Faktoren, Empfehlungen, Datenlage und interne Referenzklassen. Sie liefert qualitative Ansatzpunkte, keine festen Prognosen." },
      { question: "Sind Chancen garantiert?", answer: "Nein. Chancen stellen mögliche Entwicklungspotenziale dar. Sie sind keine garantierten Verbesserungen oder Einsparungen; tatsächliche Ergebnisse hängen von den individuellen Umständen ab." },
      { question: "Warum unterscheiden sich Chancen von Risiken?", answer: "Risiken weisen auf mögliche Belastungen oder Unsicherheiten hin. Chancen zeigen Bereiche, die sich näher prüfen oder weiterentwickeln lassen. Eine Chance bedeutet nicht, dass eine Verbesserung sicher eintritt." },
    ],
  },
  {
    id: "scenario-lab",
    title: "Scenario Lab",
    description: "Das BEWO Scenario Lab vergleicht vorhandene Bewertungen für veränderte Eingaben. Die Modellierungen sind keine Prognosen oder Garantien.",
    questions: [
      { question: "Was ist das Scenario Lab?", answer: "Das Scenario Lab ist eine Was-wäre-wenn-Analyse. Sie zeigt, wie sich ausgewählte BEWO-Bewertungen bei veränderten Eingaben innerhalb der vereinfachten Bewertungslogik darstellen könnten." },
      { question: "Sind die Ergebnisse Prognosen?", answer: "Nein. Die Scenario-Lab-Ergebnisse sind vereinfachte Modellierungen und keine Prognosen. Sie garantieren weder Einsparungen noch Verbesserungen." },
      { question: "Wie werden Szenarien berechnet?", answer: "Die ausgewählte Eingabe wird innerhalb der bestehenden BEWO-Logik verändert und mit der aktuellen Bewertung verglichen. Das ist eine interne Modellrechnung, keine Vorhersage." },
      { question: "Warum können Ergebnisse von der Realität abweichen?", answer: "Die Modelle bilden nur ausgewählte Eingaben und vereinfachte Schwellen ab. Individuelle Lebensumstände, tatsächliche Preise, Verbrauchsmuster und andere Faktoren können abweichen." },
    ],
  },
  {
    id: "household-workspace",
    title: "Household Workspace",
    description: "Der BEWO Household Workspace fasst vorhandene Bewertungen, Empfehlungen und Readiness-Informationen in einer Übersicht zusammen.",
    questions: [
      { question: "Was ist der Household Workspace?", answer: "Der Household Workspace ist eine zentrale Übersicht, die bestehende BEWO Ergebnisse strukturiert zusammenführt." },
      { question: "Welche Informationen werden zusammengeführt?", answer: "Er bündelt den Haushaltsstatus, vorhandene Scores, Benchmark, Opportunities, Empfehlungen, Strategy und Readiness-Informationen." },
      { question: "Werden neue Bewertungen berechnet?", answer: "Nein. Der Household Workspace fasst bestehende Bewertungen zusammen. Es werden keine zusätzlichen Scores berechnet." },
      { question: "Wie hilft mir der Workspace?", answer: "Snapshot, Highlights und vorhandene Empfehlungen helfen, den aktuellen Stand und mögliche nächste Prüfschritte an einem Ort zu überblicken." },
    ],
  },
  {
    id: "partnernetzwerk",
    title: "Partnernetzwerk",
    description: "Entdecken Sie digitale Projekte und Plattformen, die unsere Werte rund um Transparenz, Wissensvermittlung und fundierte Entscheidungen teilen.",
    questions: [
      { question: "Was ist das BEWO Partnernetzwerk?", answer: "Es stellt ausgewählte digitale Projekte vor, die gemeinsame Werte wie Transparenz, Wissensvermittlung und verständliche Analysen teilen." },
      { question: "Bedeutet die Vorstellung eine Zertifizierung oder Garantie?", answer: "Nein. Eine Vorstellung im Partnernetzwerk ist keine unabhängige Zertifizierung, Sicherheitsgarantie oder Garantie für die Leistungen eines Partners." },
    ],
  },
];
