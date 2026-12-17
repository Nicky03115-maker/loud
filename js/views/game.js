// Riff Rush: a 45-second tap arcade game drawn in code.
// Free to play. A full run pays coins, with a small daily cap. All stats save on this phone.

import { SONGS } from '../data.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { GAME_PAID_RUNS_PER_DAY, GAME_RUN_COINS, GAME_SECONDS, RIFF_LEVELS, getExtras, recordGameRun, riffLevel } from '../extras.js';
import { playGameEnd, playGameHit, playGameMiss, playGameStart } from '../sound.js';

function cssVar(name, fallback) {
  if (typeof document === 'undefined' || !document.documentElement) return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function toRgba(color, alpha) {
  const value = String(color || '').trim();
  if (/^#[0-9a-f]{3}$/i.test(value)) {
    const r = parseInt(value[1] + value[1], 16);
    const g = parseInt(value[2] + value[2], 16);
    const b = parseInt(value[3] + value[3], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (/^#[0-9a-f]{6}$/i.test(value)) {
    const r = parseInt(value.slice(1, 3), 16);
    const g = parseInt(value.slice(3, 5), 16);
    const b = parseInt(value.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  const match = value.match(/^rgba?\(([^)]+)\)$/i);
  if (match) {
    const parts = match[1].split(',').map((part) => part.trim());
    return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${alpha})`;
  }
  return value || `rgba(255, 122, 47, ${alpha})`;
}

function themeCanvasColors() {
  const orange = cssVar('--orange', '#ff7a2f');
  const orangeHot = cssVar('--orange-hot', '#ffd447');
  const yellow = cssVar('--yellow', '#ffd447');
  const red = cssVar('--red', '#ff4a5f');
  const pink = cssVar('--pink', '#ff4a7d');
  const ink = cssVar('--ink', '#fff3e8');
  const accentInk = cssVar('--accent-ink', '#140a08');
  const bg = cssVar('--bg', '#100b11');
  const bgDeep = cssVar('--bg-deep', '#070609');
  const card2 = cssVar('--card-2', '#1c1114');
  return {
    orange, orangeHot, yellow, red, pink, ink, accentInk, bg, bgDeep, card2,
    lanes: [
      { name: 'E', c1: orange, c2: orangeHot, glow: toRgba(orange, 0.9) },
      { name: 'A', c1: yellow, c2: ink, glow: toRgba(yellow, 0.85) },
      { name: 'D', c1: pink, c2: orange, glow: toRgba(pink, 0.85) },
      { name: 'G', c1: red, c2: yellow, glow: toRgba(red, 0.85) }
    ]
  };
}

let COLORS = themeCanvasColors();
let LANES = COLORS.lanes;
const KEY_LANES = { '1': 0, '2': 1, '3': 2, '4': 3 };
const TOTAL_MS = GAME_SECONDS * 1000;

function fmt(value) {
  const number = Math.max(0, Math.round(Number(value) || 0));
  return String(number).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function reduceMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function renderGame(view) {
  COLORS = themeCanvasColors();
  LANES = COLORS.lanes;
  const libraryReady = Array.isArray(SONGS) && SONGS.length > 0;
  if (!libraryReady) {
    view.innerHTML = `
      ${detailTopbar('#/me', 'Me', `<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span><span>Locked</span></span>`)}
      <header class="page-head game-head">
        <p class="eyebrow">Arcade</p>
        <h1 class="page-title">Riff Rush</h1>
      </header>
      <section class="sheet rr-locked" aria-labelledby="rr-locked-title">
        <span class="rr-locked-icon" aria-hidden="true">${icon('lock')}</span>
        <h2 id="rr-locked-title">Riff Rush is locked for now.</h2>
        <p>It opens when the song library is ready. Head back to the lessons until then.</p>
        <a class="btn btn-secondary btn-block" href="#/me">Back to Me</a>
      </section>`;
    return () => {};
  }

  const extras = getExtras();
  view.innerHTML = `
    ${detailTopbar('#/me', 'Me', `<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span><span data-rr-coins>${extras.coins} coins</span></span>`)}
    <header class="page-head game-head">
      <p class="eyebrow">Arcade · ${GAME_SECONDS} seconds</p>
      <h1 class="page-title">Riff Rush</h1>
      <p class="page-lede">Pick a level. Tap a lane when its note hits the orange line. Fast hands, loud score. Free to play: a full run pays +${GAME_RUN_COINS} coins, up to ${GAME_PAID_RUNS_PER_DAY} paid runs a day.</p>
    </header>

    <section class="rr-card" aria-labelledby="rr-stage-title">
      <h2 class="sr-only" id="rr-stage-title">Riff Rush game</h2>
      <div class="rr-levels" data-rr-levels>
        <div class="rr-levels-top">
          <span class="eyebrow">Pick a level</span>
          <span class="rr-levels-count" data-rr-passed-count>0 of ${RIFF_LEVELS.length} passed</span>
        </div>
        <div class="rr-level-grid" role="group" aria-label="Riff Rush levels">
          ${RIFF_LEVELS.map((level, index) => `
            <button type="button" class="rr-level${index === 0 ? ' is-active' : ''}" data-rr-level="${esc(level.id)}" aria-pressed="${index === 0 ? 'true' : 'false'}">
              <span class="rr-level-top"><span class="rr-level-num">Level ${index + 1}</span><span class="rr-level-state" data-rr-level-state="${esc(level.id)}">Not passed yet</span></span>
              <strong>${esc(level.name)}</strong>
              <small>${esc(level.short)} · ${level.target} points to pass</small>
            </button>`).join('')}
        </div>
        <p class="rr-level-note" data-rr-level-note>${esc(RIFF_LEVELS[0].note)} Finish the ${GAME_SECONDS}-second run with ${RIFF_LEVELS[0].target}+ points to pass.</p>
      </div>
      <div class="rr-hud">
        <div class="rr-hud-stat"><span>Score</span><strong data-rr-score>0</strong></div>
        <div class="rr-hud-stat"><span>Combo</span><strong data-rr-combo>×0</strong></div>
        <div class="rr-hud-stat"><span>Time</span><strong data-rr-time>0:${String(GAME_SECONDS).padStart(2, '0')}</strong></div>
        <div class="rr-hud-stat"><span>Best</span><strong data-rr-best>${fmt(extras.game.best)}</strong></div>
      </div>
      <div class="rr-timebar" role="progressbar" aria-label="Time left" aria-valuemin="0" aria-valuemax="${GAME_SECONDS}" aria-valuenow="${GAME_SECONDS}" data-rr-timebar><span data-rr-timefill style="width:100%"></span></div>

      <div class="rr-stage" data-rr-stage>
        <canvas class="rr-canvas" data-rr-canvas aria-hidden="true"></canvas>
        <div class="rr-pads" data-rr-pads>
          ${LANES.map((lane, index) => `
            <button type="button" class="rr-pad" data-rr-lane="${index}" aria-label="Hit lane ${index + 1}, string ${lane.name}" disabled>
              <span>${lane.name}</span>
            </button>`).join('')}
        </div>
        <div class="rr-overlay" data-rr-overlay>
          <span class="rr-over-icon" aria-hidden="true">${icon('pick')}</span>
          <p class="eyebrow" data-rr-over-kicker>Ready?</p>
          <h2 data-rr-over-title>${GAME_SECONDS} seconds of noise</h2>
          <p data-rr-over-copy>Hit 600 points to pass Warm-up. Finish a full run to earn coins. Tap a lane or use keys 1 2 3 4.</p>
        </div>
      </div>

      <div class="rr-actions">
        <button type="button" class="btn btn-primary btn-block" data-rr-start>${icon('play')} Play</button>
        <button type="button" class="btn btn-ghost btn-block" data-rr-stop hidden>Stop run</button>
        <p class="rr-note" data-rr-note role="status" aria-live="polite"></p>
        <p class="rr-earn" data-rr-earn></p>
      </div>
    </section>

    <p class="page-note">Drawn in code. Works offline. Sounds follow the App sounds switch in Me.</p>`;

  const root = view;
  const stage = root.querySelector('[data-rr-stage]');
  const canvas = root.querySelector('[data-rr-canvas]');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const pads = Array.from(root.querySelectorAll('[data-rr-lane]'));
  const overlay = root.querySelector('[data-rr-overlay]');
  const overKicker = root.querySelector('[data-rr-over-kicker]');
  const overTitle = root.querySelector('[data-rr-over-title]');
  const overCopy = root.querySelector('[data-rr-over-copy]');
  const scoreEl = root.querySelector('[data-rr-score]');
  const comboEl = root.querySelector('[data-rr-combo]');
  const timeEl = root.querySelector('[data-rr-time]');
  const bestEl = root.querySelector('[data-rr-best]');
  const timebar = root.querySelector('[data-rr-timebar]');
  const timeFill = root.querySelector('[data-rr-timefill]');
  const startBtn = root.querySelector('[data-rr-start]');
  const stopBtn = root.querySelector('[data-rr-stop]');
  const noteEl = root.querySelector('[data-rr-note]');
  const earnEl = root.querySelector('[data-rr-earn]');
  const coinChip = root.querySelector('[data-rr-coins]');
  const levelBtns = Array.from(root.querySelectorAll('[data-rr-level]'));
  const levelNoteEl = root.querySelector('[data-rr-level-note]');
  const passedCountEl = root.querySelector('[data-rr-passed-count]');

  if (!ctx || !stage || !canvas || !overlay || !startBtn || !stopBtn) {
    if (noteEl) noteEl.textContent = 'This browser cannot draw the game. Try another browser.';
    if (startBtn) startBtn.disabled = true;
    return () => {};
  }

  let disposed = false;
  let state = 'idle';
  let lastRun = null;
  let rafId = 0;
  let runStart = 0;
  let lastNow = 0;
  let lastHudPaint = 0;
  let lastMissSoundAt = -9999;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let notes = [];
  let particles = [];
  let popups = [];
  let laneFlash = [0, 0, 0, 0];
  let score = 0;
  let combo = 0;
  let hits = 0;
  let misses = 0;
  let bestBefore = extras.game.best;
  let currentLevel = riffLevel(RIFF_LEVELS[0].id);
  let resizeObserver = null;
  const timers = new Set();

  function laneCenter(lane) {
    return (lane + 0.5) * (W / 4);
  }

  function strikeY() {
    return H - 76;
  }

  function drawAttract(t) {
    const hy = strikeY();
    const laneW = W / 4;
    const phase = (t / 1300) % 1;
    [[0, 0.1], [2, 0.42], [1, 0.74]].forEach(([lane, offset]) => {
      const p = (phase + offset) % 1;
      const y = 16 + p * (hy - 40);
      const cx = laneCenter(lane);
      const w = Math.min(laneW - 22, 72);
      const alpha = 0.26 * (1 - p * 0.7);
      ctx.save();
      ctx.globalAlpha = Math.max(0.04, alpha);
      const grad = ctx.createLinearGradient(cx - w / 2, y - 9, cx + w / 2, y + 9);
      grad.addColorStop(0, LANES[lane].c1);
      grad.addColorStop(1, LANES[lane].c2);
      roundRect(ctx, cx - w / 2, y - 9, w, 18, 8);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    });
  }

  function drawBackdrop(t, withAttract) {
    const hy = strikeY();
    const laneW = W / 4;
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, COLORS.card2);
    bg.addColorStop(0.52, COLORS.bg);
    bg.addColorStop(1, COLORS.bgDeep);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const light = ctx.createRadialGradient(W * 0.18, 0, 4, W * 0.18, 0, W * 0.95);
    light.addColorStop(0, toRgba(COLORS.orange, 0.3));
    light.addColorStop(0.55, toRgba(COLORS.pink, 0.08));
    light.addColorStop(1, toRgba(COLORS.bgDeep, 0));
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W, H);

    // Little equalizer lights at the top.
    ctx.save();
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = COLORS.orange;
    for (let i = 0; i < 16; i += 1) {
      const bw = W / 16;
      const bh = 8 + Math.abs(Math.sin(t * 0.0013 + i * 0.9)) * 20;
      ctx.fillRect(i * bw + 3, 8, bw - 6, bh);
    }
    ctx.restore();

    for (let i = 0; i < 4; i += 1) {
      const x = i * laneW;
      const lg = ctx.createLinearGradient(0, 0, 0, H);
      lg.addColorStop(0, toRgba(COLORS.ink, 0.015));
      lg.addColorStop(1, toRgba(COLORS.ink, i % 2 ? 0.05 : 0.028));
      ctx.fillStyle = lg;
      ctx.fillRect(x, 0, laneW, H);
      if (i) {
        ctx.fillStyle = toRgba(COLORS.ink, 0.09);
        ctx.fillRect(x - 0.5, 0, 1, H);
      }
    }

    ctx.strokeStyle = toRgba(COLORS.ink, 0.055);
    ctx.lineWidth = 1;
    for (let y = 34; y < hy - 24; y += 34) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    ctx.save();
    ctx.shadowColor = toRgba(COLORS.orange, 0.75);
    ctx.shadowBlur = 14;
    const line = ctx.createLinearGradient(0, 0, W, 0);
    line.addColorStop(0, toRgba(COLORS.orange, 0.25));
    line.addColorStop(0.5, toRgba(COLORS.yellow, 0.95));
    line.addColorStop(1, toRgba(COLORS.pink, 0.25));
    ctx.fillStyle = line;
    ctx.fillRect(0, hy - 1.5, W, 3);
    ctx.restore();

    for (let i = 0; i < 4; i += 1) {
      const cx = laneCenter(i);
      const lw = Math.min(laneW - 16, 72);
      const flash = laneFlash[i];
      ctx.save();
      roundRect(ctx, cx - lw / 2, hy - 15, lw, 30, 13);
      ctx.fillStyle = toRgba(COLORS.yellow, flash > 0 ? 0.2 + flash * 0.32 : 0.09);
      ctx.fill();
      ctx.strokeStyle = flash > 0 ? toRgba(COLORS.yellow, 0.95) : toRgba(COLORS.orange, 0.48);
      ctx.lineWidth = 2;
      ctx.stroke();
      if (flash > 0) {
        ctx.shadowColor = toRgba(COLORS.yellow, 0.9);
        ctx.shadowBlur = 18 * flash;
        ctx.stroke();
      }
      ctx.restore();
    }

    if (withAttract) drawAttract(t);
  }

  function drawNote(lane, y, alpha = 1) {
    const laneW = W / 4;
    const cx = laneCenter(lane);
    const w = Math.min(laneW - 18, 78);
    const h = 32;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = LANES[lane].glow;
    ctx.shadowBlur = 18;
    const grad = ctx.createLinearGradient(cx - w / 2, y - h / 2, cx + w / 2, y + h / 2);
    grad.addColorStop(0, LANES[lane].c1);
    grad.addColorStop(1, LANES[lane].c2);
    roundRect(ctx, cx - w / 2, y - h / 2, w, h, 12);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = toRgba(COLORS.ink, 0.5);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = toRgba(COLORS.ink, 0.32);
    roundRect(ctx, cx - w / 2 + 7, y - h / 2 + 5, w - 14, 5, 3);
    ctx.fill();
    ctx.fillStyle = toRgba(COLORS.accentInk, 0.8);
    ctx.beginPath();
    ctx.arc(cx, y + 2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawNotes(now) {
    const hy = strikeY();
    for (const note of notes) {
      if (note.resolved) continue;
      const y = hy - ((note.hitAt - now) / currentLevel.travelMs) * (hy + 40);
      if (y < -50 || y > H + 20) continue;
      drawNote(note.lane, y, 1);
    }
  }

  function drawGo(now) {
    const alpha = Math.max(0, 1 - now / 550);
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = COLORS.yellow;
    ctx.font = '800 58px "Barlow Condensed", "Arial Narrow", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = toRgba(COLORS.orange, 0.85);
    ctx.shadowBlur = 18;
    ctx.fillText('GO!', W / 2, H * 0.35);
    ctx.restore();
  }

  function addBurst(lane, points) {
    const cx = laneCenter(lane);
    const cy = strikeY();
    const count = reduceMotion() ? 4 : 10;
    const colors = [LANES[lane].c1, LANES[lane].c2, COLORS.ink];
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const speed = 90 + Math.random() * 170;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 60,
        life: 1,
        size: 2 + Math.random() * 3,
        color: colors[i % colors.length]
      });
    }
    if (particles.length > 160) particles.splice(0, particles.length - 160);
    popups.push({ x: cx, y: cy - 26, text: `+${points}`, life: 1, color: LANES[lane].c2 });
    if (popups.length > 8) popups.shift();
  }

  function updateFx(dt) {
    const sec = dt / 1000;
    for (const p of particles) {
      p.x += p.vx * sec;
      p.y += p.vy * sec;
      p.vy += 540 * sec;
      p.life -= dt / 620;
    }
    particles = particles.filter((p) => p.life > 0);
    for (const p of popups) {
      p.y -= dt * 0.05;
      p.life -= dt / 560;
    }
    popups = popups.filter((p) => p.life > 0);
  }

  function drawFx() {
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 22px "Barlow Condensed", "Arial Narrow", sans-serif';
    for (const p of popups) {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.3));
      ctx.fillStyle = p.color;
      ctx.shadowColor = toRgba(COLORS.bgDeep, 0.85);
      ctx.shadowBlur = 6;
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.restore();
  }

  function paintHud() {
    if (scoreEl) scoreEl.textContent = fmt(score);
    if (comboEl) {
      comboEl.textContent = `×${combo}`;
      comboEl.classList.toggle('is-hot', combo >= 5);
    }
    if (bestEl) bestEl.textContent = fmt(Math.max(bestBefore, score));
  }

  function paintTime(now) {
    const remaining = Math.max(0, TOTAL_MS - now);
    const seconds = Math.ceil(remaining / 1000);
    if (timeEl) timeEl.textContent = `0:${String(seconds).padStart(2, '0')}`;
    const pct = Math.max(0, Math.min(100, (remaining / TOTAL_MS) * 100));
    if (timeFill) timeFill.style.width = `${pct}%`;
    if (timebar) timebar.setAttribute('aria-valuenow', String(seconds));
  }

  function flashPad(lane, kind) {
    const pad = pads[lane];
    if (!pad) return;
    pad.classList.remove('is-hit', 'is-miss');
    void pad.offsetWidth;
    pad.classList.add(kind === 'hit' ? 'is-hit' : 'is-miss');
    const timer = window.setTimeout(() => {
      pad.classList.remove('is-hit', 'is-miss');
      timers.delete(timer);
    }, 130);
    timers.add(timer);
  }

  function buildSchedule() {
    notes = [];
    const level = currentLevel;
    let t = 1200;
    let prevLane = -1;
    while (t < TOTAL_MS - 500) {
      const progress = t / TOTAL_MS;
      let lane = Math.floor(Math.random() * 4);
      if (lane === prevLane) lane = (lane + 1 + Math.floor(Math.random() * 3)) % 4;
      prevLane = lane;
      notes.push({ hitAt: t, lane, resolved: false });
      if (progress > 0.3 && Math.random() < level.doubleChance) {
        let other = Math.floor(Math.random() * 4);
        while (other === lane) other = (other + 1) % 4;
        notes.push({ hitAt: t, lane: other, resolved: false });
      }
      const gap = Math.max(260, level.gapBase - progress * level.gapDrop + Math.random() * 40);
      t += gap;
    }
  }

  function pressLane(lane) {
    if (state !== 'running' || lane < 0 || lane > 3) return;
    const now = performance.now() - runStart;
    if (now > TOTAL_MS) return;
    let bestNote = null;
    let bestDelta = Infinity;
    for (const note of notes) {
      if (note.resolved || note.lane !== lane) continue;
      const delta = Math.abs(note.hitAt - now);
      if (delta <= currentLevel.hitWindowMs && delta < bestDelta) {
        bestNote = note;
        bestDelta = delta;
      }
    }
    if (!bestNote) {
      if (combo > 0) {
        combo = 0;
        paintHud();
      }
      playGameMiss();
      flashPad(lane, 'miss');
      return;
    }
    bestNote.resolved = true;
    combo += 1;
    const points = 100 + Math.min(100, (combo - 1) * 10);
    score += points;
    hits += 1;
    laneFlash[lane] = 1;
    addBurst(lane, points);
    paintHud();
    flashPad(lane, 'hit');
    playGameHit(combo);
  }

  function frame(ts) {
    if (disposed) return;
    if (state !== 'running') return;
    const now = performance.now() - runStart;
    const dt = Math.min(50, Math.max(0, lastNow ? ts - lastNow : 16));
    lastNow = ts;

    for (const note of notes) {
      if (note.resolved) continue;
      if (now > note.hitAt + currentLevel.hitWindowMs) {
        note.resolved = true;
        misses += 1;
        if (combo > 0) {
          combo = 0;
          paintHud();
        }
        if (now - lastMissSoundAt > 450) {
          lastMissSoundAt = now;
          playGameMiss();
        }
      }
    }

    for (let i = 0; i < 4; i += 1) laneFlash[i] = Math.max(0, laneFlash[i] - dt / 140);
    updateFx(dt);

    drawBackdrop(ts, false);
    if (now < 550) drawGo(now);
    drawNotes(now);
    drawFx();

    if (ts - lastHudPaint > 80) {
      lastHudPaint = ts;
      paintTime(now);
    }

    if (now >= TOTAL_MS) {
      finishRun(false);
      return;
    }
    rafId = window.requestAnimationFrame(frame);
  }

  function paintLevels() {
    const wallet = getExtras();
    let passed = 0;
    levelBtns.forEach((btn) => {
      const id = btn.dataset.rrLevel;
      const isActive = id === currentLevel.id;
      const isPassed = Boolean(wallet.game.levels && wallet.game.levels[id]);
      if (isPassed) passed += 1;
      btn.classList.toggle('is-active', isActive);
      btn.classList.toggle('is-passed', isPassed);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      btn.disabled = state === 'running';
      const stateEl = btn.querySelector('[data-rr-level-state]');
      if (stateEl) stateEl.innerHTML = isPassed ? `${icon('check')} Passed` : 'Not passed yet';
    });
    if (passedCountEl) passedCountEl.textContent = `${passed} of ${RIFF_LEVELS.length} passed`;
    if (levelNoteEl) levelNoteEl.textContent = `${currentLevel.note} Finish the ${GAME_SECONDS}-second run with ${currentLevel.target}+ points to pass.`;
  }

  function paintIdleOverlay() {
    if (overKicker) overKicker.textContent = 'Ready?';
    if (overTitle) overTitle.textContent = `${GAME_SECONDS} seconds · ${currentLevel.name}`;
    if (overCopy) overCopy.textContent = `${currentLevel.note} Hit ${currentLevel.target} points to pass. Tap a lane or use keys 1 2 3 4.`;
  }

  function selectLevel(id) {
    if (disposed || state === 'running') return;
    currentLevel = riffLevel(id);
    if (state === 'finished') {
      state = 'idle';
      score = 0;
      combo = 0;
      hits = 0;
      misses = 0;
      paintHud();
      paintTime(0);
      if (overlay) overlay.hidden = false;
      paintIdleOverlay();
      drawIdle();
    }
    if (state === 'idle') paintIdleOverlay();
    paintLevels();
    paintWallet();
  }

  function paintWallet() {
    const wallet = getExtras();
    if (coinChip) coinChip.textContent = `${wallet.coins} ${wallet.coins === 1 ? 'coin' : 'coins'}`;
    if (state === 'running') return;
    startBtn.disabled = false;
    startBtn.innerHTML = `${icon('play')} ${state === 'finished' ? 'Play again' : 'Play'}`;
    if (earnEl) {
      earnEl.textContent = `Game coins today: ${wallet.gamePaidToday}/${wallet.gamePaidLimit} paid runs. Each full run pays +${wallet.gameRunCoins} coins. Shred Button in Me pays +${wallet.shredCoins} coin a press, up to ${wallet.shredPaidLimit} a day.`;
    }
    if (noteEl) {
      if (state === 'finished' && lastRun) {
        if (lastRun.stopped) {
          noteEl.textContent = `Run stopped. No coins this time. You have ${wallet.coins} ${wallet.coins === 1 ? 'coin' : 'coins'}. Finish a full run to earn +${wallet.gameRunCoins} coins.`;
        } else if (lastRun.coinsAwarded > 0) {
          noteEl.textContent = `You got +${lastRun.coinsAwarded} ${lastRun.coinsAwarded === 1 ? 'coin' : 'coins'}! You have ${wallet.coins} ${wallet.coins === 1 ? 'coin' : 'coins'}. Game coins today: ${lastRun.paidToday}/${lastRun.paidLimit} paid runs.`;
        } else {
          noteEl.textContent = `Daily game coins done (${lastRun.paidToday}/${lastRun.paidLimit} paid runs). Play again for fun or come back tomorrow. You have ${wallet.coins} ${wallet.coins === 1 ? 'coin' : 'coins'}.`;
        }
      } else {
        noteEl.textContent = `Free to play. Finish a full run to earn +${wallet.gameRunCoins} coins. You have ${wallet.coins} ${wallet.coins === 1 ? 'coin' : 'coins'}.`;
      }
    }
  }

  function drawIdle() {
    if (!W || !H) return;
    drawBackdrop(performance.now(), state !== 'finished');
  }

  function startRun() {
    if (disposed || state === 'running') return;
    const wallet = getExtras();
    lastRun = null;
    state = 'running';
    score = 0;
    combo = 0;
    hits = 0;
    misses = 0;
    particles = [];
    popups = [];
    laneFlash = [0, 0, 0, 0];
    bestBefore = wallet.game.best;
    buildSchedule();
    paintHud();
    paintTime(0);
    paintWallet();
    overlay.hidden = true;
    startBtn.hidden = true;
    stopBtn.hidden = false;
    paintLevels();
    pads.forEach((pad) => {
      pad.disabled = false;
      pad.classList.remove('is-hit', 'is-miss');
    });
    if (noteEl) noteEl.textContent = 'Hit the notes when they cross the orange line!';
    runStart = performance.now();
    lastNow = 0;
    lastHudPaint = 0;
    lastMissSoundAt = -9999;
    playGameStart();
    rafId = window.requestAnimationFrame(frame);
  }

  function finishRun(stopped) {
    if (state !== 'running') return;
    state = 'finished';
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    const now = Math.min(TOTAL_MS, performance.now() - runStart);
    paintTime(stopped ? now : TOTAL_MS);
    pads.forEach((pad) => {
      pad.disabled = true;
      pad.classList.remove('is-hit', 'is-miss');
    });
    stopBtn.hidden = true;
    startBtn.hidden = false;
    const result = recordGameRun({ score, levelId: currentLevel.id, stopped });
    lastRun = result;
    const hitLine = `${hits} ${hits === 1 ? 'note' : 'notes'} hit.`;
    const coinLine = stopped
      ? 'No coins for a stopped run.'
      : result.coinsAwarded > 0
        ? `You got +${result.coinsAwarded} ${result.coinsAwarded === 1 ? 'coin' : 'coins'}! (${result.paidToday}/${result.paidLimit} paid runs today.)`
        : `Daily game coins done (${result.paidToday}/${result.paidLimit} paid runs today).`;
    let copy;
    if (stopped) {
      copy = `Run stopped. ${hitLine} ${coinLine} Finish the full run to pass ${currentLevel.name}. Best: ${fmt(result.best)}.`;
    } else if (result.levelPassed) {
      copy = `${result.levelPassedNow ? 'Level passed!' : 'Level passed again.'}${result.newBest && score > 0 ? ' New best!' : ''} ${hitLine} ${coinLine} Best: ${fmt(result.best)}.${misses === 0 && hits > 0 ? ' No misses!' : ''}`;
    } else {
      copy = `Need ${currentLevel.target} points to pass ${currentLevel.name}. ${hitLine} ${coinLine} Best: ${fmt(result.best)}.`;
    }
    if (overKicker) overKicker.textContent = stopped ? 'Run stopped' : result.levelPassed ? (result.levelPassedNow ? 'Level passed!' : 'Level passed again') : 'Run complete';
    if (overTitle) overTitle.textContent = `${fmt(score)} points`;
    if (overCopy) overCopy.textContent = copy;
    overlay.hidden = false;
    drawIdle();
    paintHud();
    paintLevels();
    paintWallet();
    if (!stopped) playGameEnd();
  }

  function onVisibility() {
    if (document.hidden && state === 'running') finishRun(true);
  }

  function onKeyDown(event) {
    if (state !== 'running' || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target && event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const lane = KEY_LANES[event.key];
    if (lane === undefined) return;
    event.preventDefault();
    pressLane(lane);
  }

  function resize() {
    if (disposed) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    W = rect.width;
    H = rect.height;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (state !== 'running') drawIdle();
  }

  const padHandlers = [];
  pads.forEach((pad) => {
    const lane = Number(pad.dataset.rrLane);
    const onPointerDown = (event) => {
      event.preventDefault();
      pressLane(lane);
    };
    const onClick = (event) => {
      // Keyboard activation sends a click with detail 0.
      if (event.detail === 0) pressLane(lane);
    };
    pad.addEventListener('pointerdown', onPointerDown, { passive: false });
    pad.addEventListener('click', onClick);
    padHandlers.push({ pad, onPointerDown, onClick });
  });

  const levelHandlers = levelBtns.map((btn) => {
    const handler = () => selectLevel(btn.dataset.rrLevel);
    btn.addEventListener('click', handler);
    return { btn, handler };
  });
  startBtn.addEventListener('click', startRun);
  stopBtn.addEventListener('click', () => finishRun(true));
  window.addEventListener('keydown', onKeyDown);
  document.addEventListener('visibilitychange', onVisibility);

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
  } else {
    window.addEventListener('resize', resize);
  }

  resize();
  window.requestAnimationFrame(() => {
    if (!disposed) resize();
  });
  paintLevels();
  paintWallet();
  paintIdleOverlay();

  return function cleanupGame() {
    disposed = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    timers.forEach((timer) => window.clearTimeout(timer));
    timers.clear();
    window.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('visibilitychange', onVisibility);
    if (resizeObserver) resizeObserver.disconnect();
    else window.removeEventListener('resize', resize);
    padHandlers.forEach(({ pad, onPointerDown, onClick }) => {
      pad.removeEventListener('pointerdown', onPointerDown);
      pad.removeEventListener('click', onClick);
    });
    startBtn.removeEventListener('click', startRun);
    levelHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
  };
}
