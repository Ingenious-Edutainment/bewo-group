import type { Metadata } from "next";
import Verbrauchsrechner from "../../components/calculators/Verbrauchsrechner";

export const metadata: Metadata = {
  title: "Verbrauchsrechner | BEWO Group",
  description:
    "Kostenloser Verbrauchsrechner zur Berechnung des durchschnittlichen Verbrauchs pro Person.",
};

export default function VerbrauchsrechnerPage() {
  return <Verbrauchsrechner />;
}
