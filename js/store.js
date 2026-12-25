// Saves lesson progress, the metronome tempo and your gear in the browser on this phone.
// No account, no server, no tracking.

const PROGRESS_KEY = 'loud.progress.v1';
const METRONOME_KEY = 'loud.metronome.v1';
const GEAR_KEY = 'loud.gear.v1';
const LEFT_HANDED_KEY = 'loud.leftHanded.v1';
const MIC_INTRO_KEY = 'loud.micIntro.v1';
const SOUND_KEY = 'loud.sound.v1';
const DRUM_BEAT_KEY = 'loud.drumBeat.v1';
const TUNER_CALIBRATION_KEY = 'loud.tunerCalibration.v1';
const TUNER_AUTO_KEY = 'loud.tunerCalibrationAuto.v1';
const TUNER_RANGE_KEY = 'loud.tunerInTuneRange.v1';
const CHORD_CALIBRATION_KEY = 'loud.chordCalibration.v1';
const CHORDS_KEY = 'loud.songChords.v1';
const TUNER_TUNING_KEY = 'loud.tunerTuning.v1';
const CHORD_MARKS_KEY = 'loud.chordLibraryMarks.v1';
const CHORD_SHAPE_KEY = 'loud.chordShape.v1';
const CHORD_SHAPE_FILTER_FIELD = '__chordFilter';
const SONG_MARKS_KEY = 'loud.songMarks.v1';
const SETLIST_KEY = 'loud.setlist.v1';
export const DEFAULT_SETLIST_NAME = 'My set';
const OPENED_KEY = 'loud.songOpened.v1';
const SECTION_MARKS_KEY = 'loud.sectionMarks.v1';
const SONG_PRACTICE_KEY = 'loud.songPractice.v1';
const KNOWN_CHORDS_KEY = 'loud.knownChords.v1';
const RIFF_COURSE_KEY = 'loud.riffCourse.v1';
const CHORD_TRAINER_KEY = 'loud.chordTrainer.v1';
const CHORD_CHANGES_KEY = 'loud.chordChanges.v1';
const CHORD_QUIZ_KEY = 'loud.chordQuiz.v1';
const FRET_QUIZ_KEY = 'loud.fretQuiz.v1';
const EAR_TRAINING_KEY = 'loud.earTraining.v1';
export const EAR_TRAINING_DEFAULTS = { choices: 4, pool: 'known' };
const EAR_TRAINING_CHOICES = [3, 4, 6];
const EAR_TRAINING_POOLS = ['known', 'marked', 'all'];
const CHORD_EAR_KEY = 'loud.chordEar.v1';
const RHYTHM_TAP_KEY = 'loud.rhythmTap.v1';
const LOOK_KEY = 'loud.look.v1';
const BIG_CHORDS_KEY = 'loud.bigChords.v1';
const KEEP_AWAKE_KEY = 'loud.keepAwake.v1';
const TUNING_IDS = ['standard', 'drop-d', 'half-step-down', 'full-step-down', 'dadgad', 'open-g', 'drop-c'];
const OLD_WORDS_CHORDS_KEYS = ['loud.songWordsChords.v1', 'loud.songWordsChords.v2'];
const TUNER_STRING_NUMBERS = ['1', '2', '3', '4', '5', '6'];
const EMPTY_PROGRESS = { done: {}, skipped: {}, updatedAt: 0 };
export const TUNER_IN_TUNE_DEFAULT = 5;
export const TUNER_IN_TUNE_MIN = 2;
export const TUNER_IN_TUNE_MAX = 15;
export const CHORD_CALIBRATION_DEFAULTS = { tolerance: 38, centsShift: 0 };
const CHORD_TOLERANCE_MIN = 10;
const CHORD_TOLERANCE_MAX = 80;
const CHORD_SHIFT_MIN = -50;
const CHORD_SHIFT_MAX = 50;

export const DEFAULT_GEAR = {
  guitar: 'Ashthorpe C86 cutaway acoustic-electric (blue)',
  amp: 'Lekato mini guitar amp'
};
export const LOOK_THEMES = [
  { id: 'dark', name: 'Dark', note: 'The original dark look with orange accents.' },
  { id: 'hot', name: 'Hot orange', note: 'Hot orange and black. Loud and warm.' },
  { id: 'blue', name: 'Blue', note: 'Cool blue and black. Calm and clear.' },
  { id: 'contrast', name: 'High contrast', note: 'Bright white with black text. Easy to read.' }
];
// Color packs are all free and ready to use in Me.
export const PACK_THEMES = [
  { id: 'toxic', name: 'Toxic green', note: 'Neon green and black. Bright and loud.' },
  { id: 'sunset', name: 'Sunset purple', note: 'Purple and pink stage glow.' },
  { id: 'ocean', name: 'Ocean teal', note: 'Deep sea teal and bright aqua.' },
  { id: 'gold', name: 'Royal gold', note: 'Black and gold stage lights.' },
  { id: 'red', name: 'Red', note: 'Classic red on deep black.' },
  { id: 'crimson', name: 'Crimson', note: 'Deep crimson and midnight.' },
  { id: 'pink', name: 'Pink', note: 'Bright pink and plum.' },
  { id: 'magenta', name: 'Magenta', note: 'Loud magenta and dark violet.' },
  { id: 'purple', name: 'Purple', note: 'Royal purple and night.' },
  { id: 'violet', name: 'Violet', note: 'Soft violet and deep indigo.' },
  { id: 'indigo', name: 'Indigo', note: 'Indigo blue and midnight.' },
  { id: 'sky', name: 'Sky blue', note: 'Light sky blue and deep blue.' },
  { id: 'cyan', name: 'Cyan', note: 'Bright cyan and deep teal.' },
  { id: 'teal', name: 'Teal', note: 'Sea teal and dark water.' },
  { id: 'mint', name: 'Mint', note: 'Fresh mint and forest shade.' },
  { id: 'green', name: 'Green', note: 'Strong green and dark moss.' },
  { id: 'lime', name: 'Lime', note: 'Electric lime and deep green.' },
  { id: 'yellow', name: 'Yellow', note: 'Sunny yellow and warm black.' },
  { id: 'amber', name: 'Warm amber', note: 'Warm amber and dark brown.' },
  { id: 'orange', name: 'Orange', note: 'Bright orange and burnt black.' },
  { id: 'redorange', name: 'Red-orange', note: 'Hot red-orange and dark ember.' },
  { id: 'charcoal', name: 'Charcoal', note: 'Charcoal grey with bright white accents.' },
  { id: 'purplegold', name: 'Purple + gold', note: 'Two-tone purple with warm gold.', duo: true },
  { id: 'blueorange', name: 'Blue + orange', note: 'Two-tone blue with sunset orange.', duo: true },
  { id: 'greenblack', name: 'Green + black', note: 'Neon green on pure black.', duo: true },
  { id: 'redblack', name: 'Red + black', note: 'Hot red on pure black.', duo: true },
  { id: 'pinkcyan', name: 'Pink + cyan', note: 'Two-tone pink with bright cyan.', duo: true },
  { id: 'light', name: 'Light gray', note: 'Soft white and light gray with strong dark text.' },
];
const ALL_LOOK_THEMES = [...LOOK_THEMES, ...PACK_THEMES];
const CORE_THEME_IDS = new Set(LOOK_THEMES.map((item) => item.id));
const LEGACY_PACK_IDS = new Set(['toxic', 'sunset', 'ocean', 'gold']);
export const BIG_TEXT_SCALE = 1.12;
export const CHORD_TEXT_SIZES = ['small', 'medium', 'large'];

function read(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function gearText(value) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, 80) : '';
}

function gearNote(value, max = 140) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, max) : '';
}

function readLeftHanded() {
  const saved = read(LEFT_HANDED_KEY);
  // Nicky is left-handed, so left-handed mode starts on.
  return saved && typeof saved.leftHanded === 'boolean' ? saved.leftHanded : true;
}

function readSoundOn() {
  const saved = read(SOUND_KEY);
  return saved && typeof saved.soundOn === 'boolean' ? saved.soundOn : true;
}

function cleanMetronomeSignature(value) {
  return value === '4/4' || value === '3/4' || value === '2/4' || value === '6/8' ? value : '4/4';
}

function cleanMetronomeBeats(value, timeSignature) {
  const number = Number(value);
  if (number === 2 || number === 3 || number === 4 || number === 6) return number;
  if (timeSignature === '2/4') return 2;
  if (timeSignature === '3/4') return 3;
  if (timeSignature === '6/8') return 6;
  return 4;
}

function metronomeSignatureForBeats(beats) {
  if (beats === 2) return '2/4';
  if (beats === 3) return '3/4';
  if (beats === 6) return '6/8';
  return '4/4';
}

function cleanMetronomeAccent(value) {
  return typeof value === 'boolean' ? value : true;
}

function cleanMetronomeSubdivision(value) {
  return value === true;
}

function cleanMetronomeRhythm(value, legacySubdivision = false) {
  if (value === 'quarter' || value === 'eighth' || value === 'triplet') return value;
  if (value === 'eighth-notes') return 'eighth';
  if (value === 'eighth-note-triplets' || value === 'triplets') return 'triplet';
  return legacySubdivision === true ? 'eighth' : 'quarter';
}

function cleanMetronomeVolume(value) {
  if (value === null || value === undefined || value === '') return 100;
  const number = Number(value);
  if (!Number.isFinite(number)) return 100;
  return Math.min(100, Math.max(0, Math.round(number)));
}

function cleanMetronomeSound(value) {
  if (value === 'wood' || value === 'drum') return value;
  return 'plain';
}

function cleanMetronomeCountInBars(value) {
  const number = Math.round(Number(value));
  return number === 1 ? 1 : 0;
}

