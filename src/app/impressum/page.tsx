import type { Metadata } from "next";
import LegalPage from "../../components/legal/LegalPage";
import { legalContact } from "../../config/legal";

export const metadata: Metadata = {
  title: "Impressum | BEWO Group",
  description: "Impressum von BEWO Group.",
};

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2 className="text-xl font-bold text-slate-950">Betreiber</h2>
        <address className="mt-3 not-italic leading-7 text-slate-700">
          {legalContact.name}
          <br />
          {legalContact.address.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </address>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Kontakt</h2>
        <dl className="mt-3 space-y-2 text-slate-700">
          <div>
            <dt className="inline font-semibold">E-Mail: </dt>
            <dd className="inline">
              <a
                className="text-blue-800 underline underline-offset-4"
                href={`mailto:${legalContact.email}`}
              >
                {legalContact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold">Telefon: </dt>
            <dd className="inline">
              <a
                className="text-blue-800 underline underline-offset-4"
                href={`tel:${legalContact.phone.replaceAll(" ", "")}`}
              >
                {legalContact.phone}
              </a>
            </dd>
          </div>
        </dl>
      </section>
      <section>
        <h2 className="text-xl font-bold text-slate-950">Betreiberstatus</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Die Webseite wird aktuell als {legalContact.operatorStatus} betrieben.
        </p>
      </section>
    </LegalPage>
  );
}
