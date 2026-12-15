import type { Metadata } from "next";
import Heizungsvergleich from "../../components/calculators/Heizungsvergleich";

export const metadata: Metadata = {
  title: "Heizungsvergleich | BEWO Group",
  description:
    "Kostenloser Heizungsvergleich mit vereinfachten Beispielwerten zur Orientierung über jährliche Heizkosten.",
};

export default function HeizungsvergleichPage() {
  return <Heizungsvergleich />;
}
