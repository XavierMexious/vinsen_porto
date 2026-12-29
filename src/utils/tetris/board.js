// Papan 10 x 20. Sel kosong = null, terisi = huruf bentuk ("I", "T", ...).
import { CELLS } from "@/utils/tetris/pieces";

export const COLS = 10;
export const ROWS = 20;

export function createBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

export function collides(board, type, rotation, px, py) {
  const cells = CELLS[type][rotation];
  for (let i = 0; i < 4; i++) {
    const x = px + cells[i][0];
    const y = py + cells[i][1];
    if (x < 0 || x >= COLS || y >= ROWS) return true;
    if (y >= 0 && board[y][x] !== null) return true;
  }
  return false;
}

export function lockPiece(board, type, rotation, px, py) {
  const next = board.map((row) => [...row]);
  CELLS[type][rotation].forEach(([cx, cy]) => {
    const y = py + cy;
    if (y >= 0) next[y][px + cx] = type;
  });
  return next;
}

export function fullRows(board) {
  return board.flatMap((row, y) => (row.every((cell) => cell !== null) ? [y] : []));
}

export function removeRows(board, rows) {
  const keep = board.filter((_, y) => !rows.includes(y));
  const blank = Array.from({ length: rows.length }, () => Array(COLS).fill(null));
  return [...blank, ...keep];
}

export function stackHeight(board) {
  const top = board.findIndex((row) => row.some((cell) => cell !== null));
  return top === -1 ? 0 : ROWS - top;
}

// Kunci teks papan, untuk membandingkan apakah dua papan sama persis.
export function boardKey(board) {
  return board.map((row) => row.map((c) => c || ".").join("")).join("|");
}
