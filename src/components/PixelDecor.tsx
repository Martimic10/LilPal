type DecorKind = "heart" | "paw" | "star" | "zzz";

const PATHS: Record<DecorKind, string> = {
  heart:
    "M2 4h2v2H2V4zm6 0h2v2H8V4zM1 6h10v2H1V6zm1 2h8v2H2V8zm1 2h6v2H3v-2zm1 2h4v2H4v-2zm1 2h2v1H5v-1z",
  paw: "M3 2h2v2H3V2zm4 0h2v2H7V2zM1 5h2v2H1V5zm8 0h2v2H9V5zM3 7h6v4H3V7zm1 4h4v1H4v-1z",
  star: "M5 1h2v3H5V1zM1 5h10v2H1V5zm2 2h6v2H3V7zm1 2h4v2H4V9zM2 3h2v2H2V3zm6 0h2v2H8V3z",
  zzz: "M1 2h6v2H1V2zm4 2h2v2H5V4zM3 6h2v2H3V6zM1 8h6v2H1V8z",
};

export function PixelDecor({
  kind,
  className = "",
  color = "#FF6600",
}: {
  kind: DecorKind;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 12 14"
      className={`pixelated ${className}`}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path d={PATHS[kind]} fill={color} />
    </svg>
  );
}
