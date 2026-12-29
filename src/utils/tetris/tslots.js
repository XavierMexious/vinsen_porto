// Mencari "celah T" yang siap untuk T-spin Double pada papan, dan seberapa siap celah itu.
// Bentuk (T menghadap bawah): 3 sel datar kosong, ujung di bawah kosong, dua sudut bawah terisi,
// tepat satu overhang di atas salah satu sayap, dan jalan masuk lurus ke kolom tengah.
import { COLS, ROWS } from "@/utils/tetris/board";

const filled = (board, x, y) => y >= 0 && board[y][x] !== null;

// Mengembalikan kesiapan terbaik 0..1 (1 = dua baris tinggal menunggu T), atau -1 kalau tak ada celah.
export function bestTSlotReadiness(board) {
  let best = -1;
  for (let y = 1; y < ROWS - 1; y++) {
    for (let x = 0; x <= COLS - 3; x++) {
      if (filled(board, x, y) || filled(board, x + 1, y) || filled(board, x + 2, y) || filled(board, x + 1, y + 1)) continue;
      if (!filled(board, x, y + 1) || !filled(board, x + 2, y + 1)) continue;
      const leftOver = filled(board, x, y - 1);
      const rightOver = filled(board, x + 2, y - 1);
      if (leftOver === rightOver) continue; // butuh tepat satu overhang
      let open = true;
      for (let yy = 0; yy < y; yy++) if (filled(board, x + 1, yy)) open = false;
      if (!open) continue;
      let count = 0;
      for (let cx = 0; cx < COLS; cx++) {
        if (cx !== x + 1 && filled(board, cx, y + 1)) count++;
        if ((cx < x || cx > x + 2) && filled(board, cx, y)) count++;
      }
      best = Math.max(best, count / 16);
    }
  }
  return best;
}
