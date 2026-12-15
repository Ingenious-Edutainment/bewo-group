export type AdSlotFormat = "banner" | "rectangle";

export type AdSlotName =
  | "homepage-after-hero"
  | "homepage-after-categories"
  | "category-landing-in-content"
  | "calculator-after-input-section"
  | "knowledge-top-banner"
  | "knowledge-after-area-5"
  | "knowledge-bottom"
  | "dashboard-after-opportunity"
  | "dashboard-after-scenario"
  | "dashboard-after-workspace";

type AdSlotDefinition = {
  id: AdSlotName;
  name: string;
  page: string | readonly string[];
  position: string;
  format: AdSlotFormat;
  slotId: string | null;
  enabled: boolean;
};

const auditedRoutes = [
  "/",
  "/datenschutz",
  "/energie",
  "/energiekostenrechner",
  "/gaskostenrechner",
  "/haftungsausschluss",
  "/haushalts-dashboard",
  "/haushaltskosten-berechnen",
  "/haushaltskostenrechner",
  "/heimkostenrechner",
  "/heizkosten-2026",
  "/heizkosten-haus",
  "/heizkosten-pro-qm",
  "/heizkosten-senken",
  "/heizkosten-wohnung",
  "/heizkostenrechner",
  "/heizungsvergleich",
  "/impressum",
  "/kautionsrechner",
  "/knowledge-center",
  "/kontakt",
  "/mietkostenrechner",
  "/nebenkostenrechner",
  "/nutzungsbedingungen",
  "/pflege",
  "/pflegegeld-rechner",
  "/pflegegrad-1",
  "/pflegegrad-2",
  "/pflegegrad-3",
  "/pflegegrad-4",
  "/pflegegrad-5",
  "/pflegegrad-beantragen",
  "/pflegegrad-rechner",
  "/pflegegrad-widerspruch",
  "/pflegekostenrechner",
  "/ratgeber",
  "/stromkosten-pro-jahr",
  "/stromkostenrechner",
  "/stromverbrauch-haushalt",
  "/uvi",
  "/verbrauch",
  "/verbrauch-senken",
  "/verbrauchsrechner",
  "/wasserkosten-pro-qm",
  "/wasserkostenrechner",
  "/wasserverbrauch-2-personen",
  "/wasserverbrauch-familie",
  "/wasserverbrauch-pro-person",
  "/wohnen",
  "/wohnflaechenrechner",
] as const;

const categoryLandingRoutes = [
  "/energie",
  "/wohnen",
  "/pflege",
  "/verbrauch",
  "/uvi",
] as const;

const calculatorRoutes = [
  "/wohnflaechenrechner",
  "/wasserkostenrechner",
  "/heizungsvergleich",
  "/verbrauchsrechner",
  "/heizkostenrechner",
  "/stromkostenrechner",
  "/pflegegeld-rechner",
  "/heimkostenrechner",
  "/pflegekostenrechner",
  "/haushaltskostenrechner",
  "/nebenkostenrechner",
  "/pflegegrad-rechner",
  "/gaskostenrechner",
  "/mietkostenrechner",
  "/energiekostenrechner",
  "/kautionsrechner",
] as const;

const routesWithPreparedPlacements = [
  "/",
  ...categoryLandingRoutes,
  ...calculatorRoutes,
  "/knowledge-center",
  "/haushalts-dashboard",
] as const;

const legacyPlaceholderInstancesBeforeSprint = 23;
const newPreparedPlacements = 6;

const slots: readonly AdSlotDefinition[] = [
  {
    id: "homepage-after-hero",
    name: "Startseite nach Hero",
    page: "/",
    position: "Nach dem Hero, vor den Kategorien",
    format: "banner",
    slotId: null,
    enabled: false,
  },
  {
    id: "homepage-after-categories",
    name: "Startseite nach Kategorien",
    page: "/",
    position: "Nach der Kategorienübersicht",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
  {
    id: "category-landing-in-content",
    name: "Kategorie-Landingpage In-Content",
    page: categoryLandingRoutes,
    position: "Nach der Einleitung, vor der Themenübersicht",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
  {
    id: "calculator-after-input-section",
    name: "Rechner nach Eingabe-/Ergebnisbereich",
    page: calculatorRoutes,
    position: "Nach dem vollständigen ersten Rechnerabschnitt, nicht zwischen Eingabefeldern",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
  {
    id: "knowledge-top-banner",
    name: "Knowledge Center Top Banner",
    page: "/knowledge-center",
    position: "Nach der Einleitung, vor der Bereichsnavigation",
    format: "banner",
    slotId: null,
    enabled: false,
  },
  {
    id: "knowledge-after-area-5",
    name: "Knowledge Center In-Content",
    page: "/knowledge-center",
    position: "Nach Wissensbereich 5",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
  {
    id: "knowledge-bottom",
    name: "Knowledge Center Seitenende",
    page: "/knowledge-center",
    position: "Nach dem letzten Wissensbereich",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
  {
    id: "dashboard-after-opportunity",
    name: "Dashboard nach Opportunity Engine",
    page: "/haushalts-dashboard",
    position: "Direkt nach der Opportunity Engine",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
  {
    id: "dashboard-after-scenario",
    name: "Dashboard nach Scenario Lab",
    page: "/haushalts-dashboard",
    position: "Direkt nach dem Scenario Lab",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
  {
    id: "dashboard-after-workspace",
    name: "Dashboard nach Household Workspace",
    page: "/haushalts-dashboard",
    position: "Direkt nach dem Household Workspace",
    format: "rectangle",
    slotId: null,
    enabled: false,
  },
];

export const adsInventory = {
  publisherId: "ca-pub-4643534156415263",
  autoAdsStatus:
    "Nicht im Repository konfiguriert; Kontostatus kann hier nicht geprüft werden.",
  consentStatus: "Keine Consent-Integration im Repository gefunden.",
  auditedRouteCount: auditedRoutes.length,
  pagesWithActiveAds: [] as string[],
  pagesWithoutActiveAds: auditedRoutes,
  pagesWithPreparedPlacements: routesWithPreparedPlacements,
  pagesWithoutPreparedPlacements: auditedRoutes.filter(
    (route) => !routesWithPreparedPlacements.includes(route as (typeof routesWithPreparedPlacements)[number]),
  ),
  legacyPlaceholderInstancesBeforeSprint,
  newPreparedPlacements,
  preparedPlacementInstanceCount:
    legacyPlaceholderInstancesBeforeSprint + newPreparedPlacements,
  responsiveLayout:
    "Platzhalter reservieren mobile 100 px / Desktop-Banner 90 px, Display-Flächen 250 px.",
  lazyLoadingStatus:
    "Keine Anzeigen aktiv; Lazy Loading wird erst mit echten Slots und Consent eingebunden.",
  slots,
} as const;

export function getActiveAdSlotCount(): number {
  return adsInventory.slots.filter(
    (slot) => slot.enabled && slot.slotId !== null,
  ).length;
}

if (process.env.NODE_ENV === "development") {
  console.info(
    `[BEWO AdSense] Aktive Slots: ${getActiveAdSlotCount()}`,
  );
}
