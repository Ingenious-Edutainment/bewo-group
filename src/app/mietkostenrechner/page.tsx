import type { Metadata } from "next";
import Mietkostenrechner from "../../components/calculators/Mietkostenrechner";

export const metadata: Metadata = {
  title: "Mietkostenrechner | BEWO Group",
  description:
    "Kostenloser Mietkostenrechner zur Berechnung der monatlichen Gesamtmiete aus Kaltmiete und Nebenkosten.",
};

export default function MietkostenrechnerPage() {
  return <Mietkostenrechner />;
}
