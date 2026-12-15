"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navigation = [
  { label: "Dashboard", href: "/haushalts-dashboard" },
  { label: "Wohnen", href: "/wohnen" },
  { label: "Energie", href: "/energie" },
  { label: "Verbrauch", href: "/verbrauch" },
  { label: "Pflege", href: "/pflege" },
  { label: "Knowledge Center", href: "/knowledge-center" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="BEWO Group Startseite"
        >
          <Image
            src="/logos/bewo-group-logo-horizontal.png"
            alt="BEWO Group"
            width={1536}
            height={1024}
            priority
            className="h-auto w-32 sm:w-40 md:w-48"
          />
        </Link>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/haushalts-dashboard" onClick={() => setMenuOpen(false)} className="rounded-lg bg-blue-800 px-3 py-2 text-sm font-bold text-white hover:bg-blue-900">
            Dashboard
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition hover:bg-slate-50 lg:hidden"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Schließen" : "Menü"}</span>
            <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
              <span className="h-0.5 w-full rounded bg-current" />
              <span className="h-0.5 w-full rounded bg-current" />
              <span className="h-0.5 w-full rounded bg-current" />
            </span>
          </button>
        </div>

        <nav
          id="main-navigation"
          aria-label="Hauptnavigation"
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-slate-200 bg-white p-4 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={href === "/haushalts-dashboard"
                ? "rounded-lg bg-blue-800 px-3 py-2 text-sm font-bold text-white transition hover:bg-blue-900"
                : "rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-800 lg:px-0 lg:py-1 lg:hover:bg-transparent"}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
