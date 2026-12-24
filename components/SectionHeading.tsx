export function SectionHeading({ title, intro, as: Tag = "h2" }: { title: string; intro?: string; as?: "h1" | "h2" }) {
  return (
    <div className="mb-6 max-w-2xl">
      <Tag className={`font-extrabold tracking-tight text-content ${Tag === "h1" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>{title}</Tag>
      <div aria-hidden="true" className="dimension mt-2" />
      {intro && <p className="mt-3 text-content-muted">{intro}</p>}
    </div>
  );
}
