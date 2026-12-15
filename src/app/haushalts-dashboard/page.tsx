import type { Metadata } from "next";
import HouseholdDashboard from "../../components/dashboard/HouseholdDashboard";

export const metadata: Metadata = {
  title: "BEWO Haushalts-Dashboard",
  description:
    "Zentrale Analyse Ihrer Wohn-, Energie- und Wasserkosten mit intelligenten Auswertungen.",
};

export default function HaushaltsDashboardPage() {
  return <HouseholdDashboard />;
}