function cleanProgressionTrainer(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const id = typeof value.id === 'string' ? value.id.trim() : '';
  if (!/^[a-z0-9-]{1,40}$/.test(id)) return null;
  const rawBpm = Number(value.bpm);
  const bpm = Number.isFinite(rawBpm)
    ? Math.min(120, Math.max(50, Math.round(rawBpm / 5) * 5))
    : 70;
  const beatsPerChord = Number(value.beatsPerChord) === 2 ? 2 : 4;
  return { id, bpm, beatsPerChord };
}

function cleanStrumPattern(value) {
  if (typeof value !== 'string') return '';
  const id = value.trim();
  return /^[a-z0-9-]{1,40}$/.test(id) ? id : '';
}

function readMetronomeSettings() {
  const saved = read(METRONOME_KEY);
  const source = saved && typeof saved === 'object' ? saved : {};
  const rawBpm = Number(source.bpm);
  const bpm = Number.isFinite(rawBpm) ? Math.min(220, Math.max(40, Math.round(rawBpm))) : 100;
  let beatsPerBar = 4;
  const rawBeats = Number(source.beatsPerBar);
  if (rawBeats === 2 || rawBeats === 3 || rawBeats === 4 || rawBeats === 6) beatsPerBar = rawBeats;
  else if (source.timeSignature === '2/4') beatsPerBar = 2;
  else if (source.timeSignature === '3/4') beatsPerBar = 3;
  else if (source.timeSignature === '6/8') beatsPerBar = 6;
  const rawAccent = source.accentFirstBeat !== undefined ? source.accentFirstBeat : source.accent;
  const progression = cleanProgressionTrainer(source.progression);
  const strumPattern = cleanStrumPattern(source.strumPattern);
  const rhythm = cleanMetronomeRhythm(source.rhythm, source.subdivision === true);
  const settings = {
    bpm,
    timeSignature: metronomeSignatureForBeats(beatsPerBar),
    beatsPerBar,
    accentFirstBeat: cleanMetronomeAccent(rawAccent),
    subdivision: rhythm !== 'quarter',
    rhythm,
    volume: cleanMetronomeVolume(source.volume),
    sound: cleanMetronomeSound(source.sound),
    countInBars: cleanMetronomeCountInBars(source.countInBars)
  };
  if (progression) settings.progression = progression;
  if (strumPattern) settings.strumPattern = strumPattern;
  return settings;
}

function writeMetronomeSettings(settings) {
  const source = settings && typeof settings === 'object' ? settings : {};
  const rawBpm = Number(source.bpm);
  const bpm = Number.isFinite(rawBpm) ? Math.min(220, Math.max(40, Math.round(rawBpm))) : 100;
  const beatsPerBar = cleanMetronomeBeats(source.beatsPerBar, source.timeSignature);
  const rawAccent = source.accentFirstBeat !== undefined ? source.accentFirstBeat : source.accent;
  const progression = cleanProgressionTrainer(source.progression);
  const strumPattern = cleanStrumPattern(source.strumPattern);
  const rhythm = cleanMetronomeRhythm(source.rhythm, source.subdivision === true);
  const payload = {
    bpm,
    timeSignature: metronomeSignatureForBeats(beatsPerBar),
    beatsPerBar,
    accentFirstBeat: cleanMetronomeAccent(rawAccent),
    subdivision: rhythm !== 'quarter',
    rhythm,
    volume: cleanMetronomeVolume(source.volume),
    sound: cleanMetronomeSound(source.sound),
    countInBars: cleanMetronomeCountInBars(source.countInBars)
  };
  if (progression) payload.progression = progression;
  if (strumPattern) payload.strumPattern = strumPattern;
  return write(METRONOME_KEY, payload);
}

function readDrumBeatOn() {
  const saved = read(DRUM_BEAT_KEY);
  if (typeof saved === 'boolean') return saved;
  if (saved && typeof saved === 'object') {
    if (typeof saved.drumBeatOn === 'boolean') return saved.drumBeatOn;
    if (typeof saved.on === 'boolean') return saved.on;
  }
  return false;
}

function readKeepAwake() {
  const saved = read(KEEP_AWAKE_KEY);
  return Boolean(saved && saved.keepAwake === true);
}

function readTunerTuning() {
  const saved = read(TUNER_TUNING_KEY);
  return saved && TUNING_IDS.includes(saved.id) ? saved.id : 'standard';
}

function cleanMarkMap(value, maxLength = 40) {
  const out = {};
  if (!value || typeof value !== 'object') return out;
  for (const [id, on] of Object.entries(value)) {
    if (typeof id === 'string' && id.length > 0 && id.length <= maxLength && on) out[id] = true;
  }
  return out;
}

function readChordMarks() {
  const saved = read(CHORD_MARKS_KEY);
  return {
    learned: cleanMarkMap(saved && saved.learned),
    starred: cleanMarkMap(saved && saved.starred)
  };
}

function cleanChordShapeMap(value) {
  const out = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [name, shapeId] of Object.entries(value)) {
    if (typeof name !== 'string') continue;
    if (name === CHORD_SHAPE_FILTER_FIELD) continue;
    const chordName = name.trim();
    if (!chordName || chordName.length > 24) continue;
    if (typeof shapeId !== 'string') continue;
    const fingeringId = shapeId.trim();
    if (!fingeringId || fingeringId.length > 40) continue;
    out[chordName] = fingeringId;
  }
  return out;
}

function cleanChordShapeFilter(value) {
  return value === 'three' || value === 'two' || value === 'easy' ? value : 'all';
}

function readChordShapeState() {
  const saved = read(CHORD_SHAPE_KEY);
  return {
    shapes: cleanChordShapeMap(saved),
    filter: cleanChordShapeFilter(saved && typeof saved === 'object' ? saved[CHORD_SHAPE_FILTER_FIELD] : '')
  };
}

function readChordShapes() {
  return readChordShapeState().shapes;
}

function readChordShapeFilter() {
  return readChordShapeState().filter;
}

function writeChordShapeState() {
  const shapes = cleanChordShapeMap(chordShapes);
  const hasShapes = Object.keys(shapes).length > 0;
  if (!hasShapes && chordShapeFilter === 'all') {
    try {
      window.localStorage.removeItem(CHORD_SHAPE_KEY);
      return true;
    } catch {
      return false;
    }
  }
  const data = { ...shapes };
  if (chordShapeFilter !== 'all') data[CHORD_SHAPE_FILTER_FIELD] = chordShapeFilter;
  return write(CHORD_SHAPE_KEY, data);
}

function readSongMarks() {
  const saved = read(SONG_MARKS_KEY);
  return {
    favourites: cleanMarkMap(saved && saved.favourites, 160),
    learned: cleanMarkMap(saved && saved.learned, 160)
  };
}

function readOpened() {
  return cleanMarkMap(read(OPENED_KEY), 160);
}

function readSectionMarks() {
  return cleanMarkMap(read(SECTION_MARKS_KEY), 160);
}

function cleanPlayAlongSpeed(value, fallback = 100) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return fallback;
  return Math.min(100, Math.max(50, Math.round(number / 5) * 5));
}

function cleanSongPlayAlong(value) {
  const out = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [songId, raw] of Object.entries(value)) {
    if (typeof songId !== 'string' || !songId || songId.length > 120) continue;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
    const entry = {
      speed: cleanPlayAlongSpeed(raw.speed, 100),
      countIn: raw.countIn !== false,
      loopCountIn: raw.loopCountIn === true
    };
    if (raw.speedRamp === true) entry.speedRamp = true;
    if (raw.followChords === false) entry.followChords = false;
    out[songId] = entry;
  }
  return out;
}

function cleanSongPractice(value) {
  const out = { songs: {}, steps: {}, playAlong: {}, easyVersion: {}, updatedAt: 0 };
  if (!value || typeof value !== 'object') return out;
  const wrapped = value.songs && typeof value.songs === 'object' && !Array.isArray(value.songs);
  const source = wrapped ? value.songs : value;
  for (const [songId, sections] of Object.entries(source)) {
    if (typeof songId !== 'string' || !songId || songId.length > 80) continue;
    if (!sections || typeof sections !== 'object' || Array.isArray(sections)) continue;
    const done = {};
    for (const [name, stamp] of Object.entries(sections)) {
      if (typeof name !== 'string' || !name || name.length > 120) continue;
      const number = Number(stamp);
      done[name] = Number.isFinite(number) && number > 0 ? number : true;
    }
    if (Object.keys(done).length) out.songs[songId] = done;
  }
  const stepSource = wrapped && value.steps && typeof value.steps === 'object' && !Array.isArray(value.steps) ? value.steps : {};
  for (const [songId, steps] of Object.entries(stepSource)) {
    if (typeof songId !== 'string' || !songId || songId.length > 120) continue;
    if (!steps || typeof steps !== 'object' || Array.isArray(steps)) continue;
    const done = {};
    for (const step of [1, 2, 3]) {
      const stamp = steps[String(step)];
      if (stamp === undefined) continue;
      const number = Number(stamp);
      done[String(step)] = Number.isFinite(number) && number > 0 ? number : true;
    }
    if (Object.keys(done).length) out.steps[songId] = done;
  }
  out.playAlong = cleanSongPlayAlong(wrapped ? value.playAlong : null);
  const easySource = wrapped && value.easyVersion && typeof value.easyVersion === 'object' && !Array.isArray(value.easyVersion) ? value.easyVersion : {};
  for (const [songId, on] of Object.entries(easySource)) {
    if (typeof songId !== 'string' || !songId || songId.length > 120) continue;
    if (on === true) out.easyVersion[songId] = true;
  }
  const updated = Number(value.updatedAt);
  out.updatedAt = Number.isFinite(updated) ? updated : 0;
  return out;
}

function readSongPractice() {
  return cleanSongPractice(read(SONG_PRACTICE_KEY));
}

