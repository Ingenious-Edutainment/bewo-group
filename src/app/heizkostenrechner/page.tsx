import type { Metadata } from "next";
import Heizkostenrechner from "../../components/calculators/Heizkostenrechner";

export const metadata: Metadata = {
  title: "Heizkostenrechner | BEWO Group",
  description:
    "Kostenlose Berechnung der geschätzten Heizkosten anhand von Wohnfläche, Verbrauch und Energiepreis.",
};

export default function HeizkostenrechnerPage() {
  return <Heizkostenrechner />;
}
