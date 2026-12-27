interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  surface?: "light" | "dark";
  align?: "center" | "start";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  surface = "light",
  align = "center",
}: SectionHeadingProps) {
  const isDark = surface === "dark";
  const alignmentClass =
    align === "center" ? "text-center mx-auto" : "text-start";

  return (
    <div className={`max-w-2xl ${alignmentClass}`}>
      {eyebrow ? (
        <span
          className={`mb-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
            isDark
              ? "bg-cyan-electric/15 text-cyan-electric"
              : "bg-cyan-deep/10 text-cyan-deep"
          }`}
        >
          {eyebrow}
        </span>
      ) : null}

      <h2
        className={`text-2xl font-bold leading-snug tracking-tight sm:text-3xl ${
          isDark ? "text-white" : "text-brand"
        }`}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${
            isDark ? "text-muted-dark" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}