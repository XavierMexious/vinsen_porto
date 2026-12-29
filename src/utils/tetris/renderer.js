// Menggambar satu frame permainan ke canvas. Warna diambil dari token CSS.
import { COLS, ROWS } from "@/utils/tetris/board";
import { PIECE_TYPES } from "@/utils/tetris/pieces";

export function readPalette(element) {
  const css = getComputedStyle(element);
  const get = (name) => css.getPropertyValue(name).trim();
  const blocks = Object.fromEntries(PIECE_TYPES.map((t) => [t, get(`--block-${t.toLowerCase()}`)]));
  return {
    blocks,
    ink: get("--color-ink"),
    paper: get("--color-paper"),
    rule: get("--color-rule"),
    accent: get("--color-accent"),
    font: get("--font-display"),
  };
}

function drawBlock(ctx, color, x, y, size, palette) {
  const bevel = Math.max(2, Math.round(size * 0.14));
  ctx.fillStyle = color;
  ctx.fillRect(x, y, size, size);
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = palette.ink;
  ctx.fillRect(x, y, size, bevel);
  ctx.fillRect(x, y, bevel, size);
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = palette.paper;
  ctx.fillRect(x, y + size - bevel, size, bevel);
  ctx.fillRect(x + size - bevel, y, bevel, size);
  ctx.globalAlpha = 1;
}

const BANNER_KEYS = { 1: "single", 2: "double", 3: "triple" };

// Tulisan T-SPIN di atas papan; ukuran font menyesuaikan lebar papan.
function drawBanner(ctx, banner, labels, cell, palette) {
  const text = labels && labels[BANNER_KEYS[banner.lines]];
  if (!text) return;
  const width = COLS * cell;
  let size = Math.floor(cell * 0.7);
  ctx.font = `${size}px ${palette.font}`;
  const measured = ctx.measureText(text).width;
  if (measured > width * 0.92) {
    size = Math.floor((size * width * 0.92) / measured);
    ctx.font = `${size}px ${palette.font}`;
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.globalAlpha = Math.min(1, banner.counter / 5);
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(4, Math.round(cell * 0.28));
  ctx.strokeStyle = palette.paper;
  ctx.strokeText(text, width / 2, cell * 6);
  ctx.fillStyle = palette.accent;
  ctx.fillText(text, width / 2, cell * 6);
  ctx.globalAlpha = 1;
}

export function drawGame(ctx, snap, cell, palette, labels) {
  const width = COLS * cell;
  const height = ROWS * cell;
  ctx.clearRect(0, 0, width, height);

  // garis kisi tipis
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = palette.rule;
  for (let x = 1; x < COLS; x++) ctx.fillRect(x * cell, 0, 1, height);
  for (let y = 1; y < ROWS; y++) ctx.fillRect(0, y * cell, width, 1);
  ctx.globalAlpha = 1;

  const overBlink = snap.phase === "over" && snap.counter % 4 < 2;
  snap.board.forEach((row, y) => {
    const flashing = snap.flashRows.includes(y);
    row.forEach((type, x) => {
      if (!type) return;
      if (flashing && snap.counter % 2 === 0) {
        ctx.fillStyle = palette.ink;
        ctx.fillRect(x * cell, y * cell, cell, cell);
      } else if (!overBlink) {
        drawBlock(ctx, palette.blocks[type], x * cell, y * cell, cell, palette);
      }
    });
  });

  if (snap.piece) {
    snap.piece.cells.forEach(([cx, cy]) => {
      const y = snap.piece.y + cy;
      if (y >= 0) drawBlock(ctx, palette.blocks[snap.piece.type], (snap.piece.x + cx) * cell, y * cell, cell, palette);
    });
  }

  if (snap.banner) drawBanner(ctx, snap.banner, labels, cell, palette);
}
