import type { Metadata } from "next";
import LegalPage from "../../components/legal/LegalPage";
import { legalContact } from "../../config/legal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kontakt | BEWO Group",
  description: "Kontaktinformationen von BEWO Group.",
};

export default function KontaktPage() {
  return (
    <LegalPage title="Kontakt">
      <p className="text-lg leading-8 text-slate-700">
        Sie haben Fragen, Hinweise oder Verbesserungsvorschläge?
        <br />
        Kontaktieren Sie uns gerne.
      </p>
      <section>
        <h2 className="text-xl font-bold text-slate-950">
          Kontaktinformationen
        </h2>
        <dl className="mt-4 space-y-4 text-slate-700">
          <div>
            <dt className="font-semibold">E-Mail</dt>
            <dd className="mt-1">
              <a
                className="text-blue-800 underline underline-offset-4"
                href={`mailto:${legalContact.email}`}
              >
                {legalContact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Telefon</dt>
            <dd className="mt-1">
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
        <h2 className="text-xl font-bold text-slate-950">
          Nachricht vorbereiten
        </h2>
        <form className="mt-4 space-y-5">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              E-Mail
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="contact-subject"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Betreff
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20"
            />
          </div>
          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Nachricht
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20"
            />
          </div>
          <label className="flex items-start gap-3 text-sm leading-6 text-slate-700">
            <input
              type="checkbox"
              name="privacy"
              className="mt-1 size-4 shrink-0 accent-blue-800"
            />
            <span>
              Ich habe die{" "}
              <Link
                href="/datenschutz"
                className="font-semibold text-blue-800 underline underline-offset-4"
              >
                Datenschutzerklärung
              </Link>{" "}
              gelesen und akzeptiere die Verarbeitung meiner Angaben zur
              Kontaktaufnahme.
            </span>
          </label>
          <button
            type="button"
            disabled
            className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white opacity-70"
          >
            Nachricht senden
          </button>
          <p className="text-sm text-slate-500">
            Das Formular ist noch nicht aktiv. Sie können uns per E-Mail
            kontaktieren.
          </p>
        </form>
      </section>
    </LegalPage>
  );
}
