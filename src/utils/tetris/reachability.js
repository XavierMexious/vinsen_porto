// Mencari SEMUA posisi kunci yang benar-benar bisa dicapai (geser, jatuh, rotasi + kick),
// beserta urutan gerakannya. Ini yang membuat T-spin mungkin: masuk lalu rotasi ke celah.
// Keadaan disandikan jadi bilangan bulat dan disimpan di typed array supaya cepat
// (fungsi ini dipanggil puluhan kali per potongan oleh pencarian beam).
import { collides } from "@/utils/tetris/board";
import { tryRotate } from "@/utils/tetris/kicks";

const X_MIN = -3;
const X_SPAN = 18;  // x dari -3 sampai 14
const Y_MIN = -1;
const Y_SPAN = 24;  // y dari -1 sampai 22
const SIZE = X_SPAN * Y_SPAN * 8;

const MOVE_NAMES = ["", "L", "R", "D", "CW", "CCW"];

const encode = (x, y, rotation, spin) => (((y - Y_MIN) * X_SPAN + (x - X_MIN)) * 4 + rotation) * 2 + (spin ? 1 : 0);

function decode(code) {
  const spin = code & 1;
  const rotation = (code >> 1) & 3;
  const cell = code >> 3;
  return { x: (cell % X_SPAN) + X_MIN, y: Math.floor(cell / X_SPAN) + Y_MIN, rotation, spin: spin === 1 };
}

export function findPlacements(board, type) {
  const startX = type === "O" ? 4 : 3;
  if (collides(board, type, 0, startX, 0)) return [];

  const parent = new Int32Array(SIZE).fill(-2);
  const how = new Uint8Array(SIZE);
  const queue = new Int32Array(SIZE);
  const startCode = encode(startX, 0, 0, false);
  parent[startCode] = -1;
  queue[0] = startCode;
  let tail = 1;
  const locks = [];

  function visit(from, x, y, rotation, spin, move) {
    const code = encode(x, y, rotation, spin);
    if (parent[code] !== -2) return;
    parent[code] = from;
    how[code] = move;
    queue[tail++] = code;
  }

  for (let head = 0; head < tail; head++) {
    const code = queue[head];
    const { x, y, rotation } = decode(code);
    if (collides(board, type, rotation, x, y + 1)) locks.push(code);
    else visit(code, x, y + 1, rotation, false, 3);
    if (!collides(board, type, rotation, x - 1, y)) visit(code, x - 1, y, rotation, false, 1);
    if (!collides(board, type, rotation, x + 1, y)) visit(code, x + 1, y, rotation, false, 2);
    const cw = tryRotate(board, type, rotation, x, y, 1);
    if (cw) visit(code, cw.x, cw.y, cw.rotation, true, 4);
    const ccw = tryRotate(board, type, rotation, x, y, -1);
    if (ccw) visit(code, ccw.x, ccw.y, ccw.rotation, true, 5);
  }

  return locks.map((code) => {
    const path = [];
    for (let c = code; parent[c] !== -1; c = parent[c]) path.push(MOVE_NAMES[how[c]]);
    return { ...decode(code), path: path.reverse() };
  });
}
