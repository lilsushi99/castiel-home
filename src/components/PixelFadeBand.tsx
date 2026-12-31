import { useMemo } from "react";

const BLUES = [
  "#3d57e3",
  "#526bf4",
  "#6e86f7",
  "#8da6fb",
  "#b4c6fc",
  "#d5defc",
  "#e6ecff",
];

function seededNoise(row: number, col: number): number {
  const n = Math.sin(row * 127.1 + col * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Top band of square pixel blocks in soft brand blues, dense at the top edge
 * and dissolving irregularly downwards into #f7f8fa (matching pixels-ref.jpeg).
 */
export function PixelFadeBand() {
  const cols = 38;
  const rows = 9;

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
      // Density drops rapidly downward so top rows feel solid and bottom scatters cleanly
      const progress = r / (rows - 1);
      const keepProb = Math.pow(1 - progress, 1.55) * 0.96 + (r === 0 ? 0.04 : 0);

      for (let c = 0; c < cols; c++) {
        const rand = seededNoise(r, c);
        if (rand > keepProb) continue;

        const colorRand = seededNoise(r + 17, c + 31);
        // Stronger brand blues near top, lighter ice blues as they dissolve down
        const paletteBias = Math.min(
          BLUES.length - 1,
          Math.floor(progress * 4.5 + colorRand * 2.8)
        );
        const pulse = rand < 0.09 && r >= 1 && r <= 6;

        list.push({
          key: `${r}-${c}`,
          row: r,
          col: c,
          color: BLUES[paletteBias],
          opacity: r === 0 ? 0.95 : Math.max(0.28, 1 - progress * 0.65 - colorRand * 0.14),
          pulse,
          delay: `${(seededNoise(r + 5, c + 9) * 4.2).toFixed(2)}s`,
        });
      }
    }
    return list;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[196px] overflow-hidden sm:h-[238px]"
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
      {/* Soft fade edge into #f7f8fa page background */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f7f8fa] via-[#f7f8fa]/55 to-transparent" />
    </div>
  );
}
