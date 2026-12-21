import Link from "next/link";

/** The one clear next step at the end of a page. */
export function CtaBand({ title, label, to, external = false }: { title: string; label: string; to: string; external?: boolean }) {
  const className = "btn bg-orange-dark text-white hover:bg-white hover:text-navy";
  return (
    <section className="wrap mt-12">
      <div className="on-dark flex flex-col items-start gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        {external ? (
          <a href={to} target="_blank" rel="noopener" className={className}>{label}</a>
        ) : (
          <Link href={to} className={className}>{label}</Link>
        )}
      </div>
    </section>
  );
}
