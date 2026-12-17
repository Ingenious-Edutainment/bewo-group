import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="mb-5 inline-flex rounded-xl bg-white px-3 py-2">
            <Image
              src="/logos/bewo-group-slogan.png"
              alt="BEWO Group – Bewusstes Wohnen mit Bedacht"
              width={1023}
              height={299}
              className="h-auto w-56"
            />
          </div>
          <p className="text-xl font-extrabold tracking-tight text-white">
            BEWO Group
          </p>
          <p className="mt-2 text-sm font-medium text-slate-400">
            Bewusstes Wohnen mit Bedacht
          </p>
          <p className="mt-5 text-sm leading-6">
            Beratung • Energie • Wohnen • Optimierung
          </p>
          <p className="mt-1 text-sm leading-6">
            Wohnen. Energie. Verbrauch. Pflege.
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            Verstehen statt nur bezahlen.
          </p>
        </div>
        <div className="space-y-4 md:text-right">
          <nav
            aria-label="Rechtliche Informationen"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:justify-end"
          >
            <Link className="transition hover:text-white" href="/partnernetzwerk">
              Partner
            </Link>
            <Link className="transition hover:text-white" href="/kontakt">
              Kontakt
            </Link>
            <Link className="transition hover:text-white" href="/impressum">
              Impressum
            </Link>
            <Link className="transition hover:text-white" href="/datenschutz">
              Datenschutz
            </Link>
            <Link
              className="transition hover:text-white"
              href="/nutzungsbedingungen"
            >
              Nutzungsbedingungen
            </Link>
            <Link
              className="transition hover:text-white"
              href="/haftungsausschluss"
            >
              Haftungsausschluss
            </Link>
          </nav>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} BEWO Group. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
