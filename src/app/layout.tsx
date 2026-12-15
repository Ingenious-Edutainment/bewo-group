import type { Metadata } from "next";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bewo-group.de"),
  title: "BEWO Group | Bewusstes Wohnen mit Bedacht",
  description:
    "Kostenlose Informationen, Rechner und Hilfestellungen für Wohnen, Energie, Verbrauch und Pflege.",
  openGraph: {
    title: "BEWO Group",
    description: "Bewusstes Wohnen mit Bedacht",
    url: "https://www.bewo-group.de",
    siteName: "BEWO Group",
    images: ["/logos/bewo-group-slogan.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logos/bewo-group-slogan.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
