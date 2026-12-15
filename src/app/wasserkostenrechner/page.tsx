import type { Metadata } from "next";
import Wasserkostenrechner from "../../components/calculators/Wasserkostenrechner";

export const metadata: Metadata = {
  title: "Wasserkostenrechner | BEWO Group",
  description:
    "Kostenloser Rechner zur Berechnung der jährlichen Wasserkosten auf Basis von Verbrauch und Preis pro Kubikmeter.",
};

export default function WasserkostenrechnerPage() {
  return <Wasserkostenrechner />;
}
