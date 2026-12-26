// Vocal sirens (#/tools/vocal-sirens, alias #/vocal-sirens).
// In-memory only. Reuses the mic pitch detection, calibration and in-tune
// leeway from Sing it back and Find your range, plus the reference tone shape.

import { icon } from '../icons.js';
import { detailTopbar } from '../ui.js';
import { store } from '../store.js';
import {
  VOCAL_SIREN_LEVELS,
  sirenLevel,
  sirenChartGeometry
} from '../vocal-sirens.js';
import { bindVocalSirens } from '../vocal-sirens-session.js';

export function renderVocalSirens(root) {
  const level = sirenLevel('small');
  const chart = sirenChartGeometry(level);
  root.innerHTML = `
    ${detailTopbar('#/sing', 'Sing', `<span class="tag tag-yellow">${icon('wave')} Vocal sirens</span>`)}
    <div class="vs-page" data-vocal-sirens data-vs-page data-vs-phase="ready" data-vs-level="${level.id}" data-vs-mic="off" data-vs-tone="off" data-vs-result="" data-vs-handed="${store.getLeftHanded() ? 'left' : 'right'}">
      <header class="page-head vs-head">
        <p class="eyebrow">Sing · Vocal sirens</p>
        <h1 class="page-title vs-title">Vocal sirens</h1>
        <p class="page-lede">Slide a soft note up and down like a siren. Follow the line and keep your voice gentle.</p>
      </header>

      <section class="sheet vs-panel" aria-labelledby="vs-stage-title">
        <div class="vs-top">
          <span class="vs-step" id="vs-stage-title" data-vs-step>${level.label}</span>
          <span class="vs-mic-chip" data-vs-mic-chip data-state="off"><span class="vs-mic-dot" aria-hidden="true"></span><span data-vs-mic-text>MIC OFF</span></span>
        </div>

        <div class="vs-levels" role="group" aria-label="Siren level">
          ${VOCAL_SIREN_LEVELS.map((item, index) => `
          <button type="button" class="vs-level-btn" data-vs-level-btn="${item.id}" aria-pressed="${index === 0 ? 'true' : 'false'}">
            <span class="vs-level-name">${item.label}</span>
            <span class="vs-level-detail">${item.detail}</span>
          </button>`).join('')}
        </div>

        <div class="vs-stage">
          <div class="vs-chart-wrap">
            <svg class="vs-chart" data-vs-chart viewBox="0 0 ${chart.width} ${chart.height}" role="img" aria-label="Target line for ${level.label} from ${level.low} up to ${level.high} and back">
              <line class="vs-grid" x1="${chart.padX}" y1="${chart.plotTop}" x2="${chart.width - chart.padX}" y2="${chart.plotTop}"></line>
              <line class="vs-grid vs-grid-mid" x1="${chart.padX}" y1="${(chart.plotTop + chart.plotBottom) / 2}" x2="${chart.width - chart.padX}" y2="${(chart.plotTop + chart.plotBottom) / 2}"></line>
              <line class="vs-grid" x1="${chart.padX}" y1="${chart.plotBottom}" x2="${chart.width - chart.padX}" y2="${chart.plotBottom}"></line>
              <path class="vs-target-line" data-vs-target-line d="${chart.path}"></path>
              <text class="vs-axis-label" x="${chart.padX}" y="${chart.plotTop - 8}" data-vs-high-label>${level.high}</text>
              <text class="vs-axis-label" x="${chart.padX}" y="${chart.plotBottom + 15}" data-vs-low-label>${level.low}</text>
              <circle class="vs-marker" data-vs-marker cx="${chart.padX}" cy="${chart.plotBottom}" r="7" data-state="quiet" hidden></circle>
            </svg>
          </div>

          <p class="vs-line" data-vs-line role="status" aria-live="polite">Ready to follow the line.</p>
          <p class="vs-reminder" data-vs-reminder>Use a gentle volume and a soft "ng" or "oo" sound. Stop if anything feels tight or sore.</p>
          <p class="vs-status" data-vs-status role="status" aria-live="polite">Ready. Tap Start when you want to follow the line.</p>
        </div>

        <div class="vs-actions" role="group" aria-label="Vocal sirens controls">
          <button type="button" class="btn btn-primary vs-btn" data-vs-start>Start</button>
          <button type="button" class="btn btn-secondary vs-btn" data-vs-stop disabled>Stop</button>
          <button type="button" class="btn btn-secondary vs-btn" data-vs-try disabled>Try again</button>
          <button type="button" class="btn btn-secondary vs-btn" data-vs-hear>${icon('wave')}<span data-vs-hear-label>Hear it first</span></button>
        </div>

        <p class="vs-footnote">Uses the same pitch detection, tuner calibration and tuner leeway as Sing it back and Find your range. Nothing on this page is saved.</p>
      </section>
    </div>`;

  return bindVocalSirens(root);
}
