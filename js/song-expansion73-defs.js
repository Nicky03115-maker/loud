// Catalog definitions for the 100 songs added in the seventy-third library
// expansion (song batch 71). Spread across five lanes: Japanese visual kei and
// alt metal (20 songs, 10 bands); modern French rock and metal (20 songs, 10
// bands); 2010s-2020s indie rock and alt radio (20 songs, 10 bands); doom metal
// and sludge (20 songs, 10 bands); and new wave and 80s synth rock (20 songs,
// 10 bands). All 50 bands are new to the library. Every song was checked
// against the full library by artist and title before it was added. Song pages
// are normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION72_PATTERNS } from './song-expansion72-defs.js';

// Japanese visual kei and alt metal. Dark minor turns and driving power chords.
const JP_PATTERNS = {
  JP_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  JP_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  JP_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  JP_ALT: {
    i: 'Em G D A',
    v: 'Em G D A',
    p: 'C D Em Em',
    c: 'Em C G D',
    b: 'Am Em C D',
    so: 'Em G D A',
    o: 'Em D Em Em'
  },
  JP_ALT2: {
    i: 'Dm F C G',
    v: 'Dm F C G',
    p: 'Bb C Dm Dm',
    c: 'Dm F C G',
    b: 'F C Dm Dm',
    so: 'Dm F C G',
    o: 'Dm C Dm Dm'
  },
  JP_POWER_EM: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  JP_POWER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  },
  JP_POWER_AM: {
    i: 'A5 A5 C5 A5',
    v: 'A5 A5 C5 A5',
    p: 'F5 G5 A5 A5',
    c: 'A5 C5 D5 F5',
    b: 'G5 F5 A5 A5',
    so: 'A5 C5 G5 D5',
    o: 'A5 A5 A5 A5'
  }
};

// Modern French rock and metal. Open rock changes and tight power-chord riffs.
const FR_PATTERNS = {
  FR_ROCK_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  FR_ROCK_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  FR_ROCK_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  FR_ROCK_D: {
    i: 'D A G',
    v: 'D A G',
    p: 'G A D D',
    c: 'D A G A',
    b: 'G D A D',
    so: 'D A G',
    o: 'D A D D'
  },
  FR_ALT: {
    i: 'Em G D A',
    v: 'Em G D A',
    p: 'C D Em Em',
    c: 'Em C G D',
    b: 'Am Em C D',
    so: 'Em G D A',
    o: 'Em D Em Em'
  },
  FR_ALT2: {
    i: 'Dm F C G',
    v: 'Dm F C G',
    p: 'Bb C Dm Dm',
    c: 'Dm F C G',
    b: 'F C Dm Dm',
    so: 'Dm F C G',
    o: 'Dm C Dm Dm'
  },
  FR_POWER_EM: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  FR_POWER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  },
  FR_POWER_AM: {
    i: 'A5 A5 C5 A5',
    v: 'A5 A5 C5 A5',
    p: 'F5 G5 A5 A5',
    c: 'A5 C5 D5 F5',
    b: 'G5 F5 A5 A5',
    so: 'A5 C5 G5 D5',
    o: 'A5 A5 A5 A5'
  },
  FR_POWER_E: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'A5 B5 E5 E5',
    c: 'E5 G5 A5 B5',
    b: 'D5 A5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  }
};

