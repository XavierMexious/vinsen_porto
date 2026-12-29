"use client";

import { useEffect, useRef } from "react";
import { COLS, ROWS } from "@/utils/tetris/board";
import { createGame } from "@/utils/tetris/game";
import { drawGame, readPalette } from "@/utils/tetris/renderer";

const STEP_MS = 75;      // satu tick permainan
const WARMUP_STEPS = 160; // dipakai untuk gambar statis saat reduced-motion

// Permainan Tetris yang dimainkan bot, sebagai latar hero.
// Dekorasi saja: disembunyikan dari pembaca layar, berhenti saat tidak terlihat.
export default function TetrisBackdrop({ labels }) {
  const holderRef = useRef(null);
  const canvasRef = useRef(null);
  const labelsRef = useRef(labels);
  labelsRef.current = labels;

  useEffect(() => {
    const holder = holderRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const palette = readPalette(document.documentElement);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const game = createGame();

    let cell = 0;
    let rafId = 0;
    let last = 0;
    let acc = 0;
    let visible = true;

    function resize() {
      const height = holder.clientHeight;
      cell = Math.max(10, Math.floor(height / ROWS));
      const dpr = window.devicePixelRatio || 1;
      canvas.style.width = `${cell * COLS}px`;
      canvas.style.height = `${cell * ROWS}px`;
      canvas.width = cell * COLS * dpr;
      canvas.height = cell * ROWS * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGame(ctx, game.snapshot(), cell, palette, labelsRef.current);
    }

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      acc += Math.min(now - last, 250);
      last = now;
      let stepped = false;
      while (acc >= STEP_MS) {
        game.step();
        acc -= STEP_MS;
        stepped = true;
      }
      if (stepped) drawGame(ctx, game.snapshot(), cell, palette, labelsRef.current);
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(holder);

    let io;
    if (reduceMotion) {
      for (let i = 0; i < WARMUP_STEPS; i++) game.step();
      while (game.snapshot().phase !== "play") game.step();
      drawGame(ctx, game.snapshot(), cell, palette, labelsRef.current);
    } else {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(holder);
      rafId = requestAnimationFrame((t) => {
        last = t;
        frame(t);
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (io) io.disconnect();
    };
  }, []);

  return (
    <div ref={holderRef} aria-hidden="true" className="flex h-full justify-end">
      <canvas ref={canvasRef} className="block self-start" />
    </div>
  );
}
