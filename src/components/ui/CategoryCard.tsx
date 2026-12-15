import Link from "next/link";

type CategoryCardProps = {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
};

export default function CategoryCard({
  id,
  icon,
  title,
  description,
  href,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      id={id}
      className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
    >
      <span
        aria-hidden="true"
        className="inline-flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl"
      >
        {icon}
      </span>
      <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-950">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-800">
        Entdecken
        <span
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
