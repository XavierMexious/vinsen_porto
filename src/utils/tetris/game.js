// Satu permainan Tetris yang dimainkan bot. Maju per "tick" (step).
// Permainan alami: tumpukan naik-turun, game over kadang terjadi, dan kalau ada
// celah T yang cocok bot melakukan T-spin.
import { COLS, boardKey, collides, createBoard, fullRows, lockPiece, removeRows, stackHeight } from "@/utils/tetris/board";
import { CELLS, createBag } from "@/utils/tetris/pieces";
import { planIncrementally, planMove } from "@/utils/tetris/bot";
import { tryRotate } from "@/utils/tetris/kicks";
import { isTSpin } from "@/utils/tetris/tspin";

const CLEAR_TICKS = 6;     // baris berkedip sebelum dihapus
const OVER_TICKS = 18;     // papan berkedip saat game over
const BANNER_TICKS = 18;   // lama tulisan T-SPIN tampil
const RESET_HEIGHT = 19;   // tumpukan setinggi ini dianggap penuh
const MAX_FAST_DROPS = 3;  // langkah turun berturut-turut dalam satu tick

export function createGame(rng = Math.random) {
  const nextFromBag = createBag(rng);
  let board = createBoard();
  let piece = null; // { type, rotation, x, y, spin, path, index }
  let phase = "play"; // play | clearing | over
  let counter = 0;
  let flashRows = [];
  let banner = null; // { lines, counter }
  let pending = null;  // rencana potongan berikutnya yang sedang dicicil: { type, key, steps }
  let prepared = null; // rencana yang sudah selesai: { type, key, plan }

  function endGame() {
    phase = "over";
    counter = OVER_TICKS;
    piece = null;
    pending = null;
    prepared = null;
  }

  function spawn() {
    const type = nextFromBag();
    const x = type === "O" ? 4 : 3;
    if (collides(board, type, 0, x, 0) || stackHeight(board) >= RESET_HEIGHT) return endGame();
    const key = boardKey(board);
    const ready = prepared && prepared.type === type && prepared.key === key;
    const plan = ready ? prepared.plan : planMove(board, type, nextFromBag.peek(4), rng);
    prepared = null;
    if (!plan) return endGame();
    piece = { type, rotation: 0, x, y: 0, spin: false, path: plan.path, index: 0 };
    prepareNext(plan.after);
  }

  // Mulai menghitung rencana untuk potongan berikutnya pada papan yang diperkirakan
  // setelah potongan sekarang terkunci. Dikerjakan sedikit demi sedikit tiap tick.
  function prepareNext(predictedBoard) {
    const [next, ...upcoming] = nextFromBag.peek(5);
    pending = { type: next, key: boardKey(predictedBoard), steps: planIncrementally(predictedBoard, next, upcoming, rng) };
  }

  function advancePending() {
    if (!pending) return;
    const r = pending.steps.next();
    if (r.done) {
      prepared = { type: pending.type, key: pending.key, plan: r.value };
      pending = null;
    }
  }

  function lock() {
    const spun = isTSpin(board, piece.type, piece.x, piece.y, piece.spin);
    board = lockPiece(board, piece.type, piece.rotation, piece.x, piece.y);
    piece = null;
    flashRows = fullRows(board);
    if (flashRows.length) {
      phase = "clearing";
      counter = CLEAR_TICKS;
      if (spun) banner = { lines: Math.min(flashRows.length, 3), counter: BANNER_TICKS };
    }
  }

  function apply(move) {
    const { type, rotation, x, y } = piece;
    if (move === "L" && !collides(board, type, rotation, x - 1, y)) return Object.assign(piece, { x: x - 1, spin: false });
    if (move === "R" && !collides(board, type, rotation, x + 1, y)) return Object.assign(piece, { x: x + 1, spin: false });
    if (move === "D" && !collides(board, type, rotation, x, y + 1)) return Object.assign(piece, { y: y + 1, spin: false });
    if (move === "CW" || move === "CCW") {
      const r = tryRotate(board, type, rotation, x, y, move === "CW" ? 1 : -1);
      if (r) Object.assign(piece, r, { spin: true });
    }
  }

  function playTick() {
    if (!piece) {
      if (pending) return; // tunggu rencana berikutnya selesai dicicil (jeda masuk potongan)
      return spawn();
    }
    let drops = 0;
    while (piece.index < piece.path.length) {
      const move = piece.path[piece.index++];
      apply(move);
      if (move !== "D" || ++drops >= MAX_FAST_DROPS) break;
    }
    if (piece.index >= piece.path.length) lock();
  }

  function step() {
    if (banner && --banner.counter <= 0) banner = null;
    advancePending();
    if (phase === "play") return playTick();
    if (--counter > 0) return;
    if (phase === "clearing") {
      board = removeRows(board, flashRows);
      flashRows = [];
      phase = "play";
    } else {
      board = createBoard(); // game over: mulai lagi dari papan kosong
      prepared = null;
      prepareNext(board);
      phase = "play";
    }
  }

  prepareNext(board); // rencana potongan pertama juga dicicil, bukan dihitung sekaligus

  return {
    step,
    snapshot: () => ({
      board,
      phase,
      counter,
      flashRows,
      banner,
      piece: piece && { type: piece.type, cells: CELLS[piece.type][piece.rotation], x: piece.x, y: piece.y },
    }),
    cols: COLS,
  };
}
