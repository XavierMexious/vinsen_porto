// Bentuk dan rotasi tetromino. Murni data + fungsi, tanpa DOM.
export const PIECE_TYPES = ["I", "O", "T", "S", "Z", "J", "L"];

const BASE = {
  I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
  O: [[1, 1], [1, 1]],
  T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
  S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
  Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
  J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
  L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]],
};

function rotateCW(matrix) {
  const n = matrix.length;
  return matrix.map((_, y) => matrix.map((__, x) => matrix[n - 1 - x][y]));
}

function toCells(matrix) {
  const cells = [];
  matrix.forEach((row, y) => row.forEach((v, x) => v && cells.push([x, y])));
  return cells;
}

// CELLS[tipe][rotasi] = daftar [x, y] kotak yang terisi (4 rotasi).
export const CELLS = Object.fromEntries(
  PIECE_TYPES.map((type) => {
    const rotations = [BASE[type]];
    for (let i = 1; i < 4; i++) rotations.push(rotateCW(rotations[i - 1]));
    return [type, rotations.map(toCells)];
  })
);

// Pengacak "7-bag" seperti Tetris modern: tiap 7 potongan memuat semua bentuk.
// next() mengambil potongan berikutnya; peek(n) mengintip n potongan ke depan (seperti kotak "Next").
export function createBag(rng = Math.random) {
  const queue = [];
  function refill() {
    const bag = [...PIECE_TYPES];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    queue.push(...bag);
  }
  function next() {
    if (queue.length === 0) refill();
    return queue.shift();
  }
  next.peek = (n) => {
    while (queue.length < n) refill();
    return queue.slice(0, n);
  };
  return next;
}
