export default function PlaceholderImage({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-light/30 via-cream-deep to-brand/20 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5),transparent_60%)]" />
      <span className="relative z-10 px-4 text-center text-sm font-medium text-ink/40">
        {label}
      </span>
    </div>
  );
}
