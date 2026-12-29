// Fretboard map and Find the note quiz data. Standard tuning, no capo.

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const FLAT_EQUIVALENTS = {
  'C#': 'D flat',
  'D#': 'E flat',
  'F#': 'G flat',
  'G#': 'A flat',
  'A#': 'B flat'
};
const NATURAL_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);

// Strings 6 (thick low E) to 1 (thin high e).
export const FRETBOARD_STRINGS = [
  { number: 6, openName: 'E', midi: 40, thin: false },
  { number: 5, openName: 'A', midi: 45, thin: false },
  { number: 4, openName: 'D', midi: 50, thin: false },
  { number: 3, openName: 'G', midi: 55, thin: false },
  { number: 2, openName: 'B', midi: 59, thin: false },
  { number: 1, openName: 'E', midi: 64, thin: true }
];

const STRING_BY_NUMBER = Object.fromEntries(FRETBOARD_STRINGS.map((item) => [item.number, item]));

export const FRET_QUIZ_TOTAL = 10;

export const FRET_QUIZ_RANGES = {
  easy: { id: 'easy', label: 'Easy · 0 to 5', short: 'Frets 0 to 5', maxFret: 5 },
  hard: { id: 'hard', label: 'Hard · 0 to 12', short: 'Frets 0 to 12', maxFret: 12 }
};

export const FRET_QUIZ_NOTES = {
  natural: { id: 'natural', label: 'Natural notes', short: 'Natural notes only' },
  all: { id: 'all', label: 'All 12 notes', short: 'All 12 notes' }
};

export function noteAt(stringNumber, fret) {
  const info = STRING_BY_NUMBER[Number(stringNumber)];
  if (!info) return null;
  const f = Math.max(0, Math.min(12, Math.round(Number(fret) || 0)));
  const midi = info.midi + f;
  const pc = ((midi % 12) + 12) % 12;
  return {
    string: info.number,
    openName: info.openName,
    fret: f,
    midi,
    pc,
    name: NOTE_NAMES[pc],
    flatName: FLAT_EQUIVALENTS[NOTE_NAMES[pc]] || '',
    natural: NATURAL_PCS.has(pc),
    frequency: 440 * (2 ** ((midi - 69) / 12))
  };
}

export function stringName(stringNumber) {
  const info = STRING_BY_NUMBER[Number(stringNumber)];
  if (!info) return '';
  return info.number === 1 ? 'e' : info.openName;
}

export function buildFretQuizRound({ string = 'all', range = 'easy', notes = 'natural', total = FRET_QUIZ_TOTAL, random = Math.random } = {}) {
  const rangeInfo = FRET_QUIZ_RANGES[range] || FRET_QUIZ_RANGES.easy;
  const maxFret = rangeInfo.maxFret;
  const naturalOnly = notes !== 'all';
  const namedString = string === 'all' ? null : Number(string);
  const allowedStrings = namedString && STRING_BY_NUMBER[namedString]
    ? [namedString]
    : [6, 5, 4, 3, 2, 1];
  const candidates = [];
  allowedStrings.forEach((stringNumber) => {
    for (let fret = 0; fret <= maxFret; fret += 1) {
      const note = noteAt(stringNumber, fret);
      if (!note) continue;
      if (naturalOnly && !note.natural) continue;
      candidates.push({ string: stringNumber, fret, note: note.name, midi: note.midi });
    }
  });
  const questions = [];
  if (!candidates.length) return questions;
  let lastName = '';
  for (let index = 0; index < total; index += 1) {
    let pick = candidates[0];
    let tries = 0;
    do {
      const roll = Number(random());
      const safeRoll = Number.isFinite(roll) ? Math.min(0.999999, Math.max(0, roll)) : 0;
      pick = candidates[Math.floor(safeRoll * candidates.length)] || candidates[0];
      tries += 1;
    } while (tries < 25 && candidates.length > 1 && pick.note === lastName);
    const prompt = namedString
      ? `Find ${pick.note} on string ${namedString}`
      : `Find ${pick.note}`;
    questions.push({
      note: pick.note,
      string: namedString,
      fret: pick.fret,
      midi: pick.midi,
      prompt,
      maxFret,
      range: rangeInfo.id,
      naturalOnly
    });
    lastName = pick.note;
  }
  return questions;
}

export function isQuizDotCorrect(question, stringNumber, fret, noteName) {
  if (!question) return false;
  if (noteName !== question.note) return false;
  if (question.string !== null && Number(stringNumber) !== Number(question.string)) return false;
  return Number(fret) <= Number(question.maxFret);
}
