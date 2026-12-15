import type { Metadata } from "next";
import Wohnflaechenrechner from "../../components/calculators/Wohnflaechenrechner";

export const metadata: Metadata = {
  title: "Wohnflächenrechner | BEWO Group",
  description:
    "Kostenloser Wohnflächenrechner zur einfachen Berechnung der Wohnfläche in Quadratmetern.",
};

export default function WohnflaechenrechnerPage() {
  return <Wohnflaechenrechner />;
}
