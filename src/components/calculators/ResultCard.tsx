type ResultCardProps = {
  title: string;
  value: string | null;
  unit: string;
  description?: string;
};

export default function ResultCard({
  title,
  value,
  unit,
  description,
}: ResultCardProps) {
  return (
    <section
      aria-live="polite"
      className="rounded-2xl bg-blue-800 p-6 text-white shadow-lg sm:p-8"
    >
      <p className="text-sm font-semibold text-blue-200">{title}</p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          {value ?? "—"}
        </span>
        <span className="text-lg font-semibold text-blue-100">{unit}</span>
      </p>
      {description && (
        <p className="mt-3 text-sm leading-6 text-blue-100">{description}</p>
      )}
    </section>
  );
}
