// Strumming Patterns: pattern data and small helpers for the Learn page.
// Patterns are easiest first. Each one has four beats and a clear arrow lane.

export const STRUM_BPM = Object.freeze({ min: 50, max: 120, default: 80 });
export const COUNT_IN_BEATS = 4;

// strokes: down, up, mute (palm-muted chug), rest.
// picks: optional string numbers for the Arpeggio pattern.
// songs: three real songs from the library that fit the pattern.
export const STRUM_PATTERNS = [
  {
    id: 'four-down',
    name: '4 Down Strums',
    where: 'Slow songs and simple chords. One down strum on every beat.',
    stepsPerBeat: 1,
    strokes: ['down', 'down', 'down', 'down'],
    songs: ['take-it-easy', 'knockin-on-heavens-door', 'ring-of-fire']
  },
  {
    id: 'eighth-rock',
    name: '8th Note Rock',
    where: 'Rock and pop songs. Down and up on every beat.',
    stepsPerBeat: 2,
    strokes: ['down', 'up', 'down', 'up', 'down', 'up', 'down', 'up'],
    songs: ['seven-nation-army', 'learn-to-fly', 'when-i-come-around']
  },
  {
    id: 'pop-strum',
    name: 'Pop Strum',
    where: 'Pop and acoustic songs. A light, even strum.',
    stepsPerBeat: 2,
    strokes: ['down', 'rest', 'down', 'up', 'down', 'up', 'down', 'up'],
    songs: ['semi-charmed-life', '1985', 'wake-me-up-when-september-ends']
  },
  {
    id: 'down-down-up-up',
    name: 'Down Down Up Up Down Up',
    where: 'Folk and rock songs. Count 1 & 2 & 3 & 4 &.',
    stepsPerBeat: 2,
    strokes: ['down', 'down', 'up', 'up', 'down', 'rest', 'up', 'rest'],
    songs: ['wonderwall', 'free-fallin', 'wanted-dead-or-alive']
  },
  {
    id: 'classic-rock',
    name: 'Classic Rock',
    where: 'Rock songs. The classic D DU UDU pattern.',
    stepsPerBeat: 2,
    strokes: ['down', 'rest', 'down', 'up', 'up', 'rest', 'down', 'up'],
    songs: ['wish-you-were-here', 'patience', 'take-it-easy']
  },
  {
    id: 'reggae-one-drop',
    name: 'Reggae One-Drop',
    where: 'Reggae songs. Rest on beat 1. Strum down on 2 and 4.',
    stepsPerBeat: 2,
    strokes: ['rest', 'rest', 'down', 'rest', 'rest', 'rest', 'down', 'rest'],
    songs: ['three-little-birds', 'roxanne', 'london-calling']
  },
  {
    id: 'ska-upstrokes',
    name: 'Ska Upstrokes',
    where: 'Ska and upbeat reggae. Every strum goes up.',
    stepsPerBeat: 2,
    strokes: ['up', 'up', 'up', 'up', 'up', 'up', 'up', 'up'],
    songs: ['london-calling', 'should-i-stay-or-should-i-go', 'roxanne']
  },
  {
    id: 'power-pulse',
    name: 'Power Chord Pulse',
    where: 'Rock and metal songs. All down strums on a power chord.',
    stepsPerBeat: 2,
    strokes: ['down', 'down', 'down', 'down', 'down', 'down', 'down', 'down'],
    songs: ['blitzkrieg-bop', 'song-2', 'self-esteem']
  },
  {
    id: 'metal-chug',
    name: 'Metal Chug',
    where: 'Metal songs. All down strums with your palm resting on the strings.',
    stepsPerBeat: 2,
    strokes: ['mute', 'mute', 'mute', 'mute', 'mute', 'mute', 'mute', 'mute'],
    songs: ['duality', 'wait-and-bleed', 'walk']
  },
  {
    id: 'arpeggio',
    name: 'Arpeggio',
    where: 'Slow songs. Pick one string at a time.',
    stepsPerBeat: 2,
    strokes: ['down', 'down', 'down', 'down', 'down', 'down', 'down', 'down'],
    picks: ['6', '4', '3', '2', '1', '2', '3', '4'],
    songs: ['nothing-else-matters', 'stairway-to-heaven', 'dust-in-the-wind']
  },
  {
    id: 'triplet-strum',
    name: 'Triplet Strum',
    where: 'Slow blues and rock. Three even strums on every beat.',
    stepsPerBeat: 3,
    strokes: ['down', 'up', 'down', 'down', 'up', 'down', 'down', 'up', 'down', 'down', 'up', 'down'],
    songs: ['sharp-dressed-man', 'bad-moon-rising', 'sweet-home-alabama']
  },
  {
    id: 'sixteenth-punk',
    name: '16th Note Punk',
    where: 'Fast punk songs. Four fast down strums on every beat.',
    stepsPerBeat: 4,
    strokes: [
      'down', 'down', 'down', 'down',
      'down', 'down', 'down', 'down',
      'down', 'down', 'down', 'down',
      'down', 'down', 'down', 'down'
    ],
    songs: ['blitzkrieg-bop', 'basket-case', 'american-idiot']
  }
];

