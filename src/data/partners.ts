export type Partner = {
  id: string;
  name: string;
  heading: string;
  website: string;
  logo: string;
  logoAlt: string;
  slogan: string;
  shortDescription: string;
  description: string[];
  focusAreas: string[];
  trustFeatures: string[];
};

export const partners: Partner[] = [
  {
    id: "presalesme",
    name: "PreSalesMe.me",
    heading: "PreSalesMe.me | Krypto-Sicherheit, Transparenz & digitale Aufklärung",
    website: "https://presalesme.me",
    logo: "/logos/PreSalesMe-Logo-Slogan.png",
    logoAlt: "PreSalesMe.me – Plattform für Krypto-Sicherheit und digitale Aufklärung",
    slogan: "Plattform für Krypto-Sicherheitsforschung. Erst recherchieren. Dann vertrauen.",
    shortDescription:
      "Unabhängige Informations- und Rechercheplattform für Krypto-Sicherheit, Betrugsprävention und nachvollziehbare Risikoanalysen. Für mehr Transparenz und informierte Entscheidungen im digitalen Raum.",
    description: [
      "PreSalesMe.me ist eine unabhängige Informations- und Rechercheplattform mit Schwerpunkt auf Krypto-Sicherheit, Betrugsprävention und transparenter Risikoaufklärung.",
      "Die Plattform unterstützt Krypto-Interessierte, Einsteiger und erfahrene Nutzer dabei, digitale Risiken besser zu verstehen und eigenständig fundierte Entscheidungen zu treffen.",
      "Zu den Schwerpunkten gehören nachvollziehbare Token- und Risikoanalysen, Recherchewerkzeuge, Security Awareness sowie die verständliche Vermittlung typischer Betrugsmuster.",
      "Besondere Bedeutung haben die offen erläuterte Analysemethodik und die strukturierte Scam Pattern Library. Sie fördern Transparenz, kritisches Denken und einen bewussten Umgang mit digitalen Vermögenswerten.",
      "Die Verbindung zu BEWO Group liegt in gemeinsamen Grundwerten: Transparenz, Aufklärung und verständliche Analysen.",
      "Während BEWO verantwortungsbewusste Entscheidungen rund um Wohnen und Haushaltskosten unterstützt, konzentriert sich PreSalesMe.me auf digitale Sicherheit und Krypto-Risiken.",
    ],
    focusAreas: [
      "Krypto-Sicherheit",
      "Betrugsprävention",
      "Token- und Risikoanalysen",
      "Security Awareness",
      "Digitale Aufklärung",
    ],
    trustFeatures: [
      "Transparente Analysemethodik",
      "Strukturierte Scam Pattern Library",
    ],
  },
];
