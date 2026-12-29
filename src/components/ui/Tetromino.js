import { cx } from "@/utils/cx";

// Koordinat [kolom, baris] tiap kotak pada 7 bentuk tetromino.
const SHAPES = {
  I: [[0, 0], [1, 0], [2, 0], [3, 0]],
  O: [[0, 0], [1, 0], [0, 1], [1, 1]],
  T: [[0, 0], [1, 0], [2, 0], [1, 1]],
  S: [[1, 0], [2, 0], [0, 1], [1, 1]],
  Z: [[0, 0], [1, 0], [1, 1], [2, 1]],
  J: [[0, 0], [0, 1], [1, 1], [2, 1]],
  L: [[2, 0], [0, 1], [1, 1], [2, 1]],
};

export const SHAPE_NAMES = Object.keys(SHAPES);

const BLOCK_COLOR = {
  I: "var(--block-i)",
  O: "var(--block-o)",
  T: "var(--block-t)",
  S: "var(--block-s)",
  Z: "var(--block-z)",
  J: "var(--block-j)",
  L: "var(--block-l)",
};

export function blockStyle(shape) {
  const color = BLOCK_COLOR[shape];
  return {
    backgroundColor: color,
    boxShadow: [
      `inset 3px 3px 0 0 color-mix(in oklch, ${color}, var(--color-ink) 45%)`,
      `inset -3px -3px 0 0 color-mix(in oklch, ${color}, var(--color-paper) 45%)`,
    ].join(", "),
  };
}

// Satu potongan tetromino (dekorasi saja, disembunyikan dari pembaca layar).
export default function Tetromino({ shape = "T", size = 20, className }) {
  const cells = SHAPES[shape];
  const cols = Math.max(...cells.map(([x]) => x)) + 1;
  const rows = Math.max(...cells.map(([, y]) => y)) + 1;

  return (
    <div
      aria-hidden="true"
      className={cx("relative shrink-0", className)}
      style={{ width: cols * size, height: rows * size }}
    >
      {cells.map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className="absolute block"
          style={{ left: x * size, top: y * size, width: size, height: size, ...blockStyle(shape) }}
        />
      ))}
    </div>
  );
}