function cleanKnownChords(value) {
  const source = Array.isArray(value) ? value : (value && Array.isArray(value.chords) ? value.chords : []);
  const out = [];
  for (const raw of source) {
    const name = typeof raw === 'string' ? raw.trim() : '';
    if (!name || name.length > 16 || out.includes(name)) continue;
    out.push(name);
    if (out.length >= 80) break;
  }
  return out;
}

function readKnownChords() {
  return cleanKnownChords(read(KNOWN_CHORDS_KEY));
}

function readRiffCourse() {
  const saved = read(RIFF_COURSE_KEY);
  return {
    passed: cleanMarkMap(saved && saved.passed, 80),
    mic: cleanMarkMap(saved && saved.mic, 80)
  };
}

function cleanChordTrainer(value) {
  const out = { rounds: 0, best: {}, updatedAt: 0 };
  if (!value || typeof value !== 'object') return out;
  const rounds = Number(value.rounds);
  out.rounds = Number.isFinite(rounds) ? Math.max(0, Math.min(99999, Math.floor(rounds))) : 0;
  const updatedAt = Number(value.updatedAt);
  out.updatedAt = Number.isFinite(updatedAt) ? updatedAt : 0;
  if (value.best && typeof value.best === 'object') {
    for (const [key, score] of Object.entries(value.best)) {
      if (typeof key !== 'string' || !key.includes('|') || key.length > 64) continue;
      const number = Number(score);
      if (Number.isFinite(number) && number > 0) out.best[key] = Math.min(9999, Math.floor(number));
    }
  }
  return out;
}

function readChordTrainer() {
  return cleanChordTrainer(read(CHORD_TRAINER_KEY));
}

function cleanChordPairName(value) {
  const name = typeof value === 'string' ? value.trim() : '';
  return /^[A-Za-z0-9#]{1,12}$/.test(name) ? name : '';
}

function cleanChordChanges(value) {
  const out = { rounds: 0, best: {}, history: [], lastPair: null, updatedAt: 0 };
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  const rounds = Number(value.rounds);
  out.rounds = Number.isFinite(rounds) ? Math.max(0, Math.min(99999, Math.floor(rounds))) : 0;
  const updatedAt = Number(value.updatedAt);
  out.updatedAt = Number.isFinite(updatedAt) ? updatedAt : 0;
  if (value.lastPair && typeof value.lastPair === 'object' && !Array.isArray(value.lastPair)) {
    const a = cleanChordPairName(value.lastPair.a);
    const b = cleanChordPairName(value.lastPair.b);
    if (a && b && a !== b) out.lastPair = { a, b };
  }
  if (value.best && typeof value.best === 'object' && !Array.isArray(value.best)) {
    for (const [key, score] of Object.entries(value.best)) {
      if (typeof key !== 'string' || !/^[a-z0-9-]{1,24}$/.test(key)) continue;
      const number = Number(score);
      if (Number.isFinite(number) && number > 0) out.best[key] = Math.min(999, Math.floor(number));
    }
  }
  if (Array.isArray(value.history)) {
    for (const item of value.history) {
      if (out.history.length >= 10) break;
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
      const pairId = String(item.pairId || '').trim().toLowerCase();
      if (!/^[a-z0-9-]{1,24}$/.test(pairId)) continue;
      const count = Number(item.count);
      const at = Number(item.at);
      if (!Number.isFinite(count) || !Number.isFinite(at) || at <= 0) continue;
      const a = cleanChordPairName(item.a);
      const b = cleanChordPairName(item.b);
      const entry = {
        pairId,
        count: Math.max(0, Math.min(999, Math.floor(count))),
        at: Math.min(Number.MAX_SAFE_INTEGER, Math.floor(at))
      };
      if (a && b && a !== b) {
        entry.a = a;
        entry.b = b;
      }
      out.history.push(entry);
    }
  }
  return out;
}

function readChordChanges() {
  return cleanChordChanges(read(CHORD_CHANGES_KEY));
}

function cleanChordQuiz(value) {
  const out = { best: 0, rounds: 0, perfects: 0, updatedAt: 0 };
  if (!value || typeof value !== 'object') return out;
  const best = Number(value.best);
  out.best = Number.isFinite(best) ? Math.max(0, Math.min(10, Math.floor(best))) : 0;
  const rounds = Number(value.rounds);
  out.rounds = Number.isFinite(rounds) ? Math.max(0, Math.min(99999, Math.floor(rounds))) : 0;
  const perfects = Number(value.perfects);
  out.perfects = Number.isFinite(perfects) ? Math.max(0, Math.min(99999, Math.floor(perfects))) : 0;
  const updatedAt = Number(value.updatedAt);
  out.updatedAt = Number.isFinite(updatedAt) ? updatedAt : 0;
  return out;
}

function readChordQuiz() {
  return cleanChordQuiz(read(CHORD_QUIZ_KEY));
}

function cleanFretQuiz(value) {
  const out = { best: 0, rounds: 0, updatedAt: 0 };
  if (!value || typeof value !== 'object') return out;
  const best = Number(value.best);
  out.best = Number.isFinite(best) ? Math.max(0, Math.min(10, Math.floor(best))) : 0;
  const rounds = Number(value.rounds);
  out.rounds = Number.isFinite(rounds) ? Math.max(0, Math.min(99999, Math.floor(rounds))) : 0;
  const updatedAt = Number(value.updatedAt);
  out.updatedAt = Number.isFinite(updatedAt) ? updatedAt : 0;
  return out;
}

function readFretQuiz() {
  return cleanFretQuiz(read(FRET_QUIZ_KEY));
}

function cleanEarEntry(raw, max) {
  const entry = raw && typeof raw === 'object' ? raw : {};
  const best = Number(entry.best);
  const rounds = Number(entry.rounds);
  const perfects = Number(entry.perfects);
  const updatedAt = Number(entry.updatedAt);
  return {
    best: Number.isFinite(best) ? Math.max(0, Math.min(max, Math.floor(best))) : 0,
    rounds: Number.isFinite(rounds) ? Math.max(0, Math.min(99999, Math.floor(rounds))) : 0,
    perfects: Number.isFinite(perfects) ? Math.max(0, Math.min(99999, Math.floor(perfects))) : 0,
    updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0
  };
}

function cleanEarTraining(value) {
  const raw = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const choices = Number(raw.choices);
  const pool = typeof raw.pool === 'string' ? raw.pool : '';
  const out = {
    choices: EAR_TRAINING_CHOICES.includes(choices) ? choices : EAR_TRAINING_DEFAULTS.choices,
    pool: EAR_TRAINING_POOLS.includes(pool) ? pool : EAR_TRAINING_DEFAULTS.pool
  };
  // Keep older saved best scores so existing goals still read them.
  if (raw.higher && typeof raw.higher === 'object') out.higher = cleanEarEntry(raw.higher, 12);
  if (raw.chord && typeof raw.chord === 'object') out.chord = cleanEarEntry(raw.chord, 10);
  return out;
}

function readEarTraining() {
  return cleanEarTraining(read(EAR_TRAINING_KEY));
}

function earTrainingStored() {
  const out = { choices: earTraining.choices, pool: earTraining.pool };
  if (earTraining.higher) out.higher = { ...earTraining.higher };
  if (earTraining.chord) out.chord = { ...earTraining.chord };
  return out;
}

function cleanChordEar(value) {
  const ids = ['1', '2', '3', '4', '5'];
  const empty = () => ({ best: 0, rounds: 0, updatedAt: 0 });
  const out = { levels: {} };
  ids.forEach((id) => { out.levels[id] = empty(); });
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  const source = value.levels && typeof value.levels === 'object' && !Array.isArray(value.levels)
    ? value.levels
    : {};
  ids.forEach((id) => {
    const raw = source[id] && typeof source[id] === 'object' && !Array.isArray(source[id]) ? source[id] : {};
    const best = Number(raw.best);
    const rounds = Number(raw.rounds);
    const updatedAt = Number(raw.updatedAt);
    out.levels[id] = {
      best: Number.isFinite(best) ? Math.max(0, Math.min(10, Math.floor(best))) : 0,
      rounds: Number.isFinite(rounds) ? Math.max(0, Math.min(99999, Math.floor(rounds))) : 0,
      updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0
    };
  });
  return out;
}

function readChordEar() {
  return cleanChordEar(read(CHORD_EAR_KEY));
}

function cleanRhythmTap(value) {
  const out = { rounds: 0, best: {} };
  if (!value || typeof value !== 'object') return out;
  const rounds = Number(value.rounds);
  out.rounds = Number.isFinite(rounds) ? Math.max(0, Math.min(99999, Math.floor(rounds))) : 0;
  const savedBest = value.best && typeof value.best === 'object' ? value.best : {};
  Object.entries(savedBest).slice(0, 300).forEach(([key, raw]) => {
    if (!/^[a-z0-9-]{1,40}\|(?:[5-9]\d|1[01]\d|120)$/.test(key)) return;
    if (!raw || typeof raw !== 'object') return;
    const accuracy = Number(raw.accuracy);
    const onTime = Number(raw.onTime);
    const total = Number(raw.total);
    const updatedAt = Number(raw.updatedAt);
    if (!Number.isFinite(accuracy) || !Number.isFinite(onTime) || !Number.isFinite(total)) return;
    out.best[key] = {
      accuracy: Math.max(0, Math.min(100, Math.round(accuracy))),
      onTime: Math.max(0, Math.min(10000, Math.floor(onTime))),
      total: Math.max(0, Math.min(10000, Math.floor(total))),
      updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0
    };
  });
  return out;
}

function readRhythmTap() {
  return cleanRhythmTap(read(RHYTHM_TAP_KEY));
}

function readLook() {
  const saved = read(LOOK_KEY);
  const theme = saved && ALL_LOOK_THEMES.some((item) => item.id === saved.theme) ? saved.theme : 'dark';
  const chordTextSize = saved && CHORD_TEXT_SIZES.includes(saved.chordTextSize) ? saved.chordTextSize : 'medium';
  return { theme, bigText: Boolean(saved && saved.bigText), chordTextSize };
}

function readBigChords() {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(BIG_CHORDS_KEY);
    return raw === 'on' || raw === '"on"';
  } catch {
    return false;
  }
}

