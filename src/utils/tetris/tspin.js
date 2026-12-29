// Deteksi T-spin dengan aturan 3 sudut: gerakan terakhir harus rotasi,
// dan minimal 3 dari 4 sudut kotak 3x3 di sekitar pusat T terisi (dinding/lantai dihitung terisi).
import { COLS, ROWS } from "@/utils/tetris/board";

export function isTSpin(board, type, x, y, lastMoveWasRotation) {
  if (type !== "T" || !lastMoveWasRotation) return false;
  const corners = [[0, 0], [2, 0], [0, 2], [2, 2]];
  const filled = corners.filter(([cx, cy]) => {
    const bx = x + cx;
    const by = y + cy;
    if (bx < 0 || bx >= COLS || by >= ROWS) return true;
    return by >= 0 && board[by][bx] !== null;
  });
  return filled.length >= 3;
}
