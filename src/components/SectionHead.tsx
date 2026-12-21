export function SectionHead({ title }: { title: string }) {
  return (
    <header className="container-fluid">
      <h2 className="type-section type-editorial text-ink">{title}</h2>
    </header>
  );
}
