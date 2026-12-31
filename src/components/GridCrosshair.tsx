export type CrosshairCorner = "tl" | "tr" | "bl" | "br";

const CORNER_POSITIONS: Record<CrosshairCorner, string> = {
  tl: "-top-[6px] -left-[6px]",
  tr: "-top-[6px] -right-[6px]",
  bl: "-bottom-[6px] -left-[6px]",
  br: "-bottom-[6px] -right-[6px]",
};

export function GridCrosshair({ corner }: { corner: CrosshairCorner }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-[11px] w-[11px] items-center justify-center ${CORNER_POSITIONS[corner]}`}
    >
      <span className="absolute h-[1px] w-[11px] bg-[#0f1620]" />
      <span className="absolute h-[11px] w-[1px] bg-[#0f1620]" />
    </span>
  );
}

export function GridCrosshairFrame({
  corners = ["tl", "tr"],
}: {
  corners?: CrosshairCorner[];
}) {
  return (
    <>
      {corners.map((corner) => (
        <GridCrosshair key={corner} corner={corner} />
      ))}
    </>
  );
}
