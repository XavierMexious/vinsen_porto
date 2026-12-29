// Bot: menilai setiap penempatan yang bisa dicapai lalu memilih yang terbaik.
// Heuristik klasik (tinggi, lubang, ketidakrataan, baris) + bonus besar untuk T-spin.
import { COLS, ROWS, fullRows, lockPiece, removeRows } from "@/utils/tetris/board";
import { findPlacements } from "@/utils/tetris/reachability";
import { isTSpin } from "@/utils/tetris/tspin";
import { bestTSlotReadiness } from "@/utils/tetris/tslots";

const WEIGHTS = { height: -0.51, lines: 0.76, holes: -0.36, bumpiness: -0.18 };
const TSPIN_BONUS = { 1: 1, 2: 14, 3: 16 };
const SLOT_BASE = 3;       // hadiah karena ada celah T siap pakai
const SLOT_FILL = 12;       // tambahan kalau baris di sekitar celah sudah hampir penuh
const SLOT_MAX_HEIGHT = 12; // di atas tinggi ini celah T diabaikan
const SLOT_FADE = 4;
const DANGER_HEIGHT = 11;    // di atas tinggi ini bot masuk mode bertahan
const DANGER_BOOST = 0.9;    // tambahan bobot tinggi/lubang di mode bertahan
const SLOT_IDLE = 0.6;      // bobot celah T kalau T belum akan datang

function columnHeights(board) {
  return Array.from({ length: COLS }, (_, x) => {
    const y = board.findIndex((row) => row[x] !== null);
    return y === -1 ? 0 : ROWS - y;
  });
}

function countHoles(board) {
  let holes = 0;
  for (let x = 0; x < COLS; x++) {
    let seen = false;
    for (let y = 0; y < ROWS; y++) {
      if (board[y][x] !== null) seen = true;
      else if (seen) holes++;
    }
  }
  return holes;
}

// Mengejar celah T hanya saat tumpukan masih aman; kalau sudah tinggi, bot fokus bertahan.
function slotValue(board, heights, tSoon) {
  const ready = bestTSlotReadiness(board);
  if (ready < 0) return 0;
  const tallest = Math.max(...heights);
  const safety = Math.min(1, Math.max(0, (SLOT_MAX_HEIGHT - tallest) / SLOT_FADE));
  return safety * (tSoon ? 1 : SLOT_IDLE) * (SLOT_BASE + SLOT_FILL * ready * ready);
}

function evaluate(board, tSoon) {
  const heights = columnHeights(board);
  const total = heights.reduce((a, b) => a + b, 0);
  const bumpiness = heights.slice(1).reduce((sum, h, i) => sum + Math.abs(h - heights[i]), 0);
  const danger = Math.max(0, Math.max(...heights) - DANGER_HEIGHT) / 5; // 0..~1.6
  return (
    WEIGHTS.height * total * (1 + DANGER_BOOST * danger) +
    WEIGHTS.holes * countHoles(board) * (1 + DANGER_BOOST * danger) +
    WEIGHTS.bumpiness * bumpiness +
    slotValue(board, heights, tSoon)
  );
}

const BEAM = 6;       // jumlah kandidat terbaik yang diteruskan ke langkah berikutnya
const MAX_DEPTH = 3;  // potongan sekarang + 2 potongan berikutnya

// Semua penempatan satu potongan beserta "keuntungan" langsung (baris + bonus T-spin).
function expand(board, type) {
  return findPlacements(board, type).map((p) => {
    const spun = isTSpin(board, type, p.x, p.y, p.spin);
    let after = lockPiece(board, type, p.rotation, p.x, p.y);
    const rows = fullRows(after);
    if (rows.length) after = removeRows(after, rows);
    const tspinLines = spun ? rows.length : 0;
    const gain = WEIGHTS.lines * rows.length + (tspinLines ? TSPIN_BONUS[tspinLines] : 0);
    return { ...p, tspinLines, after, gain };
  });
}

// Pencarian beam: nilai urutan beberapa potongan sekaligus, supaya bot melihat
// "taruh ini sekarang, lalu T berikutnya jadi T-spin".
function search(board, types, tSoon) {
  const [type, ...rest] = types;
  const options = expand(board, type).map((o) => ({ ...o, quick: o.gain + evaluate(o.after, tSoon) }));
  options.sort((a, b) => b.quick - a.quick);
  if (rest.length === 0) return options.map((o) => ({ ...o, score: o.quick }));
  return options
    .map((o, i) => {
      if (i >= BEAM) return { ...o, score: o.quick - 5 }; // di luar beam: tidak diteruskan
      const next = search(o.after, rest, tSoon)[0];
      return { ...o, score: o.gain + (next ? next.score : evaluate(o.after, tSoon) - 50) };
    })
    .sort((a, b) => b.score - a.score);
}

// Versi bertahap dari search tingkat pertama: berhenti (yield) setelah tiap kandidat,
// supaya kerja berat bisa dicicil per tick dan animasi tidak tersendat.
function* searchSteps(board, types, tSoon) {
  const [type, ...rest] = types;
  const options = expand(board, type).map((o) => ({ ...o, quick: o.gain + evaluate(o.after, tSoon) }));
  options.sort((a, b) => b.quick - a.quick);
  yield;
  if (rest.length === 0) return options.map((o) => ({ ...o, score: o.quick }));
  const scored = [];
  for (let i = 0; i < options.length; i++) {
    const o = options[i];
    if (i >= BEAM) {
      scored.push({ ...o, score: o.quick - 5 });
      continue;
    }
    const next = search(o.after, rest, tSoon)[0];
    scored.push({ ...o, score: o.gain + (next ? next.score : evaluate(o.after, tSoon) - 50) });
    yield;
  }
  return scored.sort((a, b) => b.score - a.score);
}

function choose(board, ranked, rng, mistakeRate) {
  if (ranked.length === 0) return null;
  const best = ranked[0];
  const risky = Math.max(...columnHeights(board)) > DANGER_HEIGHT; // saat tinggi, tidak sengaja salah
  if (best.tspinLines || ranked.length === 1 || risky || rng() >= mistakeRate) return best;
  return ranked[Math.min(ranked.length - 1, 1 + Math.floor(rng() * 2))];
}

// Generator: panggil .next() berulang (satu langkah kecil tiap panggilan) sampai done,
// nilai akhirnya adalah rencana. upcoming = potongan berikutnya (hasil intip).
export function* planIncrementally(board, type, upcoming = [], rng = Math.random, mistakeRate = 0.14) {
  const tSoon = type === "T" || upcoming.includes("T");
  const sequence = [type, ...upcoming].slice(0, MAX_DEPTH);
  const ranked = yield* searchSteps(board, sequence, tSoon);
  return choose(board, ranked, rng, mistakeRate);
}

// Versi sekali jalan (dipakai saat rencana belum sempat disiapkan).
export function planMove(board, type, upcoming = [], rng = Math.random, mistakeRate = 0.14) {
  const steps = planIncrementally(board, type, upcoming, rng, mistakeRate);
  let r = steps.next();
  while (!r.done) r = steps.next();
  return r.value;
}