// 2010s-2020s indie rock and alt radio. Bright open chords and steady strums.
const IND_PATTERNS = {
  IND_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  IND_D: {
    i: 'D A G',
    v: 'D A G',
    p: 'G A D D',
    c: 'D A G A',
    b: 'G D A D',
    so: 'D A G',
    o: 'D A D D'
  },
  IND_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  IND_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  IND_C: {
    i: 'C G Am F',
    v: 'C G Am F',
    p: 'Dm Am F G',
    c: 'C G Am F',
    b: 'Am F C G',
    so: 'C G Am F',
    o: 'C G F C'
  },
  IND_A: {
    i: 'A E D E',
    v: 'A E D E',
    p: 'D E A A',
    c: 'A E D E',
    b: 'D A E E',
    so: 'A E D E',
    o: 'A E A A'
  },
  IND_DM: {
    i: 'Dm F C G',
    v: 'Dm F C G',
    p: 'Bb C Dm Dm',
    c: 'Dm F C G',
    b: 'F C Dm Dm',
    so: 'Dm F C G',
    o: 'Dm C Dm Dm'
  },
  IND_ALT: {
    i: 'Em G D A',
    v: 'Em G D A',
    p: 'C D Em Em',
    c: 'Em C G D',
    b: 'Am Em C D',
    so: 'Em G D A',
    o: 'Em D Em Em'
  }
};

// Doom metal and sludge. Slow minor changes, heavy power chords and space.
const DOOM_PATTERNS = {
  DOOM_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  DOOM_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  DOOM_SLOW_EM: {
    i: 'Em Em C D',
    v: 'Em Em C D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  DOOM_SLOW_DM: {
    i: 'Dm Dm Bb C',
    v: 'Dm Dm Bb C',
    p: 'Bb C Dm Dm',
    c: 'Dm F C Bb',
    b: 'Bb F C Dm',
    so: 'Dm Bb F C',
    o: 'Dm C Dm Dm'
  },
  DOOM_SLOW_AM: {
    i: 'Am Am F G',
    v: 'Am Am F G',
    p: 'F G Am Am',
    c: 'Am C G D',
    b: 'Dm Am F G',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  DOOM_POWER_EM: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  DOOM_POWER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  },
  DOOM_POWER_AM: {
    i: 'A5 A5 C5 A5',
    v: 'A5 A5 C5 A5',
    p: 'F5 G5 A5 A5',
    c: 'A5 C5 D5 F5',
    b: 'G5 F5 A5 A5',
    so: 'A5 C5 G5 D5',
    o: 'A5 A5 A5 A5'
  }
};

// New wave and 80s synth rock. Clean open chords with bright major turns.
const NWV_PATTERNS = {
  NWV_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  NWV_D: {
    i: 'D A G',
    v: 'D A G',
    p: 'G A D D',
    c: 'D A G A',
    b: 'G D A D',
    so: 'D A G',
    o: 'D A D D'
  },
  NWV_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  NWV_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  NWV_C: {
    i: 'C G Am F',
    v: 'C G Am F',
    p: 'Dm Am F G',
    c: 'C G Am F',
    b: 'Am F C G',
    so: 'C G Am F',
    o: 'C G F C'
  },
  NWV_A: {
    i: 'A E D E',
    v: 'A E D E',
    p: 'D E A A',
    c: 'A E D E',
    b: 'D A E E',
    so: 'A E D E',
    o: 'A E A A'
  },
  NWV_DM: {
    i: 'Dm F C G',
    v: 'Dm F C G',
    p: 'Bb C Dm Dm',
    c: 'Dm F C G',
    b: 'F C Dm Dm',
    so: 'Dm F C G',
    o: 'Dm C Dm Dm'
  },
  NWV_SYNTH: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D G G',
    c: 'G D Em C',
    b: 'Am Em C D',
    so: 'Em C G D',
    o: 'G D Em C'
  },
  NWV_SYNTH2: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'F G C C',
    c: 'C G Am F',
    b: 'Dm Am F G',
    so: 'Am F C G',
    o: 'C G Am F'
  }
};

