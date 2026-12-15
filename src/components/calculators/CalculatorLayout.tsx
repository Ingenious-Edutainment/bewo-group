import { Children, type ReactNode } from "react";
import AdPlaceholder from "../advertising/AdPlaceholder";

type CalculatorLayoutProps = {
  title: string;
  description: string;
  category?: string;
  children: ReactNode;
};

export default function CalculatorLayout({
  title,
  description,
  category = "Wohnen",
  children,
}: CalculatorLayoutProps) {
  const calculatorSections = Children.toArray(children);

  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">
            BEWO Group · {category}
          </p>
          <h1 className="mt-4 break-words text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
            {description}
          </p>
        </div>
      </section>
      <section className="px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-6">
            {calculatorSections[0]}
            <AdPlaceholder slotName="calculator-after-input-section" />
          </div>
          {calculatorSections[1] && <div>{calculatorSections[1]}</div>}
          {calculatorSections.slice(2).map((section, index) => (
            <div key={index} className="lg:col-span-2">
              {section}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
