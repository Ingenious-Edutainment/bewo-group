type InfoCardProps = {
  title: string;
  children: string;
};

export default function InfoCard({ title, children }: InfoCardProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
        Gut zu wissen
      </p>
      <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-950">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">{children}</p>
    </aside>
  );
}
