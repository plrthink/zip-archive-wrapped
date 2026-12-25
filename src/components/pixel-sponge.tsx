const PALETTE: Record<string, string> = {
  Y: "#f6d43a",
  H: "#d7a814",
  W: "#fffdf6",
  B: "#2f6bff",
  K: "#1a1a1f",
  R: "#e51300",
  N: "#8a4e24",
  S: "#4a2a14",
  L: "#cfc6b4",
};

// Original pixel sprite of SpongeBob, drawn for this page.
const SPRITE = [
  "YYYYYYYYYYYYYYYYYY",
  "YYHYYYYYYYYHYYYYYY",
  "YYYYYYYYHYYYYYYYYY",
  "YYWWWWYYYYYYWWWWYY",
  "YYWBBBBYYYYBBBBYYY",
  "YYWBBKBYYYYBKBBYYY",
  "YYWWWWYYYYYYWWWWYY",
  "YYYYHYYYYYYYYYHYYY",
  "YYYYYYYYKKYYYYYYYY",
  "YYYKYYYYYYYYYYKYYY",
  "YYYYKKKKKKKKKKYYYY",
  "YYYYYKYYYYYYKYYYYY",
  "YYHYYYYYYYYYYYYHYY",
  "YYYYYYYYYYYYYYYYYY",
  "LLLLLLLLLLLLLLLLLL",
  "LWWWWWWWRRWWWWWWWL",
  "LWWWWWWRRRRWWWWWWL",
  "LLRRRRRRRRRRRRRRLL",
  ".NNNNNNNNNNNNNNNN.",
  ".NNNNNNNNNNNNNNNN.",
  "..NNNN......NNNN..",
  "..YYYY......YYYY..",
  ".SSSSS......SSSSS.",
  "SSSSSS......SSSSSS",
];

export function PixelSponge({
  className,
  title = "SpongeBob",
}: {
  className?: string;
  title?: string;
}) {
  const width = SPRITE[0].length;
  const height = SPRITE.length;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label={title}
      shapeRendering="crispEdges"
    >
      <title>{title}</title>
      {SPRITE.flatMap((row, y) =>
        [...row].map((cell, x) => {
          const fill = PALETTE[cell];
          if (!fill) return null;
          return (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />
          );
        }),
      )}
    </svg>
  );
}

export function PixelSteps({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="flex items-end">
        <div className="h-16 w-16 bg-[#ff8204] sm:h-24 sm:w-24" />
        <div className="flex flex-col">
          <div className="h-8 w-8 bg-[#ffaf01] sm:h-12 sm:w-12" />
          <div className="h-8 w-8 bg-[#ff5229] sm:h-12 sm:w-12" />
        </div>
      </div>
    </div>
  );
}
