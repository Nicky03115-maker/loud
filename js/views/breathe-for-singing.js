// Breathe for singing (#/tools/breathe-for-singing, alias #/breathe-for-singing).
// In-memory only. Reuses the metronome click sound through playClick.

import { icon } from '../icons.js';
import { detailTopbar } from '../ui.js';
import { store } from '../store.js';
import {
  BREATHE_PATTERNS,
  BREATHE_ROUNDS,
  BREATHE_DEFAULT_ROUNDS,
  BREATHE_RESULT_TIP
} from '../breathe-for-singing.js';
import { bindBreatheForSinging } from '../breathe-for-singing-session.js';

export function renderBreatheForSinging(root) {
  const defaultPattern = BREATHE_PATTERNS[0];
  root.innerHTML = `
    ${detailTopbar('#/sing', 'Sing', `<span class="tag tag-yellow">${icon('wave')} Breathe for singing</span>`)}
    <div class="bfs-page" data-breathe-for-singing data-bfs-page data-bfs-phase="idle" data-bfs-pattern="${defaultPattern.id}" data-bfs-step="inhale" data-bfs-count="${defaultPattern.inhale}" data-bfs-round="1" data-bfs-rounds="${BREATHE_DEFAULT_ROUNDS}" data-bfs-click="off" data-bfs-running="off" data-bfs-handed="${store.getLeftHanded() ? 'left' : 'right'}">
      <header class="page-head bfs-head">
        <p class="eyebrow">Sing · Breathe for singing</p>
        <h1 class="page-title bfs-title">Breathe for singing</h1>
        <p class="page-lede">Steady breath is the base of safe singing. Breathe low and easy. Never push or strain.</p>
      </header>

      <section class="sheet bfs-panel" aria-labelledby="bfs-stage-title">
        <p class="bfs-label" id="bfs-stage-title">Choose a pattern</p>
        <div class="bfs-patterns" role="group" aria-label="Breathing pattern">
          ${BREATHE_PATTERNS.map((pattern, index) => `
          <button type="button" class="bfs-pattern-btn" data-bfs-pattern-btn="${pattern.id}" aria-pressed="${index === 0 ? 'true' : 'false'}">
            <span class="bfs-pattern-name">${pattern.label}</span>
            <span class="bfs-pattern-counts">${pattern.countsLine}</span>
          </button>`).join('')}
        </div>

        <div class="bfs-stage">
          <div class="bfs-circle-wrap">
            <div class="bfs-disc" data-bfs-disc data-bfs-scale="0.62" aria-hidden="true"></div>
            <div class="bfs-readout">
              <span class="bfs-word" data-bfs-word>Breathe in</span>
              <span class="bfs-count" data-bfs-count-display aria-label="${defaultPattern.inhale} counts left">${defaultPattern.inhale}</span>
            </div>
          </div>
          <p class="bfs-round" data-bfs-round-line>Round 1 of ${BREATHE_DEFAULT_ROUNDS}</p>
          <p class="bfs-status" data-bfs-status role="status" aria-live="polite">Ready. Tap Start when you want to begin.</p>
        </div>

        <div class="bfs-result" data-bfs-result hidden>
          <p class="bfs-result-line" data-bfs-result-line></p>
          <p class="bfs-result-tip" data-bfs-result-tip>${BREATHE_RESULT_TIP}</p>
        </div>

        <div class="bfs-controls">
          <div class="bfs-actions" role="group" aria-label="Breathing controls">
            <button type="button" class="btn btn-primary bfs-action-btn" data-bfs-start>Start</button>
            <button type="button" class="btn btn-secondary bfs-action-btn" data-bfs-stop disabled>Stop</button>
            <button type="button" class="btn btn-secondary bfs-action-btn" data-bfs-reset>Reset</button>
          </div>
          <div class="bfs-options">
            <label class="bfs-rounds-label" for="bfs-rounds">Rounds</label>
            <select id="bfs-rounds" class="bfs-rounds-select" data-bfs-rounds-select>
              ${BREATHE_ROUNDS.map((n) => `<option value="${n}"${n === BREATHE_DEFAULT_ROUNDS ? ' selected' : ''}>${n}</option>`).join('')}
            </select>
            <button type="button" class="btn btn-secondary bfs-click-btn" data-bfs-click-toggle aria-pressed="false">Click: off</button>
          </div>
        </div>

        <p class="bfs-footnote">Soft clicks use the same click sound as the metronome. Nothing on this page is saved.</p>
      </section>
    </div>`;

  return bindBreatheForSinging(root);
}