function writeBigChords(on) {
  try {
    window.localStorage.setItem(BIG_CHORDS_KEY, on ? 'on' : 'off');
    return true;
  } catch {
    return false;
  }
}

function clampCents(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return 0;
  return Math.max(-50, Math.min(50, number));
}

function readTunerCalibration() {
  const saved = read(TUNER_CALIBRATION_KEY);
  const out = {};
  for (const number of TUNER_STRING_NUMBERS) {
    out[number] = saved && typeof saved === 'object' ? clampCents(saved[number]) : 0;
  }
  return out;
}

function readTunerAuto() {
  const saved = read(TUNER_AUTO_KEY);
  const out = {};
  for (const number of TUNER_STRING_NUMBERS) {
    out[number] = Boolean(saved && typeof saved === 'object' && saved[number]);
  }
  return out;
}

function readTunerInTuneRange() {
  const saved = read(TUNER_RANGE_KEY);
  const value = saved && Number(saved.cents);
  if (!Number.isFinite(value)) return TUNER_IN_TUNE_DEFAULT;
  return Math.max(TUNER_IN_TUNE_MIN, Math.min(TUNER_IN_TUNE_MAX, Math.round(value)));
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.min(max, Math.round(number)));
}

function cleanChromaProfile(value) {
  if (!Array.isArray(value) || value.length !== 12) return null;
  const profile = value.map((item) => {
    const number = Number(item);
    return Number.isFinite(number) && number > 0 ? number : 0;
  });
  const max = Math.max(...profile);
  if (!(max > 0)) return null;
  return profile.map((item) => Math.round((item / max) * 10000) / 10000);
}

function cleanChordEntry(value) {
  const entry = {
    auto: null,
    tolerance: CHORD_CALIBRATION_DEFAULTS.tolerance,
    centsShift: CHORD_CALIBRATION_DEFAULTS.centsShift
  };
  if (!value || typeof value !== 'object') return entry;
  if (value.auto && typeof value.auto === 'object') {
    const profile = cleanChromaProfile(value.auto.profile);
    if (profile) {
      const pcs = Array.isArray(value.auto.pcs)
        ? value.auto.pcs.map(Number).filter((pc) => Number.isInteger(pc) && pc >= 0 && pc < 12)
        : [];
      const heard = Array.isArray(value.auto.heard)
        ? value.auto.heard.filter((name) => typeof name === 'string').slice(0, 12)
        : [];
      entry.auto = {
        profile,
        pcs: [...new Set(pcs)],
        heard,
        updatedAt: Number.isFinite(Number(value.auto.updatedAt)) ? Number(value.auto.updatedAt) : 0
      };
    }
  }
  entry.tolerance = clampNumber(value.tolerance, CHORD_TOLERANCE_MIN, CHORD_TOLERANCE_MAX, CHORD_CALIBRATION_DEFAULTS.tolerance);
  entry.centsShift = clampNumber(value.centsShift, CHORD_SHIFT_MIN, CHORD_SHIFT_MAX, CHORD_CALIBRATION_DEFAULTS.centsShift);
  return entry;
}

function readChordCalibration() {
  const saved = read(CHORD_CALIBRATION_KEY);
  const out = {};
  if (saved && typeof saved === 'object' && saved.chords && typeof saved.chords === 'object') {
    for (const [name, entry] of Object.entries(saved.chords)) {
      if (typeof name === 'string' && name.length > 0 && name.length <= 24) {
        out[name] = cleanChordEntry(entry);
      }
    }
  }
  return out;
}

function copyChordEntry(entry) {
  if (!entry) return { auto: null, tolerance: CHORD_CALIBRATION_DEFAULTS.tolerance, centsShift: CHORD_CALIBRATION_DEFAULTS.centsShift };
  return {
    auto: entry.auto
      ? {
          profile: entry.auto.profile.slice(),
          pcs: entry.auto.pcs.slice(),
          heard: entry.auto.heard.slice(),
          updatedAt: entry.auto.updatedAt
        }
      : null,
    tolerance: entry.tolerance,
    centsShift: entry.centsShift
  };
}

function announceTunerCalibration(detail) {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
  try {
    window.dispatchEvent(new CustomEvent('loud:tuner-calibration', { detail }));
  } catch {
    // An old browser may not have CustomEvent. The tuner still reads the saved values.
  }
}

function announceChordCalibration(detail) {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
  try {
    window.dispatchEvent(new CustomEvent('loud:chord-calibration', { detail }));
  } catch {
    // An old browser may not have CustomEvent. Chord listening still reads the saved values.
  }
}

function removeOldStorageKeys() {
  try {
    OLD_WORDS_CHORDS_KEYS.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Storage can be off on an old browser. Nothing else needs it.
  }
}

function cleanChordSettings(value) {
  return {
    chords: value && typeof value.chords === 'boolean' ? value.chords : true
  };
}

function readChordSettings() {
  removeOldStorageKeys();
  const saved = read(CHORDS_KEY);
  const out = { default: cleanChordSettings(saved && saved.default), songs: {} };
  if (saved && saved.songs && typeof saved.songs === 'object') {
    for (const [id, entry] of Object.entries(saved.songs)) {
      if (typeof id === 'string' && id.length > 0 && id.length <= 80 && entry && typeof entry === 'object') {
        out.songs[id] = cleanChordSettings(entry);
      }
    }
  }
  return out;
}

function chordsFor(songId) {
  const id = String(songId || '');
  const override = chordSettings.songs[id];
  return {
    chords: override ? override.chords : chordSettings.default.chords
  };
}

function cleanProgress(value) {
  const done = {};
  const skipped = {};
  if (value && value.done && typeof value.done === 'object') {
    for (const [id, stamp] of Object.entries(value.done)) {
      if (typeof id === 'string' && id.length < 80) {
        done[id] = typeof stamp === 'number' ? stamp : Date.now();
      }
    }
  }
  if (value && value.skipped && typeof value.skipped === 'object') {
    for (const [id, stamp] of Object.entries(value.skipped)) {
      if (typeof id === 'string' && id.length < 80) {
        skipped[id] = typeof stamp === 'number' ? stamp : Date.now();
      }
    }
  }
  return {
    done,
    skipped,
    updatedAt: value && typeof value.updatedAt === 'number' ? value.updatedAt : 0
  };
}

function cleanSetlistName(value) {
  const name = typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, 40) : '';
  return name || DEFAULT_SETLIST_NAME;
}

function cleanSetlistSongs(value) {
  const source = Array.isArray(value) ? value : [];
  const out = [];
  for (const raw of source) {
    const id = typeof raw === 'string' ? raw.trim() : '';
    if (!id || id.length > 160 || out.includes(id)) continue;
    out.push(id);
    if (out.length >= 200) break;
  }
  return out;
}

function cleanSetlistPractice(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const done = cleanSetlistSongs(value.done);
  const skipped = cleanSetlistSongs(value.skipped).filter((id) => !done.includes(id));
  const currentId = typeof value.currentId === 'string' ? value.currentId.trim() : '';
  if (currentId.length > 160) return null;
  const status = value.status === 'done' ? 'done' : 'active';
  if (!currentId && status !== 'done') return null;
  return { status, currentId, done, skipped };
}

function copySetlistPractice(practice) {
  if (!practice) return null;
  return {
    status: practice.status,
    currentId: practice.currentId,
    done: practice.done.slice(),
    skipped: practice.skipped.slice()
  };
}

function setlistPayload() {
  const out = { name: setlist.name, songs: setlist.songs.slice() };
  const practice = copySetlistPractice(setlist.practice);
  if (practice) out.practice = practice;
  return out;
}

function saveSetlist() {
  return write(SETLIST_KEY, setlistPayload());
}

function readSetlist() {
  const saved = read(SETLIST_KEY);
  if (Array.isArray(saved)) return { name: DEFAULT_SETLIST_NAME, songs: cleanSetlistSongs(saved), practice: null };
  if (typeof saved === 'string') return { name: cleanSetlistName(saved), songs: [], practice: null };
  const songs = cleanSetlistSongs(saved && saved.songs);
  let practice = cleanSetlistPractice(saved && saved.practice);
  if (!songs.length) practice = null;
  else if (practice && practice.status === 'active' && !songs.includes(practice.currentId)) practice.currentId = songs[0];
  return {
    name: cleanSetlistName(saved && saved.name),
    songs,
    practice
  };
}

let progress = cleanProgress(read(PROGRESS_KEY));
let leftHanded = readLeftHanded();
let soundOn = readSoundOn();
let drumBeatOn = readDrumBeatOn();
let tunerCalibration = readTunerCalibration();
let tunerAuto = readTunerAuto();
let tunerInTuneRange = readTunerInTuneRange();
let tunerTuning = readTunerTuning();
let chordCalibration = readChordCalibration();
let chordSettings = readChordSettings();
let chordMarks = readChordMarks();
let chordShapes = readChordShapes();
let chordShapeFilter = readChordShapeFilter();
let songMarks = readSongMarks();
let setlist = readSetlist();
let opened = readOpened();
let sectionMarks = readSectionMarks();
let songPractice = readSongPractice();
let knownChords = readKnownChords();
let riffCourse = readRiffCourse();
let chordTrainer = readChordTrainer();
let chordChanges = readChordChanges();
let chordQuiz = readChordQuiz();
let fretQuiz = readFretQuiz();
let earTraining = readEarTraining();
let chordEar = readChordEar();
let rhythmTap = readRhythmTap();
let look = readLook();
let bigChords = readBigChords();
let keepAwake = readKeepAwake();

