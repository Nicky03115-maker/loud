// Small Song toolkit card used on every song page and in Practice mode.
// Links only open YouTube search results in a new tab. Nothing is embedded.

import { esc } from './ui.js';
import { icon } from './icons.js';
import { store } from './store.js';

const TUNING_BY_KEY = {
  standard: { label: 'standard', name: 'Standard' },
  eb: { label: 'Eb', name: 'Eb' },
  dropD: { label: 'Drop D', name: 'Drop D' },
  dStandard: { label: 'D standard', name: 'D standard' },
  dropC: { label: 'Drop C', name: 'Drop C' },
  dropCSharp: { label: 'Drop C#', name: 'Drop C#' },
  cSharp: { label: 'C# standard', name: 'C# standard' },
  dropB: { label: 'Drop B', name: 'Drop B' },
  dropBb: { label: 'Drop Bb', name: 'Drop Bb' },
  dropDb: { label: 'Drop Db', name: 'Drop Db' },
  dropA: { label: 'Drop A', name: 'Drop A' },
  openG: { label: 'open G', name: 'Open G' },
  dadgad: { label: 'DADGAD', name: 'DADGAD' }
};

const TUNING_NAME_TO_KEY = {
  Standard: 'standard',
  'Eb standard': 'eb',
  'Drop D': 'dropD',
  'D standard': 'dStandard',
  'Drop C': 'dropC',
  'Drop C#': 'dropCSharp',
  'C# standard': 'cSharp',
  'Drop B': 'dropB',
  'Drop Bb': 'dropBb',
  'Drop Db': 'dropDb',
  'Drop A': 'dropA'
};

// Tuning ids that exist in the app's tuner (see tuner-engine.js).
const TUNER_PRESETS = {
  eb: 'half-step-down',
  dropD: 'drop-d',
  dStandard: 'full-step-down',
  dropC: 'drop-c',
  openG: 'open-g',
  dadgad: 'dadgad'
};

const MATCH_HINTS = {
  eb: 'Tune down half a step to match.',
  dropD: 'Tune the thick string down to D to match.',
  dStandard: 'Tune down a whole step to match.',
  dropC: 'Tune down to Drop C to match.',
  openG: 'The tuner has an Open G preset if you want to try it.',
  dadgad: 'The tuner has a DADGAD preset if you want to try it.'
};

const RECORD_MATCH_HINTS = {
  eb: 'Tune down half a step to match the record.',
  dropD: 'Tune the thick string down to D to match the record.',
  dStandard: 'Tune down a whole step to match the record.',
  dropC: 'Tune down to Drop C to match the record.'
};

const NO_PRESET_HINT = 'The tuner has no preset for this, so open the tuner and tune by ear.';

function tuningInfo(key) {
  return TUNING_BY_KEY[key] || TUNING_BY_KEY.standard;
}

export function chartTuningKey(song) {
  if (song && song.tuneKey && TUNING_BY_KEY[song.tuneKey]) return song.tuneKey;
  const name = song && song.tuning && song.tuning.name;
  return (name && TUNING_NAME_TO_KEY[name]) || 'standard';
}