export function strokeSymbol(stroke) {
  if (stroke === 'down') return '↓';
  if (stroke === 'up') return '↑';
  if (stroke === 'mute') return '×';
  return '·';
}

export function strokeWord(stroke) {
  if (stroke === 'down') return 'down';
  if (stroke === 'up') return 'up';
  if (stroke === 'mute') return 'muted chug';
  return 'rest';
}

export function beatInfo(pattern, index) {
  const stepsPerBeat = Math.max(1, Number(pattern.stepsPerBeat) || 1);
  const beat = Math.floor(index / stepsPerBeat) + 1;
  const place = index % stepsPerBeat;
  let sub = '';
  if (place > 0) {
    if (stepsPerBeat === 2) sub = '&';
    else if (stepsPerBeat === 3) sub = place === 1 ? '&' : 'a';
    else if (stepsPerBeat === 4) sub = place === 1 ? 'e' : place === 2 ? '&' : 'a';
  }
  return { beat, place, sub, isBeat: place === 0 };
}

export function patternStrumCount(pattern) {
  return pattern.strokes.filter((stroke) => stroke !== 'rest').length;
}

export function patternAria(pattern) {
  return pattern.strokes.map((stroke, index) => {
    const info = beatInfo(pattern, index);
    const place = info.sub ? `${info.beat} ${info.sub}` : `${info.beat}`;
    if (pattern.picks && pattern.picks[index] && stroke !== 'rest') {
      return `beat ${place}: pick string ${pattern.picks[index]}`;
    }
    return `beat ${place}: ${strokeWord(stroke)}`;
  }).join(', ');
}

// Strumming helper card. Five plain patterns, easiest first.
// These patterns use the shared metronome tempo range of 40 to 220 BPM.
export const STRUM_HELPER_BPM = Object.freeze({ min: 40, max: 220, default: 100 });

export const STRUM_HELPER_PATTERNS = [
  {
    id: 'all-down',
    name: 'All down',
    where: 'One down strum on every beat. Start here.',
    stepsPerBeat: 1,
    strokes: ['down', 'down', 'down', 'down']
  },
  {
    id: 'down-down-up',
    name: 'Down down up',
    where: 'Down on beat 1, down on beat 2, then up. Do it again for beats 3 and 4.',
    stepsPerBeat: 2,
    strokes: ['down', 'rest', 'down', 'up', 'down', 'rest', 'down', 'up']
  },
  {
    id: 'down-down-up-up-down-up',
    name: 'Down down up up down up',
    where: 'Six strums across one bar. Count 1 and 2 and 3 and 4 and.',
    stepsPerBeat: 2,
    strokes: ['down', 'down', 'up', 'up', 'down', 'rest', 'up', 'rest']
  },
  {
    id: 'down-up-down-up',
    name: 'Down up down up',
    where: 'One down and one up on every beat.',
    stepsPerBeat: 2,
    strokes: ['down', 'up', 'down', 'up', 'down', 'up', 'down', 'up']
  },
  {
    id: 'slow-folk',
    name: 'Slow folk',
    where: 'A slow folk pattern with a rest before the next down strum.',
    stepsPerBeat: 2,
    strokes: ['down', 'rest', 'down', 'up', 'up', 'rest', 'down', 'up']
  }
];