export const EXPANSION73_PATTERNS = {
  ...EXPANSION72_PATTERNS,
  ...JP_PATTERNS,
  ...FR_PATTERNS,
  ...IND_PATTERNS,
  ...DOOM_PATTERNS,
  ...NWV_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Japanese visual kei and alt metal
  ['just-one-more-kiss-buck-tick', 'Just One More Kiss', 'BUCK-TICK', 'E minor', 138, 3, 'JP_ALT', 'REP88', 'STD_MIX', 'Em G D A'],
  ['aku-no-hana-buck-tick', 'Aku no Hana', 'BUCK-TICK', 'D minor', 144, 3, 'JP_ALT2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['beast-of-blood-malice-mizer', 'Beast of Blood', 'Malice Mizer', 'E minor', 152, 4, 'JP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['gekka-no-yasoukyoku-malice-mizer', 'Gekka no Yasoukyoku', 'Malice Mizer', 'A minor', 128, 3, 'JP_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['rocket-plastic-tree', 'Rocket', 'Plastic Tree', 'G major', 142, 3, 'JP_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['sink-plastic-tree', 'Sink', 'Plastic Tree', 'E minor', 132, 3, 'JP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['monochrome-no-kiss-sid', 'Monochrome no Kiss', 'SID', 'A minor', 148, 3, 'JP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['uso-sid', 'Uso', 'SID', 'E minor', 140, 3, 'JP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-world-nightmare', 'The World', 'Nightmare', 'D minor', 156, 4, 'JP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['alumina-nightmare', 'Alumina', 'Nightmare', 'E minor', 146, 3, 'JP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['kogoeru-yoru-ni-saita-hana-despairsray', 'Kogoeru Yoru ni Saita Hana', "D'espairsRay", 'D minor', 164, 4, 'JP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['garnet-despairsray', 'Garnet', "D'espairsRay", 'E minor', 150, 4, 'JP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['the-revenant-choir-versailles', 'The Revenant Choir', 'Versailles', 'A minor', 168, 4, 'JP_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['prince-and-princess-versailles', 'Prince & Princess', 'Versailles', 'E minor', 160, 4, 'JP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['let-me-hear-fear-and-loathing-in-las-vegas', 'Let Me Hear', 'Fear, and Loathing in Las Vegas', 'D minor', 176, 4, 'JP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['virtue-and-vice-fear-and-loathing-in-las-vegas', 'Virtue and Vice', 'Fear, and Loathing in Las Vegas', 'E minor', 172, 4, 'JP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['osaka-shigure-hanabie', 'Osaka Shigure', 'Hanabie.', 'E minor', 180, 4, 'JP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['neet-game-hanabie', 'NEET GAME', 'Hanabie.', 'D minor', 184, 4, 'JP_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dissension-nemophila', 'Dissension', 'Nemophila', 'E minor', 170, 4, 'JP_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['revive-nemophila', 'Revive', 'Nemophila', 'A minor', 162, 4, 'JP_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // Modern French rock and metal
  ['marcia-baila-les-rita-mitsouko', 'Marcia Baïla', 'Les Rita Mitsouko', 'A minor', 132, 3, 'FR_ROCK_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['cest-comme-ca-les-rita-mitsouko', "C'est comme ça", 'Les Rita Mitsouko', 'E minor', 138, 3, 'FR_ROCK_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sur-la-planche-2013-la-femme', 'Sur la planche 2013', 'La Femme', 'E minor', 148, 3, 'FR_ALT', 'REP88', 'STD_MIX', 'Em G D A'],
  ['ou-va-le-monde-la-femme', 'Où va le monde', 'La Femme', 'D minor', 136, 3, 'FR_ALT2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['midnight-city-m83', 'Midnight City', 'M83', 'D major', 122, 2, 'FR_ROCK_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['reunion-m83', 'Reunion', 'M83', 'G major', 126, 3, 'FR_ROCK_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['1901-phoenix', '1901', 'Phoenix', 'G major', 144, 3, 'FR_ROCK_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['lisztomania-phoenix', 'Lisztomania', 'Phoenix', 'D major', 152, 3, 'FR_ROCK_D', 'REP88', 'STD_MIX', 'D A G'],
  ['on-my-shoulders-the-do', 'On My Shoulders', 'The Dø', 'E minor', 128, 3, 'FR_ROCK_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['shake-shook-shaken-the-do', 'Shake Shook Shaken', 'The Dø', 'A minor', 134, 3, 'FR_ROCK_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['les-gens-lofofora', 'Les Gens', 'Lofofora', 'D minor', 156, 4, 'FR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['le-dernier-tango-lofofora', 'Le Dernier Tango', 'Lofofora', 'E minor', 148, 4, 'FR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['divine-excuse-pleymo', 'Divine Excuse', 'Pleymo', 'E minor', 160, 4, 'FR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['new-wave-pleymo', 'New Wave', 'Pleymo', 'A minor', 164, 4, 'FR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['samantha-eths', 'Samantha', 'Eths', 'D minor', 168, 4, 'FR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['crucifere-eths', 'Crucifère', 'Eths', 'E minor', 172, 4, 'FR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['la-revolte-tagada-jones', 'La Révolte', 'Tagada Jones', 'E major', 176, 4, 'FR_POWER_E', 'REP88', 'STD_POWER', 'E A B7 E'],
  ['le-feu-aux-poudres-tagada-jones', 'Le Feu aux Poudres', 'Tagada Jones', 'D minor', 180, 4, 'FR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['mary-black-bomb-a', 'Mary', 'Black Bomb A', 'E minor', 182, 4, 'FR_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['to-the-point-black-bomb-a', 'To the Point', 'Black Bomb A', 'A minor', 178, 4, 'FR_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],

  // 2010s-2020s indie rock and alt radio
  ['bloodbuzz-ohio-the-national', 'Bloodbuzz Ohio', 'The National', 'G major', 132, 3, 'IND_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-system-only-dreams-in-total-darkness-the-national', 'The System Only Dreams in Total Darkness', 'The National', 'E minor', 124, 3, 'IND_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['diane-young-vampire-weekend', 'Diane Young', 'Vampire Weekend', 'D major', 156, 3, 'IND_D', 'REP88', 'STD_MIX', 'D A G'],
  ['harmony-hall-vampire-weekend', 'Harmony Hall', 'Vampire Weekend', 'G major', 116, 3, 'IND_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['my-number-foals', 'My Number', 'Foals', 'E minor', 138, 3, 'IND_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['mountain-at-my-gates-foals', 'Mountain at My Gates', 'Foals', 'D major', 146, 3, 'IND_D', 'REP88', 'STD_MIX', 'D A G'],
  ['what-you-know-two-door-cinema-club', 'What You Know', 'Two Door Cinema Club', 'A major', 152, 3, 'IND_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['something-good-can-work-two-door-cinema-club', 'Something Good Can Work', 'Two Door Cinema Club', 'G major', 148, 3, 'IND_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['come-a-little-closer-cage-the-elephant', 'Come a Little Closer', 'Cage the Elephant', 'E minor', 132, 3, 'IND_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cigarette-daydreams-cage-the-elephant', 'Cigarette Daydreams', 'Cage the Elephant', 'G major', 118, 3, 'IND_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['feel-it-still-portugal-the-man', 'Feel It Still', 'Portugal. The Man', 'E minor', 158, 3, 'IND_ALT', 'REP88', 'STD_MIX', 'Em G D A'],
  ['modern-jesus-portugal-the-man', 'Modern Jesus', 'Portugal. The Man', 'A minor', 144, 3, 'IND_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['breezeblocks-alt-j', 'Breezeblocks', 'Alt-J', 'D minor', 148, 3, 'IND_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['left-hand-free-alt-j', 'Left Hand Free', 'Alt-J', 'E minor', 156, 3, 'IND_ALT', 'REP88', 'STD_MIX', 'Em G D A'],
  ['pompeii-bastille', 'Pompeii', 'Bastille', 'C major', 128, 3, 'IND_C', 'REP88', 'STD_MIX', 'C G Am F'],
  ['bad-blood-bastille', 'Bad Blood', 'Bastille', 'E minor', 136, 3, 'IND_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['gooey-glass-animals', 'Gooey', 'Glass Animals', 'E minor', 100, 2, 'IND_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['heat-waves-glass-animals', 'Heat Waves', 'Glass Animals', 'D major', 104, 2, 'IND_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['bros-wolf-alice', 'Bros', 'Wolf Alice', 'G major', 142, 3, 'IND_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['dont-delete-the-kisses-wolf-alice', "Don't Delete the Kisses", 'Wolf Alice', 'E minor', 112, 3, 'IND_EM', 'REP80', 'STD_MIX', 'Em C G D'],

  // Doom metal and sludge
  ['free-country-witchfinder-general', 'Free Country', 'Witchfinder General', 'E minor', 92, 3, 'DOOM_SLOW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['death-penalty-witchfinder-general', 'Death Penalty', 'Witchfinder General', 'D minor', 88, 3, 'DOOM_SLOW_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-time-lord-pagan-altar', 'The Time Lord', 'Pagan Altar', 'A minor', 84, 3, 'DOOM_SLOW_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['judgement-of-the-dead-pagan-altar', 'Judgement of the Dead', 'Pagan Altar', 'E minor', 80, 3, 'DOOM_SLOW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['master-of-brutality-church-of-misery', 'Master of Brutality', 'Church of Misery', 'D minor', 76, 4, 'DOOM_POWER_D', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['soul-discharge-church-of-misery', 'Soul Discharge', 'Church of Misery', 'E minor', 72, 4, 'DOOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['farewell-boris', 'Farewell', 'Boris', 'E minor', 68, 3, 'DOOM_SLOW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['pink-boris', 'Pink', 'Boris', 'D minor', 74, 4, 'DOOM_POWER_D', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['grim-reefer-bongzilla', 'Grim Reefer', 'Bongzilla', 'E minor', 66, 4, 'DOOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['amerijuanican-bongzilla', 'Amerijuanican', 'Bongzilla', 'D minor', 70, 4, 'DOOM_POWER_D', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['god-luck-and-good-speed-weedeater', 'God Luck and Good Speed', 'Weedeater', 'E minor', 78, 4, 'DOOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['jason-the-dragon-weedeater', 'Jason... the Dragon', 'Weedeater', 'D minor', 82, 4, 'DOOM_POWER_D', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['heathen-thou', 'Heathen', 'Thou', 'E minor', 64, 4, 'DOOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['the-changeling-prince-thou', 'The Changeling Prince', 'Thou', 'A minor', 60, 4, 'DOOM_POWER_AM', 'REP80', 'STD_POWER', 'Am F C G'],
  ['hawk-as-weapon-conan', 'Hawk as Weapon', 'Conan', 'D minor', 62, 4, 'DOOM_POWER_D', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['battle-in-the-swamp-conan', 'Battle in the Swamp', 'Conan', 'E minor', 58, 4, 'DOOM_POWER_EM', 'REP80', 'STD_POWER', 'Em C G D'],
  ['mirror-reaper-bell-witch', 'Mirror Reaper', 'Bell Witch', 'E minor', 54, 4, 'DOOM_SLOW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['beneath-the-mask-bell-witch', 'Beneath the Mask', 'Bell Witch', 'D minor', 56, 4, 'DOOM_SLOW_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['beyond-the-crimson-horizon-solitude-aeturnus', 'Beyond the Crimson Horizon', 'Solitude Aeturnus', 'E minor', 86, 4, 'DOOM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['it-is-finished-solitude-aeturnus', 'It Is Finished', 'Solitude Aeturnus', 'A minor', 90, 4, 'DOOM_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // New wave and 80s synth rock
  ['dont-you-forget-about-me-simple-minds', "Don't You (Forget About Me)", 'Simple Minds', 'D major', 114, 3, 'NWV_D', 'REP80', 'STD_MIX', 'D A G'],
  ['alive-and-kicking-simple-minds', 'Alive and Kicking', 'Simple Minds', 'G major', 124, 3, 'NWV_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['such-a-shame-talk-talk', 'Such a Shame', 'Talk Talk', 'E minor', 112, 3, 'NWV_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['lifes-what-you-make-it-talk-talk', "Life's What You Make It", 'Talk Talk', 'D major', 108, 3, 'NWV_D', 'REP80', 'STD_MIX', 'D A G'],
  ['vienna-ultravox', 'Vienna', 'Ultravox', 'D minor', 132, 3, 'NWV_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dancing-with-tears-in-my-eyes-ultravox', 'Dancing with Tears in My Eyes', 'Ultravox', 'A minor', 144, 3, 'NWV_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['true-spandau-ballet', 'True', 'Spandau Ballet', 'C major', 100, 2, 'NWV_C', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['gold-spandau-ballet', 'Gold', 'Spandau Ballet', 'A minor', 116, 3, 'NWV_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['karma-chameleon-culture-club', 'Karma Chameleon', 'Culture Club', 'G major', 96, 2, 'NWV_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['do-you-really-want-to-hurt-me-culture-club', 'Do You Really Want to Hurt Me', 'Culture Club', 'E minor', 92, 2, 'NWV_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['west-end-girls-pet-shop-boys', 'West End Girls', 'Pet Shop Boys', 'E minor', 112, 3, 'NWV_SYNTH', 'REP80', 'STD_MIX', 'Em C G D'],
  ['its-a-sin-pet-shop-boys', "It's a Sin", 'Pet Shop Boys', 'A minor', 128, 3, 'NWV_SYNTH2', 'REP88', 'STD_MIX', 'Am F C G'],
  ['tainted-love-soft-cell', 'Tainted Love', 'Soft Cell', 'E minor', 132, 3, 'NWV_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['say-hello-wave-goodbye-soft-cell', 'Say Hello, Wave Goodbye', 'Soft Cell', 'A minor', 104, 3, 'NWV_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['only-you-yazoo', 'Only You', 'Yazoo', 'A major', 104, 2, 'NWV_A', 'REP80', 'STD_OPEN', 'A E D E'],
  ['dont-go-yazoo', "Don't Go", 'Yazoo', 'E minor', 126, 3, 'NWV_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['a-little-respect-erasure', 'A Little Respect', 'Erasure', 'C major', 124, 3, 'NWV_C', 'REP88', 'STD_MIX', 'C G Am F'],
  ['sometimes-erasure', 'Sometimes', 'Erasure', 'A major', 118, 3, 'NWV_A', 'REP80', 'STD_MIX', 'A E D E'],
  ['fade-to-grey-visage', 'Fade to Grey', 'Visage', 'D minor', 112, 3, 'NWV_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mind-of-a-toy-visage', 'Mind of a Toy', 'Visage', 'E minor', 120, 3, 'NWV_EM', 'REP80', 'STD_MIX', 'Em C G D'],

];

const HARD_POWER = {
  1: 'A slow, simple riff with power chords and space.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
const HARD_OPEN = {
  1: 'A slow, gentle song with open chords and space.',
  2: 'A steady acoustic strum with clean chord changes.',
  3: 'A quicker strum with barre chords and tight changes.',
  4: 'A fast, demanding strum with big chord leaps.'
};
const LEARN_OPEN = {
  1: 'Start with the first two chords. Strum slowly and let each chord ring.',
  2: 'Loop the verse chords slowly. Keep the strum even.',
  3: 'Loop the main changes at half speed before adding the chorus.',
  4: 'Start very slowly and keep the chord changes clean.'
};
const LEARN_POWER = {
  1: 'Loop the first two power chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION73_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION73_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = p.i.trim().split(/\s+/).every((token) => token.endsWith('5'));
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION73_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
