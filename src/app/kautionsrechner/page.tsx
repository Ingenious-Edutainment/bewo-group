import type { Metadata } from "next";
import Kautionsrechner from "../../components/calculators/Kautionsrechner";

export const metadata: Metadata = {
  title: "Kautionsrechner | BEWO Group",
  description:
    "Kostenloser Kautionsrechner zur Orientierung über die Mietkaution anhand der monatlichen Kaltmiete.",
};

export default function KautionsrechnerPage() {
  return <Kautionsrechner />;
}
