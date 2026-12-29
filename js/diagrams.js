// Draws a chord fingering diagram as plain inline SVG.
// The same drawing is used in lessons, the chord library and song pages.
// In left-handed mode the whole diagram is mirrored so the thick string is on the right.

import { STANDARD_TUNING } from './core-data.js';
import { store } from './store.js';

const STRINGS = 6;
const FRETS_SHOWN = 5;

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function positionText(fret, tuning, index) {
  const note = tuning[index] || '';
  const which = `String ${STRINGS - index} (${note})`;
  if (fret === -1) return `${which}: do not play`;
  if (fret === 0) return `${which}: open`;
  return `${which}: fret ${fret}`;
}

export function chordDiagram(chord) {
  const tuning = chord.tuning || STANDARD_TUNING;
  const frets = chord.frets;
  const fingers = chord.fingers || [];
  const positive = frets.filter((fret) => fret > 0);
  const maxFret = positive.length ? Math.max(...positive) : 0;
  const startFret = chord.startFret || (maxFret > FRETS_SHOWN ? maxFret - 2 : 1);
  const atNut = startFret === 1;

  // Drawing box
  const width = 164;
  const height = 208;
  const left = 36;
  const gap = 19;
  const right = left + gap * (STRINGS - 1);
  const top = 60;
  const fretGap = 26;
  const bottom = top + fretGap * FRETS_SHOWN;
  const markY = 38;
  const nameY = 14;
  const centerY = (fret) => top + (fret - startFret + 0.5) * fretGap;

  const leftHanded = store.getLeftHanded();
  // String index 6 -> x position. Left-handed mode mirrors the string order.
  const xs = Array.from({ length: STRINGS }, (_, index) => {
    const slot = leftHanded ? STRINGS - 1 - index : index;
    return left + slot * gap;
  });
  const fretNumberX = leftHanded ? right + 13 : left - 19;
  const variant = chord.variant ? `${chord.variant} shape. ` : '';
  const label = `${leftHanded ? 'Left-handed view. ' : ''}${variant}${chord.name} chord. ${frets.map((fret, index) => positionText(fret, tuning, index)).join('. ')}.`;
  const parts = [];
  parts.push(`<svg class="chord-svg" data-handed="${leftHanded ? 'left' : 'right'}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}">`);

  // Fret lines
  for (let line = 0; line <= FRETS_SHOWN; line += 1) {
    const y = top + line * fretGap;
    const cls = line === 0 && atNut ? 'nut' : 'fret-line';
    parts.push(`<line class="${cls}" x1="${left - (line === 0 && atNut ? 5 : 0)}" y1="${y}" x2="${right + (line === 0 && atNut ? 5 : 0)}" y2="${y}" />`);
  }

  // Strings (the low E side is a little thicker)
  for (let index = 0; index < STRINGS; index += 1) {
    const sw = (2.5 - index * 0.22).toFixed(2);
    parts.push(`<line class="fret-string" x1="${xs[index]}" y1="${top}" x2="${xs[index]}" y2="${bottom}" stroke-width="${sw}" />`);
  }

  // Fret numbers on the open side of the neck
  for (let row = 0; row < FRETS_SHOWN; row += 1) {
    const fretNumber = startFret + row;
    const y = top + row * fretGap + fretGap / 2 + 4;
    parts.push(`<text class="fret-number" x="${fretNumberX}" y="${y}" text-anchor="middle">${fretNumber}</text>`);
  }

  // String names above the diagram. They follow the mirror in left-handed view.
  for (let index = 0; index < STRINGS; index += 1) {
    const size = (tuning[index] || '').length > 1 ? 9.5 : 12;
    parts.push(`<text class="fret-string-name string-name-top" x="${xs[index]}" y="${nameY}" text-anchor="middle" font-size="${size}">${esc(tuning[index] || '')}</text>`);
  }

  // Open and muted marks above the nut
  for (let index = 0; index < STRINGS; index += 1) {
    const x = xs[index];
    const y = markY;
    if (frets[index] === 0) {
      parts.push(`<circle class="open-mark" cx="${x}" cy="${y}" r="5.2" />`);
    } else if (frets[index] === -1) {
      parts.push(`<path class="mute-mark" d="M${x - 4.2} ${y - 4.2} L${x + 4.2} ${y + 4.2} M${x + 4.2} ${y - 4.2} L${x - 4.2} ${y + 4.2}" />`);
    }
  }

  // Barre: one finger presses a group of strings
  const barre = chord.barre;
  if (barre) {
    const fromIndex = STRINGS - barre.from;
    const toIndex = STRINGS - barre.to;
    const x1 = Math.min(xs[fromIndex], xs[toIndex]) - 9.5;
    const x2 = Math.max(xs[fromIndex], xs[toIndex]) + 9.5;
    const y = centerY(barre.fret) - 8.5;
    parts.push(`<rect class="fret-barre" x="${x1}" y="${y}" width="${x2 - x1}" height="17" rx="8.5" />`);
    parts.push(`<text class="fret-finger" x="${(x1 + x2) / 2}" y="${y + 13.2}" text-anchor="middle">${barre.finger}</text>`);
  }

  // Finger dots
  for (let index = 0; index < STRINGS; index += 1) {
    const fret = frets[index];
    if (fret <= 0) continue;
    const coveredByBarre = barre
      && frets[index] === barre.fret
      && STRINGS - index >= barre.to
      && STRINGS - index <= barre.from;
    if (coveredByBarre) continue;

    const x = xs[index];
    const y = centerY(fret);
    parts.push(`<circle class="fret-dot" cx="${x}" cy="${y}" r="9.6" />`);
    const finger = fingers[index];
    if (finger) {
      parts.push(`<text class="fret-finger" x="${x}" y="${y + 4.9}" text-anchor="middle">${finger}</text>`);
    }
  }

  parts.push('</svg>');
  return parts.join('');
}
