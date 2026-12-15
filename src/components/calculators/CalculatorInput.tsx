type CalculatorInputProps = {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  options?: { value: string; label: string }[];
};

export default function CalculatorInput({
  id,
  label,
  unit,
  value,
  onChange,
  options,
}: CalculatorInputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-slate-800"
      >
        {label}
      </label>
      <div className="flex rounded-xl border border-slate-300 bg-white shadow-sm transition focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-700/20">
        {options ? (
          <select
            id={id}
            name={id}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="min-h-12 w-full min-w-0 rounded-xl bg-transparent px-4 py-3 text-base text-slate-950 outline-none"
          >
            <option value="">Bitte auswählen</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <>
            <input
              id={id}
              name={id}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              className="min-h-12 w-full min-w-0 rounded-l-xl bg-transparent px-4 py-3 text-base text-slate-950 outline-none"
            />
            <span className="inline-flex min-w-14 items-center justify-center rounded-r-xl border-l border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-600">
              {unit}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
