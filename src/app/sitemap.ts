import type { MetadataRoute } from "next";

const siteUrl = "https://www.bewo-group.de";
const publicRoutes = [
  "/",
  "/wohnen",
  "/energie",
  "/verbrauch",
  "/pflege",
  "/uvi",
  "/haushalts-dashboard",
  "/knowledge-center",
  "/wissen/unterjaehrige-verbrauchsinformation",
  "/partnernetzwerk",
  "/kontakt",
  "/impressum",
  "/datenschutz",
  "/nutzungsbedingungen",
  "/haftungsausschluss",
  "/wohnflaechenrechner",
  "/heizkostenrechner",
  "/stromkostenrechner",
  "/wasserkostenrechner",
  "/verbrauchsrechner",
  "/pflegegrad-rechner",
  "/pflegegeld-rechner",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: route === "/partnernetzwerk"
      ? "https://bewo-group.com/partnernetzwerk"
      : route === "/wissen/unterjaehrige-verbrauchsinformation"
        ? "https://bewo-group.com/wissen/unterjaehrige-verbrauchsinformation"
        : new URL(route, siteUrl).toString(),
  }));
}
