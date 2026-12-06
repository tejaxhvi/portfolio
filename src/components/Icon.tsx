import { getIcon } from "./icons";

type IconProps = {
  name: string;
  className?: string;
  /** override color (defaults to currentColor) */
  color?: string;
  title?: string;
};

export default function Icon({
  name,
  className = "h-4 w-4",
  color,
  title,
}: IconProps) {
  const icon = getIcon(name);
  if (!icon) return null;

  const filled = icon.variant === "fill";

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? (color ?? "currentColor") : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : 1.6}
      strokeLinecap={filled ? undefined : "round"}
      strokeLinejoin={filled ? undefined : "round"}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path d={icon.path} />
    </svg>
  );
}