// Read the original recording tuning from the chart note. Every song also has a
// chart tuning: some charts use standard shapes and some are written in the
// original tuning (for example the Drop B starter songs).
function originalTuningFromNote(note, chartKey) {
  const text = String(note || '').trim();
  const asChart = () => ({ key: chartKey, label: tuningInfo(chartKey).label });
  if (!text) return asChart();

  if (/^Standard tuning/i.test(text)
    || /^Instrumental track/i.test(text)
    || /^Original is (?:a short single-note riff|accordion-led|a sound collage)/i.test(text)) {
    return { key: 'standard', label: 'standard' };
  }

  if (/Original is in D standard/i.test(text) && /tuned slightly flat/i.test(text)) {
    return { key: 'dStandard', label: 'D standard (tuned slightly flat)' };
  }
  if (/7-string guitar in A standard/i.test(text)
    || /7-string guitar in A D G C F A D/i.test(text)
    || /7-string tuning \(A D G C F A D\)/i.test(text)) {
    return { key: null, label: 'A standard (7-string)' };
  }
  if (/7-string(?: guitar)? in drop G#/i.test(text)) {
    return { key: null, label: 'Drop G# (7-string)' };
  }
  if (/7-string drop A/i.test(text)) {
    return { key: 'dropA', label: 'Drop A' };
  }
  if (/low 7-string tuning/i.test(text)) {
    return { key: null, label: 'a low 7-string tuning' };
  }
  if (/low 8-string tuning \(Drop Bb\)/i.test(text)) {
    return { key: null, label: 'Drop Bb (8-string)' };
  }
  if (/low 8-string tuning/i.test(text)) {
    return { key: null, label: 'a low 8-string tuning' };
  }
  if (/4-string baritone tuning/i.test(text)) {
    return { key: null, label: 'a 4-string baritone tuning' };
  }
  if (/custom low tuning/i.test(text)) {
    return { key: null, label: 'a custom low tuning' };
  }
  if (/low drop B string/i.test(text)) {
    return { key: null, label: 'a low drop B string', sentence: 'The record uses a low drop B string.' };
  }
  if (/low B tuning/i.test(text)) {
    return { key: null, label: 'a low B tuning' };
  }
  if (/low C# tuning/i.test(text)) {
    return { key: null, label: 'low C# tuning' };
  }
  if (/low tuning \(Drop C \/ Drop D\)/i.test(text)) {
    return {
      key: null,
      label: 'a low tuning (Drop C or Drop D)',
      sentence: 'The record uses a low tuning (Drop C or Drop D).',
      hint: 'Open the tuner and pick Drop C or Drop D to match.'
    };
  }
  if (/low tuning \(Eb or D standard\)/i.test(text)) {
    return {
      key: null,
      label: 'a low tuning (Eb or D standard)',
      sentence: 'The record uses a low tuning (Eb or D standard).',
      hint: 'Open the tuner and pick Eb or D standard to match.'
    };
  }
  if (/low drop tuning/i.test(text)) {
    return { key: null, label: 'a low drop tuning' };
  }
  if (/low tuning/i.test(text)) {
    return { key: null, label: 'a low tuning' };
  }
  if (/alternative tunings/i.test(text)) {
    return {
      key: null,
      label: 'alternative tunings',
      sentence: 'The record uses alternative tunings.',
      hint: 'No single preset fits. Open the tuner and tune by ear.'
    };
  }
  if (/DADGAD/i.test(text)) {
    return { key: 'dadgad', label: 'DADGAD' };
  }
  if (/open G/i.test(text)) {
    return { key: 'openG', label: 'open G' };
  }
  if (/open tuning \(D G D G B E\)/i.test(text)) {
    return { key: null, label: 'an open tuning (D G D G B E)' };
  }
  if (/open D/i.test(text)) {
    return { key: null, label: 'open D' };
  }
  if (/open C/i.test(text)) {
    return { key: null, label: 'open C' };
  }
  if (/open A/i.test(text)) {
    return { key: null, label: 'open A' };
  }
  if (/tuned slightly down/i.test(text)) {
    return {
      key: null,
      label: 'tuned slightly down (about a quarter step)',
      sentence: 'The record is tuned slightly down (about a quarter step).',
      hint: NO_PRESET_HINT
    };
  }
  if (/half a step|half step below|Eb standard|Eb tuning|Original uses Eb|\(Eb standard\)/i.test(text)) {
    return { key: 'eb', label: 'Eb' };
  }
  if (/Drop Bb/i.test(text)) {
    return { key: 'dropBb', label: 'Drop Bb' };
  }
  if (/Drop C#/i.test(text)) {
    return { key: 'dropCSharp', label: 'Drop C#' };
  }
  if (/Drop Db/i.test(text)) {
    return { key: 'dropDb', label: 'Drop Db' };
  }
  if (/Drop C/i.test(text)) {
    return { key: 'dropC', label: 'Drop C' };
  }
  if (/Drop D on some guitar parts/i.test(text)) {
    return {
      key: 'dropD',
      label: 'Drop D',
      sentence: 'The record uses Drop D on some guitar parts.'
    };
  }
  if (/Drop D/i.test(text)) {
    return { key: 'dropD', label: 'Drop D' };
  }
  if (/Drop B/i.test(text)) {
    return { key: 'dropB', label: 'Drop B' };
  }
  if (/Drop A/i.test(text)) {
    return { key: 'dropA', label: 'Drop A' };
  }
  if (/C standard/i.test(text)) {
    return { key: null, label: 'C standard' };
  }
  if (/D standard/i.test(text)) {
    return { key: 'dStandard', label: 'D standard' };
  }
  return asChart();
}

