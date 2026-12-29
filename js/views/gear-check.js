// Guitar check-up page (#/learn/gear-check, #/gear-check): three problem sections
// with short home steps for buzz, tuning and hard-to-press strings.
// No storage, no sound, no lyrics. Links to related chord and tuning pages.

import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';

const SECTIONS = [
  {
    key: 'buzz',
    eyebrow: 'Problem 1',
    title: 'It buzzes or rattles',
    intro: 'One string may buzz on some frets. Or all six strings may buzz.',
    steps: [
      'Press right behind the fret, not in the middle of it.',
      'Keep your finger off the next string.',
      'Try a lighter pick or strum with less force.',
      'Check that the string sits in the nut slot.',
      'If it still buzzes, stop. Ask an adult or a shop.',
      'A loose tuning peg or saddle needs a shop. So does a neck problem.'
    ],
    links: [
      { key: 'barre', href: '#/barre-help', label: 'Open the Barre Chord Helper for chord buzz fixes' }
    ]
  },
  {
    key: 'tune',
    eyebrow: 'Problem 2',
    title: 'It will not stay in tune',
    intro: 'New strings stretch. Cold air pulls a guitar flat. Try these steps.',
    steps: [
      'Stretch a new string gently before you tune it.',
      'Tune up to the note every time instead of down.',
      'Check that the tuner pegs are tight.',
      'Check that the string is wound neatly on the peg.',
      'Keep the guitar at room temperature.',
      'A cold car will make the guitar go flat.',
      'Let the guitar warm up before you tune it.'
    ],
    links: [
      { key: 'tuner', href: '#/tools/tuner', label: 'Open the LOUD tuner to tune each string' }
    ]
  },
  {
    key: 'press',
    eyebrow: 'Problem 3',
    title: 'It is hard to press',
    intro: 'The action is the gap from the strings to the neck. Small hands can make the strings feel stiff. Try these steps.',
    steps: [
      'Keep your fingers close behind the fret.',
      'Check that the action is not too high.',
      'Try the easy shape of the chord.',
      'Try a lighter string gauge. Lighter strings are easier to press.',
      'Ask a shop to lower the action if it is still hard to press.'
    ],
    links: [
      { key: 'chords', href: '#/tools/chords', label: 'Open the Chords page for easy shapes' }
    ]
  }
];

function sectionMarkup(section) {
  const steps = section.steps.map((step, index) => `
        <li class="gear-check-step" data-gear-check-step>
          <span class="gear-check-num" aria-hidden="true">${index + 1}</span>
          <span class="gear-check-step-text">${esc(step)}</span>
        </li>`).join('');
  const links = section.links.map((link) => `
        <a class="btn btn-secondary btn-block gear-check-link" href="${esc(link.href)}" data-gear-check-link="${esc(link.key)}">${esc(link.label)} ${icon('arrowRight')}</a>`).join('');
  return `
      <section class="sheet gear-check-card" aria-labelledby="gear-check-${section.key}-title" data-gear-check-section="${esc(section.key)}">
        <div class="section-head">
          <div>
            <p class="eyebrow">${esc(section.eyebrow)}</p>
            <h2 id="gear-check-${section.key}-title">${esc(section.title)}</h2>
          </div>
        </div>
        <p class="gear-check-copy">${esc(section.intro)}</p>
        <ol class="gear-check-steps">${steps}
        </ol>
        <div class="gear-check-links">${links}
        </div>
      </section>`;
}

export function renderGearCheck(view) {
  view.innerHTML = `
    ${detailTopbar('#/learn', 'Learn', `<span class="tag tag-yellow">${icon('info')} At home</span>`)}
    <div class="gear-check-page" data-gear-check-page>
      <header class="page-head gear-check-head">
        <p class="eyebrow">Learn · Guitar care</p>
        <h1 class="page-title">Guitar check-up.</h1>
        <p class="page-lede" data-gear-check-intro>Small problems are normal. Most of them have an easy fix.</p>
      </header>
      ${SECTIONS.map(sectionMarkup).join('')}
      <aside class="sheet gear-check-closing" role="note" data-gear-check-closing>
        <p>A shop can fix action and neck problems. Nicky, ask an adult before changing strings or tools.</p>
      </aside>
      <p class="fineprint gear-check-foot">Nothing on this page is saved. Check your guitar one step at a time.</p>
    </div>`;
}
