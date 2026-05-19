export function SectionHeader({
  title,
  subtitle,
  eyebrow,
  center = true,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-6 lg:mb-8 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.25em] text-brand font-semibold mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-muted-foreground max-w-2xl ${center ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </div>
  );
}