export function songToolkitInfo(song) {
  const title = String(song.title || '').trim();
  const artist = String(song.artist || '').trim();
  const query = `${title} ${artist}`.trim();
  const searchUrl = (term) => `https://www.youtube.com/results?search_query=${encodeURIComponent(term)}`;
  const chartKey = chartTuningKey(song);
  const chart = tuningInfo(chartKey);
  const original = originalTuningFromNote(song.chartNote, chartKey);
  const isStandardChart = chartKey === 'standard';
  const isStandardRecord = original.key === 'standard' && isStandardChart;
  const recordName = original.label;

  let tuningLine;
  let preset = '';

  if (isStandardChart && isStandardRecord) {
    tuningLine = 'This chart uses standard tuning shapes. The record is also in standard tuning. No need to retune.';
  } else if (isStandardChart) {
    const record = original.sentence || `The record is in ${recordName}.`;
    preset = TUNER_PRESETS[original.key] || '';
    const hint = preset ? MATCH_HINTS[original.key] : (original.hint || NO_PRESET_HINT);
    tuningLine = `This chart uses standard tuning shapes. ${record} ${hint}`;
  } else {
    const chartName = chart.name;
    preset = TUNER_PRESETS[chartKey] || '';
    const sameTuning = original.key === chartKey || (!original.key && recordName.toLowerCase() === chart.label.toLowerCase());
    if (sameTuning) {
      if (preset) {
        tuningLine = `This chart uses ${chartName} tuning. ${RECORD_MATCH_HINTS[chartKey]}`;
      } else {
        tuningLine = `This chart uses ${chartName} tuning. Tune to ${chartName} to match the record. ${NO_PRESET_HINT}`;
      }
    } else {
      const record = original.sentence || `The record is in ${recordName}.`;
      const extra = preset
        ? `Tune to ${chartName} for this chart.`
        : `Tune to ${chartName} for this chart. ${NO_PRESET_HINT}`;
      tuningLine = `This chart uses ${chartName} tuning. ${record} ${extra}`;
    }
  }

  return {
    title,
    artist,
    links: [
      {
        id: 'backing',
        label: 'Backing track on YouTube',
        icon: 'play',
        href: searchUrl(`${query} backing track`)
      },
      {
        id: 'lesson',
        label: 'Guitar lesson on YouTube',
        icon: 'learn',
        href: searchUrl(`${query} guitar lesson`)
      },
      {
        id: 'hear',
        label: 'Hear the song on YouTube',
        icon: 'songs',
        href: searchUrl(query)
      }
    ],
    tuningLine,
    tunerPreset: preset
  };
}

function capoText(song) {
  if (!song.capo) return 'No capo';
  const fret = String(song.capo).match(/Put a capo on fret (\d+)/i);
  if (fret) return `fret ${fret[1]}`;
  if (/no capo/i.test(song.capo)) return 'No capo';
  return String(song.capo);
}

function formatBars(bars) {
  const clean = (Array.isArray(bars) ? bars : [])
    .map((bar) => (Array.isArray(bar) ? bar : [bar]).map((name) => String(name || '').trim()).filter(Boolean));
  return clean;
}

function appendSection(lines, name, repeat, bars) {
  lines.push(`${String(name || 'Section').trim()} (x${Number(repeat) > 0 ? Number(repeat) : 1})`);
  const cleanBars = formatBars(bars);
  if (!cleanBars.length) {
    lines.push('(no chords)');
  } else {
    for (let i = 0; i < cleanBars.length; i += 4) {
      const cells = cleanBars.slice(i, i + 4).map((bar) => (bar.length ? bar.join(' ') : '-'));
      lines.push(`| ${cells.join(' | ')} |`);
    }
  }
  lines.push('');
}

export function chartText(song) {
  const tuning = song.tuning || {};
  const tuningNotes = tuning.notes ? ` (${tuning.notes})` : '';
  const lines = [
    String(song.title || '').trim(),
    `Artist: ${String(song.artist || '').trim()}`,
    `Key: ${song.key ? String(song.key).trim() : 'Not listed'}`,
    `Capo: ${capoText(song)}`,
    `Tuning: ${tuning.name || 'Standard'}${tuningNotes}`,
    ''
  ];
  const sections = Array.isArray(song.sections) && song.sections.length ? song.sections : null;
  if (sections) {
    sections.forEach((section) => appendSection(lines, section.name, section.repeat, section.bars));
  } else {
    appendSection(lines, 'Chart', 1, song.progression || []);
  }
  return `${lines.join('\n').trimEnd()}\n`;
}

// Count chord changes between one bar and the next in a chart section.
// A bar's last chord carries to the next bar's first chord. Empty bars are skipped.
function sectionBarChangeCount(section) {
  const bars = (Array.isArray(section && section.bars) ? section.bars : [])
    .map((bar) => (Array.isArray(bar) ? bar : [bar]).map((name) => String(name || '').trim()).filter(Boolean))
    .filter((bar) => bar.length);
  let changes = 0;
  let previousLast = '';
  bars.forEach((bar, index) => {
    if (index > 0 && previousLast !== bar[0]) changes += 1;
    previousLast = bar[bar.length - 1];
  });
  return { changes, barCount: bars.length };
}

