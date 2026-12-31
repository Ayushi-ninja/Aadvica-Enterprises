interface PlaceholderBadgeProps {
  label?: string;
  className?: string;
}

export function PlaceholderBadge({
  label = "PLACEHOLDER",
  className = "",
}: PlaceholderBadgeProps) {
  return <span className={`placeholder-tag ${className}`}>[{label}]</span>;
}
