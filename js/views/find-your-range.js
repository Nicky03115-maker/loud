// Find your range (#/tools/find-your-range, alias #/find-your-range).
// In-memory only. Reuses the shared tuner tone, pitch detection, calibration
// and in-tune range through bindFindYourRange.

import { icon } from '../icons.js';
import { detailTopbar } from '../ui.js';
import { store } from '../store.js';
import { FIND_YOUR_RANGE_NOTES, FIND_YOUR_RANGE_DEFAULT } from '../find-your-range.js';
import { bindFindYourRange } from '../find-your-range-session.js';

export function renderFindYourRange(root) {
  root.innerHTML = `
    ${detailTopbar('#/sing', 'Sing', `<span class="tag tag-yellow">${icon('wave')} Find your range</span>`)}
    <div class="fyr-page" data-find-your-range data-fyr-page data-fyr-phase="ready" data-fyr-current="${FIND_YOUR_RANGE_DEFAULT}" data-fyr-index="5" data-fyr-mic="off" data-fyr-tone="off" data-fyr-result="" data-fyr-low="" data-fyr-high="" data-handed="${store.getLeftHanded() ? 'left' : 'right'}">
      <header class="page-head fyr-head">
        <p class="eyebrow">Sing · Find your range</p>
        <h1 class="page-title fyr-title">Find your range</h1>
        <p class="page-lede">Hear a note. Sing it back. Keep the notes you can match. Keep your voice soft and easy.</p>
      </header>

      <section class="sheet fyr-panel" aria-labelledby="fyr-note-label">
        <div class="fyr-top">
          <span class="fyr-step" data-fyr-step>Today's range</span>
          <span class="fyr-mic-chip" data-fyr-mic-chip data-state="off"><span class="fyr-mic-dot" aria-hidden="true"></span><span data-fyr-mic-text>MIC OFF</span></span>
        </div>

        <div class="fyr-stage" data-fyr-stage>
          <p class="fyr-label" id="fyr-note-label">Sing this note</p>
          <div class="fyr-note-row">
            <div class="fyr-note" data-fyr-note aria-label="Note ${FIND_YOUR_RANGE_DEFAULT}">${FIND_YOUR_RANGE_DEFAULT}</div>
            <p class="fyr-ask" data-fyr-ask>Tap Play this note to hear it. Then tap Sing it and sing along.</p>
          </div>

          <p class="fyr-status" data-fyr-status role="status" aria-live="polite">Tap Play this note to hear ${FIND_YOUR_RANGE_DEFAULT}. Then tap Sing it.</p>

          <div class="fyr-readout" data-fyr-readout hidden>
            <p class="fyr-line" data-fyr-line role="status" aria-live="polite"></p>
            <p class="fyr-cents" data-fyr-cents hidden></p>
          </div>

          <div class="fyr-kept-row" data-fyr-kept-row>
            <span class="fyr-kept-end" data-fyr-low-chip>Lowest kept: none yet</span>
            <span class="fyr-kept-arrow" aria-hidden="true">← range →</span>
            <span class="fyr-kept-end" data-fyr-high-chip>Highest kept: none yet</span>
          </div>
          <p class="fyr-kept" data-fyr-kept>No notes kept yet. Tap Keep this note after In tune.</p>
          <p class="fyr-handed-note" data-fyr-handed-note>Right-handed view: low notes on the left.</p>
        </div>

        <div class="fyr-result-block" data-fyr-summary hidden>
          <p class="fyr-result-line" data-fyr-low-line></p>
          <p class="fyr-result-line" data-fyr-high-line></p>
          <p class="fyr-result-line" data-fyr-interval></p>
          <p class="fyr-advice" data-fyr-advice></p>
        </div>

        <div class="fyr-actions" role="group" aria-label="Find your range controls">
          <button type="button" class="btn btn-secondary fyr-btn" data-fyr-play>${icon('wave')}Play this note</button>
          <button type="button" class="btn btn-primary fyr-btn" data-fyr-sing>Sing it</button>
          <button type="button" class="btn btn-secondary fyr-btn" data-fyr-higher>Higher note</button>
          <button type="button" class="btn btn-secondary fyr-btn" data-fyr-lower>Lower note</button>
          <button type="button" class="btn btn-secondary fyr-btn" data-fyr-try>Try again</button>
          <button type="button" class="btn btn-primary fyr-btn" data-fyr-keep disabled>Keep this note</button>
          <button type="button" class="btn btn-secondary fyr-btn" data-fyr-finish>Finish</button>
          <button type="button" class="btn btn-primary fyr-btn" data-fyr-again hidden>Run again</button>
        </div>

        <p class="fyr-footnote">Uses the same pitch detection, in-tune range and tuner calibration as the tuner. Nothing on this page is saved.</p>

        <div class="fyr-tone-host" data-fyr-tone-host hidden aria-hidden="true">
          <span data-reference-status>Ready</span>
          ${FIND_YOUR_RANGE_NOTES.map((item) => `<button type="button" data-reference-note="${item.note}" data-ref-string="${item.number}" data-note="${item.note}" data-note-name="${item.note}" data-frequency="${item.frequency}">${item.note}</button>`).join('')}
        </div>
      </section>
    </div>`;

  return bindFindYourRange(root);
}