export function hardestPartFor(song) {
  const sections = Array.isArray(song && song.sections) ? song.sections : [];
  if (!sections.length) return { even: true, name: '', changes: 0, sections: [] };
  const counts = sections.map((section, index) => {
    const rawName = String((section && section.name) || '').trim();
    const { changes } = sectionBarChangeCount(section);
    return { index, name: rawName || `Section ${index + 1}`, changes };
  });
  if (counts.length === 1) return { even: true, name: '', changes: counts[0].changes, sections: counts };
  const same = counts.every((item) => item.changes === counts[0].changes);
  if (same) return { even: true, name: '', changes: counts[0].changes, sections: counts };
  let best = counts[0];
  counts.forEach((item) => {
    if (item.changes > best.changes) best = item;
  });
  return { even: false, name: best.name, changes: best.changes, sections: counts };
}

export function hardestPartLineFor(song) {
  const picked = hardestPartFor(song);
  if (picked.even) return 'Hardest part: the whole song has an even chord count.';
  const unit = picked.changes === 1 ? 'chord change' : 'chord changes';
  return `Hardest part: ${picked.name}. It has ${picked.changes} ${unit}.`;
}

export function songToolkitMarkup(song, options = {}) {
  const info = songToolkitInfo(song);
  const headingId = options.headingId || 'song-toolkit-title';
  const linkMarkup = info.links.map((link) => `
    <a class="song-toolkit-btn" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer" data-toolkit-link="${esc(link.id)}">
      <span class="song-toolkit-btn-icon" aria-hidden="true">${icon(link.icon)}</span>
      <span class="song-toolkit-btn-label">${esc(link.label)}</span>
      <span class="song-toolkit-arrow" aria-hidden="true">${icon('arrowUpRight')}</span>
    </a>`).join('');
  const presetAttr = info.tunerPreset ? ` data-tuner-preset="${esc(info.tunerPreset)}"` : '';
  return `
    <section class="sheet song-toolkit" data-song-toolkit aria-labelledby="${esc(headingId)}">
      <div class="song-toolkit-head">
        <h2 id="${esc(headingId)}">Song toolkit</h2>
        <span class="song-toolkit-badge">Links open YouTube</span>
      </div>
      <div class="song-toolkit-grid">
        ${linkMarkup}
        <button type="button" class="song-toolkit-btn song-toolkit-copy" data-toolkit-copy>
          <span class="song-toolkit-btn-icon" aria-hidden="true">${icon('grid')}</span>
          <span class="song-toolkit-btn-label">Copy chord chart</span>
          <span class="song-toolkit-arrow" aria-hidden="true">${icon('arrowRight')}</span>
        </button>
      </div>
      <p class="song-toolkit-status" data-toolkit-status role="status" aria-live="polite"></p>
      <div class="song-toolkit-tune">
        <p class="song-toolkit-tuning" data-toolkit-tuning>${esc(info.tuningLine)}</p>
        <a class="btn btn-secondary song-toolkit-tuner" href="#/tools/tuner" data-toolkit-tuner${presetAttr}>Open tuner ${icon('arrowRight')}</a>
      </div>
      <p class="song-toolkit-note">No audio or video is embedded in this app. Search links open YouTube in a new tab.</p>
    </section>`;
}

async function copyPlainText(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to a selected text box below.
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.left = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, area.value.length);
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export function bindSongToolkit(view, song) {
  const card = view.querySelector('[data-song-toolkit]');
  if (!card) return () => {};
  const copyBtn = card.querySelector('[data-toolkit-copy]');
  const statusEl = card.querySelector('[data-toolkit-status]');
  const tunerLink = card.querySelector('[data-toolkit-tuner]');
  let statusTimer = 0;

  const setStatus = (message, isError = false) => {
    if (!statusEl) return;
    window.clearTimeout(statusTimer);
    statusEl.textContent = message;
    statusEl.classList.toggle('is-error', isError);
    if (message) {
      statusTimer = window.setTimeout(() => {
        statusEl.textContent = '';
        statusEl.classList.remove('is-error');
      }, 3200);
    }
  };

  const onCopy = async () => {
    if (!copyBtn) return;
    copyBtn.disabled = true;
    const ok = await copyPlainText(chartText(song));
    copyBtn.disabled = false;
    if (ok) {
      setStatus('Copied');
    } else {
      setStatus('Could not copy. Select the chart and copy it by hand.', true);
    }
  };

  const onTuner = () => {
    if (!tunerLink) return;
    const preset = tunerLink.dataset.tunerPreset;
    if (!preset) return;
    try {
      if (store.getTunerTuning() !== preset) store.setTunerTuning(preset);
    } catch {
      // The tuner page still opens if saving the preset fails.
    }
  };

  copyBtn?.addEventListener('click', onCopy);
  tunerLink?.addEventListener('click', onTuner);

  return () => {
    window.clearTimeout(statusTimer);
    copyBtn?.removeEventListener('click', onCopy);
    tunerLink?.removeEventListener('click', onTuner);
  };
}
