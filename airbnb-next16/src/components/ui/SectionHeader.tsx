type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="space-y-2">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">{eyebrow}</p> : null}
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">{title}</h1>
      {description ? <p className="max-w-2xl text-base text-zinc-600 sm:text-lg">{description}</p> : null}
    </header>
  );
}
