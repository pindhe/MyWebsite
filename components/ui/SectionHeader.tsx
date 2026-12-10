interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({ tag, title, subtitle, centered = true }: SectionHeaderProps) {
  return (
    <div className={centered ? "mx-auto mb-14 max-w-2xl text-center" : "mb-14"}>
      <span className="section-tag">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F2CA46]" aria-hidden />
        {tag}
      </span>
      <h2 className="section-title">{title}</h2>
      {centered && (
        <div className="mx-auto mt-4 h-0.5 w-12 rounded-full bg-[#F2CA46]" aria-hidden />
      )}
      {subtitle && (
        <p className="theme-text-muted mt-4 text-base leading-relaxed sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
