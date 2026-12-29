# Design — Vinsensius Adrian Wijaya portfolio

Locked design system for this site. Every page reads this file. Amend it first, never override locally.

## Genre
playful (retro-game), custom tuned theme. Pixel art + Tetris, kept simple: only headings are pixel, everything else is plain and readable.

## Macrostructure family
- Home: title screen (hero) -> stacked sections. Each section is a flat panel with a 2px border and a hard offset shadow.
- Detail pages (developer, network): single column, 3xl measure, same panels.

## Theme (see src/styles/tokens.css)
- paper / paper-2 / paper-3: oklch(17% 21% 26%, chroma .025-.035, hue 270)
- ink / ink-2 / muted / rule: tinted toward hue 270
- accent: oklch(82% 0.13 205) cyan (I-piece). One accent, <= 5% of a viewport.
- tetromino hues (--block-*): decoration inside the Tetromino component only.

## Typography
- Display: Press Start 2P 400, roman, headings only (h1, h2, wordmark). Short strings, small sizes.
- Body: Geist 400/500/600.
- To drop the pixel look: set --font-display to var(--font-body) in tokens.css.

## Spacing
4pt named scale in tokens.css.

## Shape
Radius 0 everywhere. Borders 2px. Hard offset shadows (no blur, no glow). Profile photo is NOT pixelated.

## Motion
- Easing --ease-out, 140ms, transform and opacity only.
- Hero backdrop: a real Tetris game played by a bot on a canvas (10x20, 85ms tick). aria-hidden, paused when offscreen or tab hidden, static final frame under prefers-reduced-motion. The bot plays naturally (stack climbs, clears, sometimes tops out and restarts). It uses SRS rotation with wall kicks and a 3-piece beam search over the next pieces, so it builds and protects T-slots and T-spins whenever one is available (banner shows). Planning for the next piece is spread over the ticks of the current one, so the main thread never stalls. Nothing is scripted. Logic lives in src/utils/tetris/ (pieces, board, kicks, reachability, tspin, tslots, bot, game, renderer).
- Hover on cards: translate -2px with shadow swap. One signal only.
- Focus ring: instant, 3px accent-focus outline.

## CTA voice
- Primary: filled accent, 2px border, hard shadow, press = translate(2px,2px).
- Secondary: outline, same shape.

## Banned here
No section numbers or "LEVEL 01" labels. No gradients. No glassmorphism. No italic headings. No fake game chrome (no score counters, no fake window bars).

## What pages MUST share
Wordmark, accent, fonts, border + shadow language, button shape.
