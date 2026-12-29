// Most common chord changes: a read-only list of the ten chord changes that
// appear most across the library, each with shapes and a trainer preset link.
// No saved state, coins or badges. The counts use the same rule as song tips.

import { SONGS } from '../song-data.js';
import { trainerChordByName } from '../chord-trainer.js';
import { chordDiagram } from '../diagrams.js';
import { icon } from '../icons.js';
import { topChordChangePairsAcrossSongs } from '../song-chord-tips.js';
import { detailTopbar, esc } from '../ui.js';

let cachedPairs = null;

function libraryPairs() {
  if (!cachedPairs) cachedPairs = topChordChangePairsAcrossSongs(SONGS, 10);
  return cachedPairs;
}

export function renderCommonChordChanges(view) {
  const pairs = libraryPairs();
  const rows = pairs.map((pair, index) => {
    const from = esc(pair.from);
    const to = esc(pair.to);
    const fromChord = trainerChordByName(pair.from);
    const toChord = trainerChordByName(pair.to);
    const count = Number(pair.count).toLocaleString('en-US');
    const href = `#/chord-trainer/${encodeURIComponent(pair.from)}/${encodeURIComponent(pair.to)}`;
    return `
      <li class="mccc-row" data-mccc-row data-rank="${index + 1}" data-from="${from}" data-to="${to}" data-count="${pair.count}" data-practice-href="${esc(href)}">
        <div class="mccc-row-head">
          <span class="mccc-rank" aria-hidden="true">${index + 1}</span>
          <p class="mccc-pair" data-mccc-pair="${from}>${to}"><strong>${from} to ${to}</strong> · <span class="mccc-count" data-mccc-count>${count} times</span></p>
        </div>
        <div class="mccc-shapes" role="group" aria-label="${from} to ${to} chord shapes">
          <figure class="mccc-shape">
            <figcaption class="mccc-shape-name">${from}</figcaption>
            <div class="mccc-diagram" data-mccc-diagram="from">${chordDiagram(fromChord.diagram)}</div>
            <span class="mccc-shape-note">${esc(fromChord.shapeLabel)}</span>
          </figure>
          <span class="mccc-arrow" aria-hidden="true">→</span>
          <figure class="mccc-shape">
            <figcaption class="mccc-shape-name">${to}</figcaption>
            <div class="mccc-diagram" data-mccc-diagram="to">${chordDiagram(toChord.diagram)}</div>
            <span class="mccc-shape-note">${esc(toChord.shapeLabel)}</span>
          </figure>
        </div>
        <a class="btn btn-primary mccc-practice" href="${esc(href)}" data-mccc-practice data-from="${from}" data-to="${to}" aria-label="Practice ${from} to ${to} in the Chord Change Trainer">Practice this</a>
      </li>`;
  }).join('');

  view.innerHTML = `
    ${detailTopbar('#/tools/chords', 'Chords', `<span class="tag tag-yellow">${icon('flame')} Chords only</span>`)}
    <header class="page-head mccc-head">
      <p class="eyebrow">Chords</p>
      <h1 class="page-title">Most common <span class="hero-hot">chord changes.</span></h1>
      <p class="page-lede mccc-intro" data-mccc-intro>These are the chord changes you will meet most in songs. Drill them first, and the moves that come up again and again will feel natural.</p>
    </header>

    <section class="sheet mccc-card" aria-labelledby="mccc-list-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Top ten</p>
          <h2 id="mccc-list-title">Changes you meet most</h2>
        </div>
        <span class="tag tag-ghost">${pairs.length} pairs</span>
      </div>
      <p class="mccc-note" data-mccc-note>Counted from every chord chart in the library, in playing order. Same-chord repeats are left out.</p>
      <ol class="mccc-list" data-mccc-list>${rows}</ol>
    </section>`;
}
