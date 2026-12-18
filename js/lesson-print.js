// Print this lesson: builds a clean print-only lesson sheet.
// The sheet uses the app's print-only view pattern, so the app shell and
// controls do not print. No storage keys, no coins, no microphone.

import { LESSONS } from './data.js';
import { chordGrid, esc, stringStrip } from './ui.js';
import { icon } from './icons.js';

function gradeNumber(lesson) {
  return Math.max(1, Math.round(Number(lesson && lesson.grade) || 1));
}

function stepTipsMarkup(step) {
  if (!step.smallHands && !step.lefty && !step.ifHard) return '';
  return `
    <div class="lesson-print-tips">
      ${step.smallHands ? `<p><strong>Small hands:</strong> ${esc(step.smallHands)}</p>` : ''}
      ${step.lefty ? `<p><strong>Left-handed:</strong> ${esc(step.lefty)}</p>` : ''}
      ${step.ifHard ? `<p><strong>If it feels hard:</strong> ${esc(step.ifHard)}</p>` : ''}
    </div>`;
}

function stepMarkup(step, index) {
  const pattern = step.pattern ? `
    <div class="lesson-print-pattern">
      <span class="lesson-print-pattern-label">${esc(step.pattern.label || 'Pattern')}</span>
      <div class="lesson-print-pattern-items">${(step.pattern.items || []).map((item) => `<span class="lesson-print-pattern-item">${esc(item)}</span>`).join('')}</div>
    </div>` : '';
  const tab = step.tab ? `
    <div class="lesson-print-pattern lesson-print-tab">
      <span class="lesson-print-pattern-label">${esc(step.tab.label || 'TAB example')}</span>
      <pre class="lesson-print-tab-lines">${esc((step.tab.lines || []).join('\n'))}</pre>
    </div>` : '';
  const strip = step.strip ? `<div class="lesson-print-strip">${stringStrip(step.strip)}</div>` : '';
  const diagrams = step.diagrams && step.diagrams.length
    ? `<div class="lesson-print-diagrams">${chordGrid(step.diagrams, { compact: true, hideTip: true })}</div>`
    : '';
  return `
    <li class="lesson-print-step">
      <div class="lesson-print-step-head">
        <span class="lesson-print-step-n" aria-hidden="true">${index + 1}</span>
        <h3>${esc(step.title)}</h3>
      </div>
      <p class="lesson-print-step-text">${esc(step.text)}</p>
      ${pattern}
      ${tab}
      ${stepTipsMarkup(step)}
      ${strip}
      ${diagrams}
    </li>`;
}

function drillMarkup(drill) {
  if (!drill || (!drill.title && !drill.goal && !drill.tip && !drill.diagrams)) return '';
  const diagrams = drill.diagrams && drill.diagrams.length
    ? `<div class="lesson-print-diagrams">${chordGrid(drill.diagrams, { compact: true, hideTip: true })}</div>`
    : '';
  return `
    <section class="lesson-print-drill">
      <h2>Practice drill</h2>
      ${drill.title ? `<h3>${esc(drill.title)}</h3>` : ''}
      ${drill.goal ? `<p>${esc(drill.goal)}</p>` : ''}
      ${drill.bpm ? `<p><strong>BPM targets:</strong> ${esc(drill.bpm)}</p>` : ''}
      ${diagrams}
      ${drill.tip ? `<p class="lesson-print-drill-tip"><strong>Tip:</strong> ${esc(drill.tip)}</p>` : ''}
    </section>`;
}

export function lessonPrintMarkup(lesson) {
  const grade = gradeNumber(lesson);
  const total = LESSONS.length;
  const steps = (lesson.steps || []).map(stepMarkup).join('');
  return `
    <article class="lesson-print-sheet" data-lesson-print-sheet="${esc(lesson.id)}">
      <header class="lesson-print-head">
        <p class="lesson-print-kicker">LOUD · Guitar lesson</p>
        <p class="lesson-print-meta">
          <span class="lesson-print-grade">Grade ${grade}</span>
          <span>Lesson ${esc(String(lesson.number))} of ${total}</span>
          <span>${esc(String(lesson.minutes))} min</span>
        </p>
        <h1 class="lesson-print-title">${esc(lesson.title)}</h1>
        ${lesson.subtitle ? `<p class="lesson-print-subtitle">${esc(lesson.subtitle)}</p>` : ''}
        ${lesson.intro ? `<p class="lesson-print-intro">${esc(lesson.intro)}</p>` : ''}
      </header>
      <section class="lesson-print-body" aria-label="Lesson steps">
        <h2 class="lesson-print-section-title">Steps</h2>
        <ol class="lesson-print-steps">${steps}</ol>
        ${drillMarkup(lesson.drill)}
      </section>
    </article>`;
}

function removeOtherPrintViews() {
  for (const id of ['song-print-view', 'progress-print-view', 'practice-log-print-view']) {
    const old = document.getElementById(id);
    if (old) old.remove();
  }
}

function printView() {
  let el = document.getElementById('lesson-print-view');
  if (!el) {
    el = document.createElement('div');
    el.id = 'lesson-print-view';
    el.className = 'lesson-print-view';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
  }
  return el;
}

export function showLessonPrint(lesson) {
  removeOtherPrintViews();
  const el = printView();
  el.innerHTML = lessonPrintMarkup(lesson);
  return el;
}

export function lessonPrintButtonMarkup() {
  return `
    <div class="lesson-print-row" data-lesson-print-row role="group" aria-label="Print this lesson">
      <button type="button" class="lesson-print-btn" data-lesson-print>${icon('print')}<span>Print this lesson</span></button>
    </div>`;
}

export function bindLessonPrint(view, lesson) {
  const btn = view.querySelector('[data-lesson-print]');
  if (!btn) return () => {};
  const onPrint = () => {
    showLessonPrint(lesson);
    window.print();
  };
  btn.addEventListener('click', onPrint);
  return () => {
    btn.removeEventListener('click', onPrint);
    const el = document.getElementById('lesson-print-view');
    if (el) el.remove();
  };
}
