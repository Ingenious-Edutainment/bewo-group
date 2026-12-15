import type { Metadata } from "next";
import Stromkostenrechner from "../../components/calculators/Stromkostenrechner";

export const metadata: Metadata = {
  title: "Stromkostenrechner | BEWO Group",
  description:
    "Kostenloser Stromkostenrechner zur Berechnung der jährlichen Stromkosten.",
};

export default function StromkostenrechnerPage() {
  return <Stromkostenrechner />;
}