function applyLook() {
  if (typeof document === 'undefined' || !document.documentElement) return;
  const root = document.documentElement;
  root.dataset.theme = look.theme;
  root.dataset.themeKind = CORE_THEME_IDS.has(look.theme) ? 'core' : LEGACY_PACK_IDS.has(look.theme) ? 'shop' : 'new';
  root.dataset.bigText = look.bigText ? 'on' : 'off';
  root.dataset.chordText = look.chordTextSize;
  root.style.colorScheme = look.theme === 'contrast' || look.theme === 'light' ? 'light' : 'dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const colors = {
    dark: '#09090c',
    hot: '#0b0402',
    blue: '#040915',
    contrast: '#ffffff',
    toxic: '#07110b',
    sunset: '#120817',
    ocean: '#031212',
    gold: '#0d0b05',
    red: '#080404',
    crimson: '#080405',
    pink: '#080406',
    magenta: '#080407',
    purple: '#060408',
    violet: '#050408',
    indigo: '#040408',
    sky: '#040608',
    cyan: '#040708',
    teal: '#040807',
    mint: '#040706',
    green: '#040705',
    lime: '#060704',
    yellow: '#070704',
    amber: '#070604',
    orange: '#080504',
    redorange: '#080504',
    charcoal: '#0a0b0d',
    purplegold: '#060407',
    blueorange: '#040607',
    greenblack: '#020302',
    redblack: '#040202',
    pinkcyan: '#070406',
    light: '#f3f4f6'
    };
    meta.setAttribute('content', colors[look.theme] || colors.dark);
  }
}

function persist() {
  progress.updatedAt = Date.now();
  return write(PROGRESS_KEY, progress);
}

