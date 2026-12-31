import { useMemo } from "react";

// Soft periwinkle / ice-blue mosaic palette matching image_efa818.png
const SOFT_BLUES = [
  "#c6d2fb",
  "#d2dcfe",
  "#dce5fe",
  "#e5ebff",
  "#edf1ff",
  "#f3f5ff",
];

function seededNoise(row: number, col: number): number {
  const n = Math.sin(row * 127.1 + col * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Soft stepped mosaic band in muted periwinkle tints dissolving gently
 * downward into #f7f8fa above the Find a cleaner heading.
 */
export function PixelFadeBand() {
  const cols = 32;
  const rows = 5;

  const blocks = useMemo(() => {
    const list: Array<{
      key: string;
      row: number;
      col: number;
      color: string;
      opacity: number;
      pulse: boolean;
      delay: string;
    }> = [];

    for (let r = 0; r < rows; r++) {
      const progress = r / (rows - 1);
      // Stepped checkerboard-like sparse fade, lighter on each row downward
      const keepProb = Math.max(0.14, (1 - progress * 0.82) * 0.82);

      for (let c = 0; c < cols; c++) {
        const rand = seededNoise(r, c);
        if (rand > keepProb) continue;

        const colorRand = seededNoise(r + 17, c + 31);
        const paletteBias = Math.min(
          SOFT_BLUES.length - 1,
          Math.floor(progress * 3.2 + colorRand * 2.8)
        );
        // Subtle calm shimmer on a small subset of tiles
        const pulse = rand < 0.08 && r >= 1 && r <= 3;

        list.push({
          key: `${r}-${c}`,
          row: r,
          col: c,
          color: SOFT_BLUES[paletteBias],
          opacity: Math.max(0.28, 0.92 - progress * 0.56 - colorRand * 0.14),
          pulse,
          delay: `${(seededNoise(r + 5, c + 9) * 4.5).toFixed(2)}s`,
        });
      }
    }
    return list;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[156px] overflow-hidden sm:h-[196px]"
    >
      <div
        className="grid h-full w-full"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {blocks.map((block) => (
          <div
            key={block.key}
            className={block.pulse ? "pixel-pulse" : undefined}
            style={{
              gridColumnStart: block.col + 1,
              gridRowStart: block.row + 1,
              backgroundColor: block.color,
              opacity: block.opacity,
              animationDelay: block.pulse ? block.delay : undefined,
            }}
          />
        ))}
      </div>
      {/* Soft fade edge seamlessly meeting #f7f8fa */}
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f7f8fa] via-[#f7f8fa]/60 to-transparent" />
    </div>
  );
}