export const store = {
  isDone(lessonId) {
    return Boolean(progress.done[lessonId]);
  },

  markDone(lessonId) {
    progress.done[lessonId] = Date.now();
    return persist();
  },

  unmarkDone(lessonId) {
    delete progress.done[lessonId];
    return persist();
  },

  resetProgress() {
    progress = { done: {}, skipped: {}, updatedAt: Date.now() };
    return write(PROGRESS_KEY, progress);
  },

  isSkipped(lessonId, stepIndex) {
    return Boolean(progress.skipped[`${lessonId}:${stepIndex}`]);
  },

  skipStep(lessonId, stepIndex) {
    progress.skipped[`${lessonId}:${stepIndex}`] = Date.now();
    return persist();
  },

  unskipStep(lessonId, stepIndex) {
    delete progress.skipped[`${lessonId}:${stepIndex}`];
    return persist();
  },

  skippedSteps(lessonId) {
    const prefix = `${lessonId}:`;
    return Object.keys(progress.skipped)
      .filter((key) => key.startsWith(prefix))
      .map((key) => Number(key.slice(prefix.length)))
      .filter((index) => Number.isInteger(index) && index >= 0);
  },

  getMetronomeSettings() {
    return readMetronomeSettings();
  },

  setMetronomeSettings(patch) {
    const current = readMetronomeSettings();
    const incoming = patch && typeof patch === 'object' ? patch : {};
    const merged = { ...current, ...incoming };
    if (incoming.beatsPerBar === undefined && incoming.timeSignature !== undefined) {
      merged.beatsPerBar = cleanMetronomeBeats(undefined, cleanMetronomeSignature(incoming.timeSignature));
    }
    if (incoming.beatsPerBar !== undefined) {
      merged.beatsPerBar = cleanMetronomeBeats(incoming.beatsPerBar, incoming.timeSignature);
    }
    if (incoming.rhythm !== undefined) {
      merged.rhythm = cleanMetronomeRhythm(incoming.rhythm, incoming.subdivision === true);
      merged.subdivision = merged.rhythm !== 'quarter';
    } else if (incoming.subdivision !== undefined) {
      merged.rhythm = cleanMetronomeRhythm(undefined, incoming.subdivision === true);
      merged.subdivision = merged.rhythm !== 'quarter';
    }
    merged.timeSignature = metronomeSignatureForBeats(merged.beatsPerBar);
    return writeMetronomeSettings(merged);
  },

  getMetronomeBpm() {
    return readMetronomeSettings().bpm;
  },

  setMetronomeBpm(bpm) {
    const current = readMetronomeSettings();
    return writeMetronomeSettings({ ...current, bpm });
  },

  getMetronomeTimeSignature() {
    return readMetronomeSettings().timeSignature;
  },

  setMetronomeTimeSignature(signature) {
    const current = readMetronomeSettings();
    const nextSignature = cleanMetronomeSignature(signature);
    return writeMetronomeSettings({
      ...current,
      timeSignature: nextSignature,
      beatsPerBar: cleanMetronomeBeats(undefined, nextSignature)
    });
  },

  setMetronomeBeatsPerBar(beats) {
    const current = readMetronomeSettings();
    const nextBeats = cleanMetronomeBeats(beats, current.timeSignature);
    return writeMetronomeSettings({
      ...current,
      beatsPerBar: nextBeats,
      timeSignature: metronomeSignatureForBeats(nextBeats)
    });
  },

  setMetronomeAccent(on) {
    const current = readMetronomeSettings();
    return writeMetronomeSettings({ ...current, accentFirstBeat: cleanMetronomeAccent(on) });
  },

  setMetronomeSubdivision(on) {
    const current = readMetronomeSettings();
    const rhythm = cleanMetronomeSubdivision(on) ? 'eighth' : 'quarter';
    return writeMetronomeSettings({ ...current, rhythm, subdivision: rhythm !== 'quarter' });
  },

  getMetronomeRhythm() {
    return readMetronomeSettings().rhythm;
  },

  setMetronomeRhythm(rhythm) {
    const current = readMetronomeSettings();
    const nextRhythm = cleanMetronomeRhythm(rhythm, false);
    return writeMetronomeSettings({ ...current, rhythm: nextRhythm, subdivision: nextRhythm !== 'quarter' });
  },

  setMetronomeVolume(volume) {
    const current = readMetronomeSettings();
    return writeMetronomeSettings({ ...current, volume: cleanMetronomeVolume(volume) });
  },

  getMetronomeSound() {
    return readMetronomeSettings().sound;
  },

  setMetronomeSound(sound) {
    const current = readMetronomeSettings();
    return writeMetronomeSettings({ ...current, sound: cleanMetronomeSound(sound) });
  },

  getMetronomeCountInBars() {
    return readMetronomeSettings().countInBars;
  },

  setMetronomeCountInBars(bars) {
    const current = readMetronomeSettings();
    return writeMetronomeSettings({ ...current, countInBars: cleanMetronomeCountInBars(bars) });
  },

  getStrumTrainerSettings() {
    const settings = readMetronomeSettings();
    return { bpm: settings.bpm, strumPattern: settings.strumPattern || '' };
  },

  setStrumTrainerSettings(settings) {
    const current = readMetronomeSettings();
    const source = settings && typeof settings === 'object' ? settings : {};
    const next = { ...current };
    if (source.strumPattern !== undefined) next.strumPattern = cleanStrumPattern(source.strumPattern);
    if (source.bpm !== undefined) next.bpm = source.bpm;
    return writeMetronomeSettings(next);
  },

  getProgressionTrainerSettings() {
    return readMetronomeSettings().progression || null;
  },

  setProgressionTrainerSettings(settings) {
    const current = readMetronomeSettings();
    const source = settings && typeof settings === 'object' ? settings : {};
    const merged = { ...(current.progression || {}), ...source };
    const progression = cleanProgressionTrainer(merged);
    if (!progression) return readMetronomeSettings();
    return writeMetronomeSettings({ ...current, progression });
  },

  getGear() {
    const saved = read(GEAR_KEY);
    if (!saved || typeof saved !== 'object') return { ...DEFAULT_GEAR, nickname: '', note: '' };
    return {
      guitar: gearText(saved.guitar),
      amp: gearText(saved.amp),
      nickname: gearNote(saved.nickname, 28),
      note: gearNote(saved.note, 140)
    };
  },

  setGear(gear) {
    const value = gear && typeof gear === 'object' ? gear : {};
    return write(GEAR_KEY, {
      guitar: gearText(value.guitar),
      amp: gearText(value.amp),
      nickname: gearNote(value.nickname, 28),
      note: gearNote(value.note, 140)
    });
  },

  setGearNote(nickname, note) {
    const saved = read(GEAR_KEY);
    const base = saved && typeof saved === 'object' ? saved : {};
    return write(GEAR_KEY, {
      guitar: gearText(base.guitar !== undefined ? base.guitar : DEFAULT_GEAR.guitar),
      amp: gearText(base.amp !== undefined ? base.amp : DEFAULT_GEAR.amp),
      nickname: gearNote(nickname, 28),
      note: gearNote(note, 140)
    });
  },

  getLeftHanded() {
    return leftHanded;
  },

  setLeftHanded(on) {
    leftHanded = Boolean(on);
    const result = write(LEFT_HANDED_KEY, { leftHanded });
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      try { window.dispatchEvent(new CustomEvent('loud:left-handed', { detail: { leftHanded } })); } catch { /* optional paint refresh */ }
    }
    return result;
  },

  getSoundOn() {
    return soundOn;
  },

  setSoundOn(on) {
    soundOn = Boolean(on);
    return write(SOUND_KEY, { soundOn });
  },

  getKeepAwake() {
    return keepAwake;
  },

  setKeepAwake(on) {
    keepAwake = Boolean(on);
    return write(KEEP_AWAKE_KEY, { keepAwake });
  },

  getDrumBeatOn() {
    return drumBeatOn;
  },

  setDrumBeatOn(on) {
    drumBeatOn = Boolean(on);
    return write(DRUM_BEAT_KEY, { drumBeatOn });
  },

  getMicIntroSeen() {
    const saved = read(MIC_INTRO_KEY);
    return Boolean(saved && saved.seen);
  },

  setMicIntroSeen() {
    return write(MIC_INTRO_KEY, { seen: true });
  },

  getTunerCalibration() {
    return { ...tunerCalibration };
  },

  getTunerOffset(stringNumber) {
    return tunerCalibration[String(stringNumber)] || 0;
  },

  isTunerAutoSaved(stringNumber) {
    return Boolean(tunerAuto[String(stringNumber)]);
  },

  getTunerTuning() {
    return tunerTuning;
  },

  setTunerTuning(id) {
    const next = TUNING_IDS.includes(String(id)) ? String(id) : 'standard';
    tunerTuning = next;
    return write(TUNER_TUNING_KEY, { id: next });
  },

  getTunerInTuneRange() {
    return tunerInTuneRange;
  },

  setTunerInTuneRange(cents) {
    tunerInTuneRange = clampNumber(cents, TUNER_IN_TUNE_MIN, TUNER_IN_TUNE_MAX, TUNER_IN_TUNE_DEFAULT);
    const saved = write(TUNER_RANGE_KEY, { cents: tunerInTuneRange });
    announceTunerCalibration({ inTuneRange: tunerInTuneRange });
    return saved;
  },

  setTunerOffset(stringNumber, cents, options = {}) {
    const key = String(stringNumber);
    if (!TUNER_STRING_NUMBERS.includes(key)) return false;
    tunerCalibration[key] = clampCents(cents);
    if (options && options.auto) {
      tunerAuto[key] = true;
      write(TUNER_AUTO_KEY, tunerAuto);
    }
    const saved = write(TUNER_CALIBRATION_KEY, tunerCalibration);
    announceTunerCalibration({ stringNumber: Number(key), cents: tunerCalibration[key], auto: Boolean(options && options.auto) });
    return saved;
  },

  resetTunerCalibration() {
    for (const number of TUNER_STRING_NUMBERS) {
      tunerCalibration[number] = 0;
      tunerAuto[number] = false;
    }
    tunerInTuneRange = TUNER_IN_TUNE_DEFAULT;
    write(TUNER_AUTO_KEY, tunerAuto);
    write(TUNER_RANGE_KEY, { cents: tunerInTuneRange });
    const saved = write(TUNER_CALIBRATION_KEY, tunerCalibration);
    announceTunerCalibration({ reset: true, inTuneRange: tunerInTuneRange });
    return saved;
  },

  getChordMarks() {
    return { learned: { ...chordMarks.learned }, starred: { ...chordMarks.starred } };
  },

  isChordMarked(id, kind) {
    const mapName = kind === 'starred' ? 'starred' : 'learned';
    return Boolean(chordMarks[mapName][String(id)]);
  },

  setChordMarked(id, kind, on) {
    const name = String(id || '');
    const mapName = kind === 'starred' ? 'starred' : 'learned';
    if (!name || name.length > 40) return false;
    if (on) chordMarks[mapName][name] = true;
    else delete chordMarks[mapName][name];
    return write(CHORD_MARKS_KEY, chordMarks);
  },

  getChordShapes() {
    return cleanChordShapeMap(chordShapes);
  },

  getChordShapeFilter() {
    return cleanChordShapeFilter(chordShapeFilter);
  },

  setChordShapeFilter(filter) {
    const next = cleanChordShapeFilter(filter);
    if (next === chordShapeFilter) return true;
    chordShapeFilter = next;
    return writeChordShapeState();
  },

  getChordShape(name) {
    return chordShapes[String(name || '').trim()] || '';
  },

  setChordShape(name, shapeId) {
    const chordName = String(name || '').trim();
    const fingeringId = String(shapeId || '').trim();
    if (!chordName || chordName.length > 24 || !fingeringId || fingeringId.length > 40) return false;
    chordShapes = { ...chordShapes, [chordName]: fingeringId };
    return writeChordShapeState();
  },

  clearChordShape(name) {
    const chordName = String(name || '').trim();
    if (!chordName) return false;
    const next = { ...chordShapes };
    delete next[chordName];
    chordShapes = next;
    return writeChordShapeState();
  },

  getSongMarks() {
    return {
      favourites: { ...songMarks.favourites },
      learned: { ...songMarks.learned }
    };
  },

  isSongMarked(id, kind) {
    const mapName = kind === 'learned' ? 'learned' : 'favourites';
    return Boolean(songMarks[mapName][String(id)]);
  },

  setSongMarked(id, kind, on) {
    const name = String(id || '');
    const mapName = kind === 'learned' ? 'learned' : 'favourites';
    if (!name || name.length > 160) return false;
    if (on) songMarks[mapName][name] = true;
    else delete songMarks[mapName][name];
    return write(SONG_MARKS_KEY, songMarks);
  },

  getSetlist() {
    return { name: setlist.name, songs: setlist.songs.slice() };
  },

  getSetlistPractice() {
    return copySetlistPractice(setlist.practice);
  },

  setSetlistName(name) {
    setlist = { name: cleanSetlistName(name), songs: setlist.songs.slice(), practice: copySetlistPractice(setlist.practice) };
    return saveSetlist();
  },

  isInSetlist(id) {
    return Boolean(id) && setlist.songs.includes(String(id));
  },

  addToSetlist(id) {
    const name = String(id || '').trim();
    if (!name || name.length > 160) return false;
    if (!setlist.songs.includes(name)) {
      setlist = {
        name: setlist.name,
        songs: setlist.songs.concat(name).slice(0, 200),
        practice: copySetlistPractice(setlist.practice)
      };
    }
    return saveSetlist();
  },

  removeFromSetlist(id) {
    const name = String(id || '');
    const index = setlist.songs.indexOf(name);
    if (index < 0) return true;
    const songs = setlist.songs.filter((item) => item !== name);
    let practice = copySetlistPractice(setlist.practice);
    if (practice) {
      const done = practice.done.filter((item) => item !== name);
      const skipped = practice.skipped.filter((item) => item !== name);
      let currentId = practice.currentId;
      if (!songs.length) practice = null;
      else {
        if (currentId === name) currentId = songs[index] || songs[index - 1] || '';
        if (practice.status === 'active' && !currentId) currentId = songs[0];
        practice = { status: practice.status, currentId, done, skipped };
      }
    }
    setlist = { name: setlist.name, songs, practice };
    return saveSetlist();
  },

  clearSetlist() {
    setlist = { name: setlist.name, songs: [], practice: null };
    return saveSetlist();
  },

  moveSetlistSong(id, delta) {
    const name = String(id || '');
    const index = setlist.songs.indexOf(name);
    const step = Number(delta) < 0 ? -1 : 1;
    if (index < 0) return false;
    const target = index + step;
    if (target < 0 || target >= setlist.songs.length) return false;
    const songs = setlist.songs.slice();
    [songs[index], songs[target]] = [songs[target], songs[index]];
    setlist = { name: setlist.name, songs, practice: copySetlistPractice(setlist.practice) };
    return saveSetlist();
  },

  startSetlistPractice(songId) {
    const id = String(songId || '').trim();
    if (!id || id.length > 160 || !setlist.songs.includes(id)) return false;
    setlist = {
      name: setlist.name,
      songs: setlist.songs.slice(),
      practice: { status: 'active', currentId: id, done: [], skipped: [] }
    };
    return saveSetlist();
  },

  ensureSetlistPractice(songId) {
    const id = String(songId || '').trim();
    if (!id || id.length > 160 || !setlist.songs.includes(id)) return false;
    const current = copySetlistPractice(setlist.practice);
    if (!current || current.status !== 'active') {
      setlist = {
        name: setlist.name,
        songs: setlist.songs.slice(),
        practice: { status: 'active', currentId: id, done: [], skipped: [] }
      };
      return saveSetlist();
    }
    if (current.currentId === id) return true;
    setlist = {
      name: setlist.name,
      songs: setlist.songs.slice(),
      practice: { ...current, currentId: id }
    };
    return saveSetlist();
  },

  advanceSetlistPractice(songId, outcome, nextId) {
    const id = String(songId || '').trim();
    if (!id || id.length > 160) return false;
    const current = setlist.practice && setlist.practice.status === 'active'
      ? copySetlistPractice(setlist.practice)
      : { done: [], skipped: [] };
    const done = current.done.filter((item) => item !== id);
    const skipped = current.skipped.filter((item) => item !== id);
    if (outcome === 'done') done.push(id);
    else skipped.push(id);
    const cleanDone = cleanSetlistSongs(done);
    const cleanSkipped = cleanSetlistSongs(skipped).filter((item) => !cleanDone.includes(item));
    const next = typeof nextId === 'string' ? nextId.trim() : '';
    setlist = {
      name: setlist.name,
      songs: setlist.songs.slice(),
      practice: {
        status: next ? 'active' : 'done',
        currentId: next,
        done: cleanDone,
        skipped: cleanSkipped
      }
    };
    return saveSetlist();
  },

  clearSetlistPractice() {
    if (!setlist.practice) return true;
    setlist = { name: setlist.name, songs: setlist.songs.slice(), practice: null };
    return saveSetlist();
  },

  isSongOpened(id) {
    return Boolean(opened[String(id)]);
  },

  markSongOpened(id) {
    const name = String(id || '');
    if (!name || name.length > 160) return false;
    if (opened[name]) return true;
    opened[name] = true;
    return write(OPENED_KEY, opened);
  },

  getLook() {
    return { ...look };
  },

  getTheme() {
    return look.theme;
  },

  setTheme(theme) {
    if (!ALL_LOOK_THEMES.some((item) => item.id === theme)) return false;
    look = { ...look, theme };
    applyLook();
    return write(LOOK_KEY, look);
  },

  getBigText() {
    return look.bigText;
  },

  setBigText(on) {
    look = { ...look, bigText: Boolean(on) };
    applyLook();
    return write(LOOK_KEY, look);
  },

  getChordTextSize() {
    return look.chordTextSize;
  },

  setChordTextSize(size) {
    if (!CHORD_TEXT_SIZES.includes(size)) return false;
    look = { ...look, chordTextSize: size };
    applyLook();
    return write(LOOK_KEY, look);
  },

  getBigChords() {
    return bigChords;
  },

  setBigChords(on) {
    bigChords = Boolean(on);
    return writeBigChords(bigChords);
  },

  applyLookSettings() {
    applyLook();
  },

  isRiffPassed(riffId) {
    return Boolean(riffCourse.passed[String(riffId)]);
  },

  markRiffPassed(riffId) {
    const id = String(riffId || '');
    if (!id || id.length > 80) return false;
    riffCourse.passed[id] = Date.now();
    return write(RIFF_COURSE_KEY, riffCourse);
  },

  unmarkRiffPassed(riffId) {
    delete riffCourse.passed[String(riffId)];
    return write(RIFF_COURSE_KEY, riffCourse);
  },

  isRiffMicDone(riffId) {
    return Boolean(riffCourse.mic[String(riffId)]);
  },

  markRiffMicDone(riffId) {
    const id = String(riffId || '');
    if (!id || id.length > 80) return false;
    riffCourse.mic[id] = true;
    return write(RIFF_COURSE_KEY, riffCourse);
  },

  getChordTrainer() {
    return {
      rounds: chordTrainer.rounds,
      best: { ...chordTrainer.best },
      updatedAt: chordTrainer.updatedAt
    };
  },

  recordChordTrainerRound(chordA, chordB, score) {
    const nameA = String(chordA || '').trim().slice(0, 24);
    const nameB = String(chordB || '').trim().slice(0, 24);
    if (!nameA || !nameB) {
      return { saved: false, rounds: chordTrainer.rounds, pairKey: '', score: 0, previousBest: 0, best: 0, newBest: false };
    }
    const key = [nameA, nameB].sort().join('|');
    const previousBest = chordTrainer.best[key] || 0;
    const value = Math.max(0, Math.min(9999, Math.round(Number(score) || 0)));
    const newBest = value > previousBest;
    chordTrainer.rounds = Math.min(99999, chordTrainer.rounds + 1);
    if (newBest) chordTrainer.best[key] = value;
    chordTrainer.updatedAt = Date.now();
    const saved = write(CHORD_TRAINER_KEY, chordTrainer);
    return {
      saved,
      rounds: chordTrainer.rounds,
      pairKey: key,
      score: value,
      previousBest,
      best: chordTrainer.best[key] || previousBest,
      newBest
    };
  },

  getChordChanges() {
    return {
      rounds: chordChanges.rounds,
      best: { ...chordChanges.best },
      history: chordChanges.history.map((entry) => ({ ...entry })),
      lastPair: chordChanges.lastPair ? { ...chordChanges.lastPair } : null,
      updatedAt: chordChanges.updatedAt
    };
  },

  setChordChangesLastPair(a, b) {
    const nameA = cleanChordPairName(a);
    const nameB = cleanChordPairName(b);
    if (!nameA || !nameB || nameA === nameB) {
      return { saved: false, lastPair: chordChanges.lastPair ? { ...chordChanges.lastPair } : null };
    }
    chordChanges.lastPair = { a: nameA, b: nameB };
    chordChanges.updatedAt = Date.now();
    const saved = write(CHORD_CHANGES_KEY, chordChanges);
    return { saved, lastPair: { ...chordChanges.lastPair } };
  },

  recordChordChangesRound(pairId, score, pair) {
    const id = String(pairId || '').trim().toLowerCase().slice(0, 24);
    if (!id || !/^[a-z0-9-]+$/.test(id)) {
      return {
        saved: false,
        pairId: '',
        score: 0,
        previousBest: 0,
        best: 0,
        newBest: false,
        rounds: chordChanges.rounds,
        lastPair: chordChanges.lastPair ? { ...chordChanges.lastPair } : null,
        history: chordChanges.history.map((entry) => ({ ...entry }))
      };
    }
    const value = Math.max(0, Math.min(999, Math.round(Number(score) || 0)));
    const previousBest = chordChanges.best[id] || 0;
    const newBest = value > previousBest;
    const now = Date.now();
    const pairA = cleanChordPairName(pair && pair.a);
    const pairB = cleanChordPairName(pair && pair.b);
    const hasPair = Boolean(pairA && pairB && pairA !== pairB);
    chordChanges.rounds = Math.min(99999, chordChanges.rounds + 1);
    if (newBest) chordChanges.best[id] = value;
    if (hasPair) chordChanges.lastPair = { a: pairA, b: pairB };
    const entry = { pairId: id, count: value, at: now };
    if (hasPair) {
      entry.a = pairA;
      entry.b = pairB;
    }
    chordChanges.history = [entry, ...chordChanges.history].slice(0, 10);
    chordChanges.updatedAt = now;
    const saved = write(CHORD_CHANGES_KEY, chordChanges);
    return {
      saved,
      pairId: id,
      score: value,
      previousBest,
      best: chordChanges.best[id] || previousBest,
      newBest,
      rounds: chordChanges.rounds,
      lastPair: chordChanges.lastPair ? { ...chordChanges.lastPair } : null,
      history: chordChanges.history.map((row) => ({ ...row }))
    };
  },

  clearChordChanges() {
    const lastPair = chordChanges.lastPair ? { ...chordChanges.lastPair } : null;
    chordChanges = { rounds: 0, best: {}, history: [], lastPair, updatedAt: 0 };
    return write(CHORD_CHANGES_KEY, chordChanges);
  },

  getChordQuiz() {
    return { ...chordQuiz };
  },

  recordChordQuizRound(score) {
    const value = Math.max(0, Math.min(10, Math.round(Number(score) || 0)));
    const previousBest = chordQuiz.best;
    const newBest = value > previousBest;
    chordQuiz.rounds = Math.min(99999, chordQuiz.rounds + 1);
    if (newBest) chordQuiz.best = value;
    if (value === 10) chordQuiz.perfects = Math.min(99999, chordQuiz.perfects + 1);
    chordQuiz.updatedAt = Date.now();
    const saved = write(CHORD_QUIZ_KEY, chordQuiz);
    return {
      saved,
      score: value,
      previousBest,
      best: chordQuiz.best,
      newBest,
      rounds: chordQuiz.rounds,
      perfects: chordQuiz.perfects
    };
  },

  getFretQuiz() {
    return { ...fretQuiz };
  },

  recordFretQuizRound(score) {
    const value = Math.max(0, Math.min(10, Math.round(Number(score) || 0)));
    const previousBest = fretQuiz.best;
    const newBest = value > previousBest;
    fretQuiz.rounds = Math.min(99999, fretQuiz.rounds + 1);
    if (newBest) fretQuiz.best = value;
    fretQuiz.updatedAt = Date.now();
    const saved = write(FRET_QUIZ_KEY, fretQuiz);
    return {
      saved,
      score: value,
      previousBest,
      best: fretQuiz.best,
      newBest,
      rounds: fretQuiz.rounds
    };
  },

  getEarTraining() {
    const empty = () => ({ best: 0, rounds: 0, perfects: 0, updatedAt: 0 });
    return {
      higher: { ...(earTraining.higher || empty()) },
      chord: { ...(earTraining.chord || empty()) }
    };
  },

  getEarTrainingSettings() {
    return { choices: earTraining.choices, pool: earTraining.pool };
  },

  setEarTrainingSettings(patch = {}) {
    const source = patch && typeof patch === 'object' ? patch : {};
    earTraining = cleanEarTraining({ ...earTraining, ...source });
    return write(EAR_TRAINING_KEY, earTrainingStored());
  },

  recordEarTrainingRound(gameId, score) {
    const game = gameId === 'chord' ? 'chord' : 'higher';
    const total = game === 'chord' ? 10 : 12;
    const value = Math.max(0, Math.min(total, Math.round(Number(score) || 0)));
    const entry = earTraining[game]
      ? { ...earTraining[game] }
      : { best: 0, rounds: 0, perfects: 0, updatedAt: 0 };
    const previousBest = entry.best;
    const newBest = value > previousBest;
    entry.rounds = Math.min(99999, entry.rounds + 1);
    if (newBest) entry.best = value;
    if (value === total) entry.perfects = Math.min(99999, entry.perfects + 1);
    entry.updatedAt = Date.now();
    earTraining = { ...earTraining, [game]: entry };
    const saved = write(EAR_TRAINING_KEY, earTrainingStored());
    return {
      saved,
      game,
      score: value,
      previousBest,
      best: entry.best,
      newBest,
      rounds: entry.rounds,
      perfects: entry.perfects,
      total
    };
  },

  getChordEar() {
    return {
      levels: Object.fromEntries(Object.entries(chordEar.levels).map(([id, entry]) => [id, { ...entry }]))
    };
  },

  recordChordEarRound(levelId, score) {
    const id = String(Math.round(Number(levelId)));
    if (!chordEar.levels[id]) {
      return { saved: false, level: 0, score: 0, previousBest: 0, best: 0, newBest: false, rounds: 0 };
    }
    const value = Math.max(0, Math.min(10, Math.round(Number(score) || 0)));
    const entry = chordEar.levels[id];
    const previousBest = entry.best;
    const newBest = value > previousBest;
    entry.rounds = Math.min(99999, entry.rounds + 1);
    if (newBest) entry.best = value;
    entry.updatedAt = Date.now();
    const saved = write(CHORD_EAR_KEY, chordEar);
    return {
      saved,
      level: Number(id),
      score: value,
      previousBest,
      best: entry.best,
      newBest,
      rounds: entry.rounds
    };
  },

  getRhythmTap() {
    return {
      rounds: rhythmTap.rounds,
      best: Object.fromEntries(Object.entries(rhythmTap.best).map(([key, entry]) => [key, { ...entry }]))
    };
  },

  getRhythmTapBest(patternId, bpm) {
    const id = String(patternId || '').trim();
    const tempo = Math.round(Number(bpm));
    const entry = rhythmTap.best[`${id}|${tempo}`];
    return entry ? { ...entry } : null;
  },

  recordRhythmTapRun(patternId, bpm, result = {}) {
    const id = String(patternId || '').trim().slice(0, 40);
    const tempo = Math.max(50, Math.min(120, Math.round(Number(bpm) || 80)));
    if (!id) return { saved: false, key: '', best: 0, previousBest: 0, newBest: false, accuracy: 0, rounds: rhythmTap.rounds };
    const key = `${id}|${tempo}`;
    const accuracy = Math.max(0, Math.min(100, Math.round(Number(result.accuracy) || 0)));
    const onTime = Math.max(0, Math.min(10000, Math.floor(Number(result.onTime) || 0)));
    const total = Math.max(0, Math.min(10000, Math.floor(Number(result.total) || 0)));
    const previousEntry = rhythmTap.best[key];
    const previousBest = previousEntry ? previousEntry.accuracy : 0;
    rhythmTap.rounds = Math.min(99999, rhythmTap.rounds + 1);
    let entry = previousEntry;
    const newBest = !entry || accuracy > entry.accuracy || (accuracy === entry.accuracy && onTime > entry.onTime);
    if (newBest) {
      entry = { accuracy, onTime, total, updatedAt: Date.now() };
      rhythmTap.best[key] = entry;
    }
    const saved = write(RHYTHM_TAP_KEY, rhythmTap);
    return {
      saved,
      key,
      patternId: id,
      bpm: tempo,
      previousBest,
      best: entry.accuracy,
      bestOnTime: entry.onTime,
      bestTotal: entry.total,
      newBest: Boolean(newBest),
      accuracy,
      rounds: rhythmTap.rounds
    };
  },

  isSectionPractised(songId, sectionIndex) {
    return Boolean(sectionMarks[`${String(songId)}:${Number(sectionIndex)}`]);
  },

  setSectionPractised(songId, sectionIndex, on) {
    const key = `${String(songId)}:${Number(sectionIndex)}`;
    if (!songId || key.length > 160) return false;
    if (on) sectionMarks[key] = true;
    else delete sectionMarks[key];
    return write(SECTION_MARKS_KEY, sectionMarks);
  },

  getKnownChords() {
    return knownChords.slice();
  },

  setKnownChords(chords) {
    knownChords = cleanKnownChords(chords);
    const saved = write(KNOWN_CHORDS_KEY, { chords: knownChords, updatedAt: Date.now() });
    try {
      window.dispatchEvent(new CustomEvent('loud:known-chords'));
    } catch {
      // Other tabs still catch up from the storage event.
    }
    return saved;
  },

  getSongPractice() {
    const songs = {};
    for (const [songId, sections] of Object.entries(songPractice.songs)) {
      songs[songId] = { ...sections };
    }
    return { songs, updatedAt: songPractice.updatedAt };
  },

  getSongPracticeSteps(songId) {
    const done = songPractice.steps[String(songId || '')] || {};
    return { 1: Boolean(done['1']), 2: Boolean(done['2']), 3: Boolean(done['3']) };
  },

  getSongPlayAlong(songId) {
    const saved = songPractice.playAlong[String(songId || '')];
    if (!saved) return { speed: 100, countIn: true, speedRamp: false, followChords: true, loopCountIn: false };
    return {
      speed: saved.speed,
      countIn: saved.countIn,
      speedRamp: saved.speedRamp === true,
      followChords: saved.followChords !== false,
      loopCountIn: saved.loopCountIn === true
    };
  },

  getSongEasyVersion(songId) {
    return songPractice.easyVersion[String(songId || '')] === true;
  },

  setSongEasyVersion(songId, on = true) {
    const id = String(songId || '');
    if (!id || id.length > 120) return false;
    if (on) songPractice.easyVersion[id] = true;
    else delete songPractice.easyVersion[id];
    songPractice.updatedAt = Date.now();
    return write(SONG_PRACTICE_KEY, songPractice);
  },

  setSongPlayAlong(songId, patch = {}) {
    const id = String(songId || '');
    if (!id || id.length > 120) return false;
    const saved = songPractice.playAlong[id];
    const current = saved ? { ...saved } : { speed: 100, countIn: true, loopCountIn: false };
    const source = patch && typeof patch === 'object' ? patch : {};
    const speed = source.speed === undefined ? current.speed : cleanPlayAlongSpeed(source.speed, current.speed);
    const countIn = source.countIn === undefined ? current.countIn : source.countIn !== false;
    const speedRamp = source.speedRamp === undefined ? current.speedRamp === true : source.speedRamp === true;
    const followChords = source.followChords === undefined ? current.followChords !== false : source.followChords !== false;
    const loopCountIn = source.loopCountIn === undefined ? current.loopCountIn === true : source.loopCountIn === true;
    if (speed === 100 && countIn === true && !speedRamp && followChords && !loopCountIn) delete songPractice.playAlong[id];
    else {
      const entry = { speed, countIn, loopCountIn };
      if (speedRamp) entry.speedRamp = true;
      if (!followChords) entry.followChords = false;
      songPractice.playAlong[id] = entry;
    }
    return write(SONG_PRACTICE_KEY, songPractice);
  },

  setSongPracticeStepDone(songId, step, done = true) {
    const id = String(songId || '');
    const key = Number(step);
    if (!id || id.length > 120 || ![1, 2, 3].includes(key)) return false;
    if (done) {
      if (!songPractice.steps[id]) songPractice.steps[id] = {};
      songPractice.steps[id][String(key)] = Date.now();
    } else if (songPractice.steps[id]) {
      delete songPractice.steps[id][String(key)];
      if (!Object.keys(songPractice.steps[id]).length) delete songPractice.steps[id];
    }
    songPractice.updatedAt = Date.now();
    return write(SONG_PRACTICE_KEY, songPractice);
  },

  isSectionPracticeDone(songId, sectionName) {
    if (!songId || !sectionName) return false;
    const done = songPractice.songs[String(songId)];
    return Boolean(done && done[String(sectionName)]);
  },

  markSectionPracticeDone(songId, sectionName) {
    const id = String(songId || '');
    const name = String(sectionName || '');
    if (!id || id.length > 80 || !name || name.length > 120) return false;
    if (!songPractice.songs[id]) songPractice.songs[id] = {};
    songPractice.songs[id][name] = Date.now();
    songPractice.updatedAt = Date.now();
    return write(SONG_PRACTICE_KEY, songPractice);
  },

  getChordCalibration(chordName) {
    return copyChordEntry(chordCalibration[String(chordName)]);
  },

  getAllChordCalibrations() {
    const out = {};
    for (const [name, entry] of Object.entries(chordCalibration)) out[name] = copyChordEntry(entry);
    return out;
  },

  setChordAuto(chordName, learned) {
    const name = String(chordName || '').trim();
    if (!name || name.length > 24) return false;
    const profile = cleanChromaProfile(learned && learned.profile);
    if (!profile) return false;
    const pcs = Array.isArray(learned.pcs)
      ? learned.pcs.map(Number).filter((pc) => Number.isInteger(pc) && pc >= 0 && pc < 12)
      : [];
    const heard = Array.isArray(learned.heard)
      ? learned.heard.filter((item) => typeof item === 'string').slice(0, 12)
      : [];
    const entry = chordCalibration[name] || cleanChordEntry(null);
    entry.auto = {
      profile,
      pcs: [...new Set(pcs)],
      heard,
      updatedAt: Date.now()
    };
    chordCalibration[name] = entry;
    const saved = write(CHORD_CALIBRATION_KEY, { chords: chordCalibration });
    announceChordCalibration({ chord: name, auto: true });
    return saved;
  },

  setChordTolerance(chordName, cents) {
    const name = String(chordName || '').trim();
    if (!name || name.length > 24) return false;
    const entry = chordCalibration[name] || cleanChordEntry(null);
    entry.tolerance = clampNumber(cents, CHORD_TOLERANCE_MIN, CHORD_TOLERANCE_MAX, CHORD_CALIBRATION_DEFAULTS.tolerance);
    chordCalibration[name] = entry;
    const saved = write(CHORD_CALIBRATION_KEY, { chords: chordCalibration });
    announceChordCalibration({ chord: name, tolerance: entry.tolerance });
    return saved;
  },

  setChordShift(chordName, cents) {
    const name = String(chordName || '').trim();
    if (!name || name.length > 24) return false;
    const entry = chordCalibration[name] || cleanChordEntry(null);
    entry.centsShift = clampNumber(cents, CHORD_SHIFT_MIN, CHORD_SHIFT_MAX, CHORD_CALIBRATION_DEFAULTS.centsShift);
    chordCalibration[name] = entry;
    const saved = write(CHORD_CALIBRATION_KEY, { chords: chordCalibration });
    announceChordCalibration({ chord: name, centsShift: entry.centsShift });
    return saved;
  },

  resetChordCalibration(chordName) {
    const name = String(chordName || '').trim();
    if (!name) return false;
    delete chordCalibration[name];
    const saved = write(CHORD_CALIBRATION_KEY, { chords: chordCalibration });
    announceChordCalibration({ chord: name, reset: true });
    return saved;
  },

  resetAllChordCalibrations() {
    chordCalibration = {};
    const saved = write(CHORD_CALIBRATION_KEY, { chords: chordCalibration });
    announceChordCalibration({ resetAll: true });
    return saved;
  },

  getChordsDefault() {
    return { ...chordSettings.default };
  },

  getChordsSettings(songId) {
    return chordsFor(songId);
  },

  setChordsSetting(songId, value) {
    const id = String(songId || '');
    if (!id || id.length > 80) return false;
    chordSettings.songs[id] = { chords: Boolean(value) };
    return write(CHORDS_KEY, chordSettings);
  },

  setChordsDefault(settings) {
    chordSettings.default = cleanChordSettings(settings);
    chordSettings.songs = {};
    return write(CHORDS_KEY, chordSettings);
  }
};
