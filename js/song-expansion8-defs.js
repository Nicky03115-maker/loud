// Catalog definitions for the 100 songs added in the eighth library expansion.
// 50 bands, two songs each. Every band is already in the app.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

// Shared progression patterns. Each chart uses all eleven sections in song order.
export const EXPANSION8_PATTERNS = {
  // Open and barre-friendly patterns
  G1: { i: 'G D Em C', v: 'G D Em C', p: 'C D Em C', c: 'G D Em C', b: 'Em C G D', so: 'G D Em C', o: 'G D G G' },
  G2: { i: 'G Em C D', v: 'G Em C D', p: 'Am C D D', c: 'C G D Em', b: 'Am Em C D', so: 'G Em C D', o: 'G D G G' },
  G3: { i: 'G C Em D', v: 'G C Em D', p: 'C D G G', c: 'G D Em C', b: 'Em C G D', so: 'G C Em D', o: 'G C G G' },
  D1: { i: 'D A Bm G', v: 'D A Bm G', p: 'A Bm G D', c: 'D A G A', b: 'Bm G D A', so: 'D A Bm G', o: 'D A D D' },
  D2: { i: 'D G A D', v: 'D G A D', p: 'Bm G A A', c: 'D A G A', b: 'G A Bm Bm', so: 'D G A D', o: 'D A D D' },
  D3: { i: 'D A G Em', v: 'D A G Em', p: 'G A Bm Bm', c: 'D G A D', b: 'Em G A A', so: 'D A G Em', o: 'D G D D' },
  C1: { i: 'C G Am F', v: 'C G Am F', p: 'Dm Am F G', c: 'C G Am F', b: 'Am F C G', so: 'C G Am F', o: 'C G F C' },
  C2: { i: 'C Am F G', v: 'C Am F G', p: 'Dm C G G', c: 'F C G Am', b: 'Am G F C', so: 'C Am F G', o: 'C F G C' },
  C3: { i: 'C Em F G', v: 'C Em F G', p: 'Am G F F', c: 'C G Am F', b: 'Em F C G', so: 'C Em F G', o: 'C F C C' },
  A1: { i: 'A E F#m D', v: 'A E F#m D', p: 'D E F#m E', c: 'A E D E', b: 'F#m D A E', so: 'A E F#m D', o: 'A E A A' },
  A2: { i: 'A D E F#m', v: 'A D E F#m', p: 'D E A A', c: 'A E F#m D', b: 'D A E E', so: 'A D E F#m', o: 'A D A A' },
  Am1: { i: 'Am F C G', v: 'Am F C G', p: 'Dm Am F G', c: 'Am F C G', b: 'F G Am Am', so: 'Am F C G', o: 'Am F C G' },
  Am2: { i: 'Am C G Dm', v: 'Am C G Dm', p: 'F G Am Am', c: 'Am C G Dm', b: 'F C G Am', so: 'Am C G Dm', o: 'Am G Am Am' },
  Am3: { i: 'Am G F E', v: 'Am G F E', p: 'Dm Am E E', c: 'Am F G E', b: 'F G Am Am', so: 'Am G F E', o: 'Am E Am Am' },
  Em1: { i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D' },
  Em2: { i: 'Em G D A', v: 'Em G D A', p: 'C D Em Em', c: 'Em G D A', b: 'C G D Em', so: 'Em G D A', o: 'Em G D A' },
  Em3: { i: 'Em C Am D', v: 'Em C Am D', p: 'C D Em Em', c: 'Em C G D', b: 'Am Em C D', so: 'Em C Am D', o: 'Em D Em Em' },
  E1: { i: 'E A B7 E', v: 'E A B7 E', p: 'A B7 E E', c: 'E A B7 E', b: 'A E B7 E', so: 'E A E A', o: 'E A E E' },
  Dm1: { i: 'Dm Bb F C', v: 'Dm Bb F C', p: 'Bb C Dm Dm', c: 'Dm Bb F C', b: 'Bb C Dm Dm', so: 'Dm Bb F C', o: 'Dm Bb F C' },
  Dm2: { i: 'Dm F Bb C', v: 'Dm F Bb C', p: 'Gm Dm Bb C', c: 'Dm Bb F C', b: 'Bb F C Dm', so: 'Dm F Bb C', o: 'Dm C Dm Dm' },
  Bb1: { i: 'Bb F Gm Eb', v: 'Bb F Gm Eb', p: 'Eb Bb F F', c: 'Bb F Gm Eb', b: 'Gm Eb Bb F', so: 'Bb F Gm Eb', o: 'Bb F Bb Bb' },
  Bb2: { i: 'Bb C Dm F', v: 'Bb C Dm F', p: 'Eb Bb F F', c: 'Bb F Eb C', b: 'Dm Eb Bb F', so: 'Bb C Dm F', o: 'Bb F Bb Bb' },
  Cm1: { i: 'Cm Fm Bb Eb', v: 'Cm Fm Bb Eb', p: 'Fm Gm Cm Bb', c: 'Cm Fm Bb Eb', b: 'Fm Cm Bb Eb', so: 'Cm Fm Bb Eb', o: 'Cm Bb Cm Cm' },

  // Power-chord patterns for heavier songs
  EmP: { i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5' },
  EmP2: { i: 'E5 E5 F5 E5', v: 'E5 E5 F5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5' },
  EmP3: { i: 'E5 G5 E5 A5', v: 'E5 G5 E5 A5', p: 'C5 D5 E5 E5', c: 'E5 G5 B5 A5', b: 'F5 E5 D5 D5', so: 'E5 G5 A5 E5', o: 'E5 E5 E5 E5' },
  DmP: { i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 F5 D5 D5', o: 'D5 D5 D5 D5' },
  DmP2: { i: 'D5 F5 D5 D5', v: 'D5 F5 D5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5' },
  DmP3: { i: 'D5 F5 G5 D5', v: 'D5 F5 G5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 Bb5 C5', b: 'F5 G5 A5 D5', so: 'D5 F5 G5 A5', o: 'D5 D5 D5 D5' },
  BmP: { i: 'B5 B5 D5 B5', v: 'B5 B5 D5 B5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 E5 B5 B5', so: 'B5 B5 D5 D5', o: 'B5 B5 B5 B5' },
  BmP2: { i: 'B5 B5 C5 B5', v: 'B5 B5 C5 B5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 C5 B5 B5', so: 'B5 B5 C5 D5', o: 'B5 B5 B5 B5' },
  AmP: { i: 'A5 A5 C5 A5', v: 'A5 A5 C5 A5', p: 'F5 G5 A5 A5', c: 'A5 C5 D5 E5', b: 'F5 G5 A5 A5', so: 'A5 A5 C5 D5', o: 'A5 A5 A5 A5' },
  AmP2: { i: 'A5 C5 A5 D5', v: 'A5 C5 A5 D5', p: 'F5 G5 A5 A5', c: 'A5 C5 E5 D5', b: 'G5 F5 E5 E5', so: 'A5 C5 D5 A5', o: 'A5 A5 A5 A5' },
  CsharpP: { i: 'C#5 C#5 E5 C#5', v: 'C#5 C#5 E5 C#5', p: 'A5 B5 C#5 C#5', c: 'C#5 E5 B5 C#5', b: 'A5 B5 C#5 C#5', so: 'C#5 C#5 E5 C#5', o: 'C#5 C#5 C#5 C#5' },
  CsharpP2: { i: 'C#5 E5 C#5 C#5', v: 'C#5 E5 C#5 C#5', p: 'A5 B5 C#5 C#5', c: 'C#5 E5 F#5 Ab5', b: 'E5 F#5 Ab5 Ab5', so: 'C#5 E5 F#5 C#5', o: 'C#5 C#5 C#5 C#5' },
  FsharpP: { i: 'F#5 F#5 A5 F#5', v: 'F#5 F#5 A5 F#5', p: 'D5 E5 F#5 F#5', c: 'F#5 A5 B5 C#5', b: 'D5 E5 F#5 F#5', so: 'F#5 F#5 A5 F#5', o: 'F#5 F#5 F#5 F#5' },
  FsharpP2: { i: 'F#5 A5 F#5 F#5', v: 'F#5 A5 F#5 F#5', p: 'D5 E5 F#5 F#5', c: 'F#5 A5 B5 C#5', b: 'E5 F#5 C#5 C#5', so: 'F#5 A5 B5 F#5', o: 'F#5 F#5 F#5 F#5' },
  G5P: { i: 'G5 G5 F5 G5', v: 'G5 G5 F5 G5', p: 'C5 D5 G5 G5', c: 'G5 Bb5 F5 G5', b: 'Eb5 F5 G5 G5', so: 'G5 Bb5 C5 G5', o: 'G5 G5 G5 G5' },
  G5P2: { i: 'G5 F5 G5 F5', v: 'G5 F5 G5 F5', p: 'C5 Bb5 G5 G5', c: 'G5 Bb5 C5 D5', b: 'F5 Eb5 C5 D5', so: 'G5 Bb5 F5 G5', o: 'G5 G5 G5 G5' },
  E5P: { i: 'E5 E5 A5 E5', v: 'E5 E5 A5 E5', p: 'G5 A5 E5 E5', c: 'E5 G5 A5 B5', b: 'C5 D5 E5 E5', so: 'E5 A5 B5 E5', o: 'E5 E5 E5 E5' },
  E5P2: { i: 'E5 E5 D5 E5', v: 'E5 E5 D5 E5', p: 'G5 A5 E5 E5', c: 'E5 G5 A5 B5', b: 'A5 G5 E5 E5', so: 'E5 D5 G5 A5', o: 'E5 E5 E5 E5' },
  F5P: { i: 'F5 F5 Eb5 F5', v: 'F5 F5 Eb5 F5', p: 'Bb5 C5 F5 F5', c: 'F5 Ab5 Bb5 C5', b: 'Eb5 F5 C5 C5', so: 'F5 Ab5 Bb5 F5', o: 'F5 F5 F5 F5' },
  F5P2: { i: 'F5 Eb5 F5 F5', v: 'F5 Eb5 F5 F5', p: 'Bb5 C5 F5 F5', c: 'F5 Ab5 Bb5 C5', b: 'C5 Bb5 Ab5 F5', so: 'F5 Ab5 C5 F5', o: 'F5 F5 F5 F5' },
  C5P: { i: 'C5 C5 Eb5 C5', v: 'C5 C5 Eb5 C5', p: 'F5 G5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'Ab5 Bb5 C5 C5', so: 'C5 Eb5 F5 C5', o: 'C5 C5 C5 C5' },
  C5P2: { i: 'C5 Eb5 C5 F5', v: 'C5 Eb5 C5 F5', p: 'G5 Ab5 C5 C5', c: 'C5 Eb5 F5 G5', b: 'Bb5 Ab5 G5 C5', so: 'C5 Eb5 F5 C5', o: 'C5 C5 C5 C5' },
  B5P: { i: 'B5 B5 D5 B5', v: 'B5 B5 D5 B5', p: 'E5 F#5 B5 B5', c: 'B5 D5 E5 F#5', b: 'G5 A5 B5 B5', so: 'B5 D5 E5 B5', o: 'B5 B5 B5 B5' },
  B5P2: { i: 'B5 D5 B5 E5', v: 'B5 D5 B5 E5', p: 'G5 A5 B5 B5', c: 'B5 D5 F#5 E5', b: 'A5 G5 F#5 B5', so: 'B5 D5 E5 F#5', o: 'B5 B5 B5 B5' },
  Ab5P: { i: 'Ab5 Ab5 F#5 Ab5', v: 'Ab5 Ab5 F#5 Ab5', p: 'C#5 Eb5 Ab5 Ab5', c: 'Ab5 B5 C#5 Eb5', b: 'F#5 Ab5 Eb5 Eb5', so: 'Ab5 B5 C#5 Ab5', o: 'Ab5 Ab5 Ab5 Ab5' },
  Bb5P: { i: 'Bb5 Bb5 Ab5 Bb5', v: 'Bb5 Bb5 Ab5 Bb5', p: 'Eb5 F5 Bb5 Bb5', c: 'Bb5 C#5 Eb5 F5', b: 'Ab5 Bb5 F5 F5', so: 'Bb5 C#5 Eb5 Bb5', o: 'Bb5 Bb5 Bb5 Bb5' },
  Eb5P: { i: 'Eb5 Eb5 Bb5 Eb5', v: 'Eb5 Eb5 Bb5 Eb5', p: 'Ab5 Bb5 Eb5 Eb5', c: 'Eb5 F#5 Ab5 Bb5', b: 'C#5 Eb5 Bb5 Bb5', so: 'Eb5 F#5 Ab5 Eb5', o: 'Eb5 Eb5 Eb5 Eb5' }
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Slipknot (2)
  ['all-out-life', 'All Out Life', 'Slipknot', 'D minor', 100, 4, 'DmP3', 'REP_LONG', 'DROP_B_POWER', 'Em G D A'],
  ['gently-slipknot', 'Gently', 'Slipknot', 'E minor', 80, 4, 'EmP', 'REP_LONG', 'DROP_B_POWER', 'Em G D A'],

  // Rage Against The Machine (2)
  ['kick-out-the-jams', 'Kick Out the Jams', 'Rage Against The Machine', 'E minor', 152, 3, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['the-ghost-of-tom-joad', 'The Ghost of Tom Joad', 'Rage Against The Machine', 'E minor', 92, 3, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],

  // Metallica (2)
  ['i-disappear', 'I Disappear', 'Metallica', 'E minor', 100, 4, 'EmP2', 'REP_LONG', 'LOW_POWER', 'Em G A D'],
  ['the-outlaw-torn', 'The Outlaw Torn', 'Metallica', 'E minor', 80, 2, 'Em1', 'REP_LONG', 'EB_OPEN', 'Em C G D'],

  // Pantera (2)
  ['becoming-pantera', 'Becoming', 'Pantera', 'D minor', 135, 4, 'DmP3', 'REP_LONG', 'D_STD_POWER', 'Dm F C G'],
  ['hollow-pantera', 'Hollow', 'Pantera', 'D minor', 95, 3, 'DmP', 'REP80', 'D_STD_POWER', 'Dm F C G'],

  // Korn (2)
  ["yall-want-a-single", "Y'All Want a Single", 'Korn', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_A_POWER', 'Dm F C G'],
  ['somebody-someone', 'Somebody Someone', 'Korn', 'E minor', 84, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // System Of A Down (2)
  ['innervision', 'Innervision', 'System Of A Down', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['lost-in-hollywood', 'Lost in Hollywood', 'System Of A Down', 'E minor', 94, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Deftones (2)
  ['passenger-deftones', 'Passenger', 'Deftones', 'A minor', 100, 3, 'AmP2', 'REP88', 'DROP_CS_POWER', 'Am F C G'],
  ["youve-seen-the-butcher", "You've Seen the Butcher", 'Deftones', 'E minor', 108, 3, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],

  // Tool (2)
  ['pushit-tool', 'Pushit', 'Tool', 'D minor', 92, 4, 'DmP3', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['the-grudge', 'The Grudge', 'Tool', 'D minor', 105, 4, 'DmP', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Alice In Chains (2)
  ['love-hate-love', 'Love, Hate, Love', 'Alice In Chains', 'E minor', 65, 2, 'Em1', 'REP88', 'EB_OPEN', 'Em C G D'],
  ['sludge-factory', 'Sludge Factory', 'Alice In Chains', 'E minor', 75, 2, 'Em3', 'REP88', 'DROP_DB_POWER', 'Em G D A'],

  // Soundgarden (2)
  ['fourth-of-july', '4th of July', 'Soundgarden', 'E minor', 104, 3, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['hands-all-over', 'Hands All Over', 'Soundgarden', 'E minor', 115, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Nirvana (2)
  ['frances-farmer', 'Frances Farmer Will Have Her Revenge on Seattle', 'Nirvana', 'D minor', 125, 2, 'Dm1', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['negative-creep', 'Negative Creep', 'Nirvana', 'D minor', 160, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Marilyn Manson (2)
  ['coma-white', 'Coma White', 'Marilyn Manson', 'E minor', 86, 2, 'Em1', 'REP88', 'EB_OPEN', 'Em C G D'],
  ['mobscene', 'mOBSCENE', 'Marilyn Manson', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Ice Nine Kills (2)
  ['meat-and-greet', 'Meat & Greet', 'Ice Nine Kills', 'D minor', 140, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['merry-axe-mas', 'Merry Axe-Mas', 'Ice Nine Kills', 'E minor', 160, 4, 'EmP', 'REP_LONG', 'DROP_B_POWER', 'Em G D A'],

  // Limp Bizkit (2)
  ['hot-dog-limp-bizkit', 'Hot Dog', 'Limp Bizkit', 'E minor', 96, 3, 'EmP3', 'REP80', 'LOW_POWER', 'Em G D A'],
  ['show-me-what-you-got', 'Show Me What You Got', 'Limp Bizkit', 'D minor', 110, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Staind (2)
  ['price-to-play', 'Price to Play', 'Staind', 'E minor', 100, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['for-you-staind', 'For You', 'Staind', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],

  // Godsmack (2)
  ['bad-religion-godsmack', 'Bad Religion', 'Godsmack', 'D minor', 126, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['greed-godsmack', 'Greed', 'Godsmack', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Five Finger Death Punch (2)
  ['lift-me-up', 'Lift Me Up', 'Five Finger Death Punch', 'E minor', 90, 3, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['sham-pain', 'Sham Pain', 'Five Finger Death Punch', 'D minor', 156, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Audioslave (2)
  ['set-it-off-audioslave', 'Set It Off', 'Audioslave', 'E minor', 130, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dandelion', 'Dandelion', 'Audioslave', 'G major', 92, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Seether (2)
  ['gasoline-seether', 'Gasoline', 'Seether', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['rise-above-this', 'Rise Above This', 'Seether', 'G major', 96, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Breaking Benjamin (2)
  ['polyamorous', 'Polyamorous', 'Breaking Benjamin', 'D minor', 150, 3, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['blow-me-away', 'Blow Me Away', 'Breaking Benjamin', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Three Days Grace (2)
  ['just-like-you', 'Just Like You', 'Three Days Grace', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['time-of-dying', 'Time of Dying', 'Three Days Grace', 'E minor', 112, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Shinedown (2)
  ['forty-five', '45', 'Shinedown', 'E minor', 139, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cut-the-cord', 'Cut the Cord', 'Shinedown', 'D minor', 136, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Papa Roach (2)
  ['forever-papa-roach', 'Forever', 'Papa Roach', 'E minor', 150, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['to-be-loved', 'To Be Loved', 'Papa Roach', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Skillet (2)
  ['awake-and-alive', 'Awake and Alive', 'Skillet', 'D minor', 132, 3, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['comatose', 'Comatose', 'Skillet', 'E minor', 144, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Stone Sour (2)
  ['absolute-zero', 'Absolute Zero', 'Stone Sour', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['inhale', 'Inhale', 'Stone Sour', 'E minor', 81, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Mudvayne (2)
  ['death-blooms', 'Death Blooms', 'Mudvayne', 'D minor', 124, 4, 'DmP3', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['determined-mudvayne', 'Determined', 'Mudvayne', 'D minor', 160, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Lamb of God (2)
  ['redneck', 'Redneck', 'Lamb of God', 'D minor', 132, 4, 'DmP', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['walk-with-me-in-hell', 'Walk with Me in Hell', 'Lamb of God', 'D minor', 168, 4, 'DmP3', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],

  // Bullet for My Valentine (2)
  ['scream-aim-fire', 'Scream Aim Fire', 'Bullet for My Valentine', 'E minor', 160, 4, 'EmP2', 'REP_LONG', 'DROP_C_POWER', 'Em G D A'],
  ['waking-the-demon', 'Waking the Demon', 'Bullet for My Valentine', 'D minor', 180, 4, 'DmP3', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],

  // Avenged Sevenfold (2)
  ['afterlife-avenged', 'Afterlife', 'Avenged Sevenfold', 'D minor', 120, 4, 'DmP2', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['beast-and-the-harlot', 'Beast and the Harlot', 'Avenged Sevenfold', 'D minor', 180, 4, 'DmP', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],

  // Bring Me The Horizon (2)
  ['shadow-moses', 'Shadow Moses', 'Bring Me The Horizon', 'D minor', 132, 4, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['sleepwalking', 'Sleepwalking', 'Bring Me The Horizon', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Sleep Token (2)
  ['chokehold', 'Chokehold', 'Sleep Token', 'D minor', 112, 3, 'DmP2', 'REP88', 'DROP_CS_POWER', 'Dm F C G'],
  ['the-love-you-want', 'The Love You Want', 'Sleep Token', 'E minor', 128, 3, 'EmP3', 'REP88', 'DROP_CS_POWER', 'Em G D A'],

  // Ghost (2)
  ['rats-ghost', 'Rats', 'Ghost', 'E minor', 128, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['call-me-little-sunshine', 'Call Me Little Sunshine', 'Ghost', 'D minor', 126, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Halestorm (2)
  ['uncomfortable-halestorm', 'Uncomfortable', 'Halestorm', 'D minor', 138, 3, 'DmP3', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['familiar-taste-of-poison', 'Familiar Taste of Poison', 'Halestorm', 'E minor', 82, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Evanescence (2)
  ["everybodys-fool", "Everybody's Fool", 'Evanescence', 'D minor', 100, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['my-heart-is-broken', 'My Heart Is Broken', 'Evanescence', 'E minor', 96, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // The Pretty Reckless (2)
  ['heaven-knows', 'Heaven Knows', 'The Pretty Reckless', 'G major', 124, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['death-by-rock-and-roll', 'Death by Rock and Roll', 'The Pretty Reckless', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Alice Cooper (2)
  ['poison-alice-cooper', 'Poison', 'Alice Cooper', 'E minor', 104, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['no-more-mr-nice-guy', 'No More Mr. Nice Guy', 'Alice Cooper', 'E major', 126, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],

  // Alter Bridge (2)
  ['metalingus', 'Metalingus', 'Alter Bridge', 'D minor', 148, 4, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['isolation-alter-bridge', 'Isolation', 'Alter Bridge', 'E minor', 128, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Dio (2)
  ['rainbow-in-the-dark', 'Rainbow in the Dark', 'Dio', 'E minor', 118, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-last-in-line', 'The Last in Line', 'Dio', 'E minor', 108, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Gojira (2)
  ['flying-whales', 'Flying Whales', 'Gojira', 'D minor', 120, 4, 'DmP3', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['silvera', 'Silvera', 'Gojira', 'D minor', 140, 4, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Machine Head (2)
  ['imperium-machine-head', 'Imperium', 'Machine Head', 'E minor', 132, 4, 'EmP', 'REP_LONG', 'DROP_B_POWER', 'Em G D A'],
  ['ten-ton-hammer', 'Ten Ton Hammer', 'Machine Head', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Mastodon (2)
  ['oblivion-mastodon', 'Oblivion', 'Mastodon', 'D minor', 120, 3, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['colony-of-birchmen', 'Colony of Birchmen', 'Mastodon', 'D minor', 132, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // KISS (2)
  ['detroit-rock-city', 'Detroit Rock City', 'KISS', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['shout-it-out-loud', 'Shout It Out Loud', 'KISS', 'E major', 128, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],

  // Falling in Reverse (2)
  ['the-drug-in-me-is-you', 'The Drug in Me Is You', 'Falling in Reverse', 'D minor', 160, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['watch-the-world-burn', 'Watch the World Burn', 'Falling in Reverse', 'D minor', 150, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Static-X (2)
  ['the-only-static-x', 'The Only', 'Static-X', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ["im-with-stupid", "I'm with Stupid", 'Static-X', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Hollywood Undead (2)
  ['everywhere-i-go', 'Everywhere I Go', 'Hollywood Undead', 'D minor', 128, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['bullet-hollywood-undead', 'Bullet', 'Hollywood Undead', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Chevelle (2)
  ['vitamin-r', 'Vitamin R (Leading Us Along)', 'Chevelle', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['hats-off-to-the-bull', 'Hats Off to the Bull', 'Chevelle', 'D minor', 136, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Drowning Pool (2)
  ['sinner-drowning-pool', 'Sinner', 'Drowning Pool', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['step-up-drowning-pool', 'Step Up', 'Drowning Pool', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // I Prevail (2)
  ['scars-i-prevail', 'Scars', 'I Prevail', 'E minor', 128, 3, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['stuck-in-your-head', 'Stuck in Your Head', 'I Prevail', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // In This Moment (2)
  ['black-widow-itm', 'Black Widow', 'In This Moment', 'D minor', 120, 3, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['adrenalize', 'Adrenalize', 'In This Moment', 'E minor', 132, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Parkway Drive (2)
  ['romance-is-dead', 'Romance Is Dead', 'Parkway Drive', 'D minor', 160, 4, 'DmP3', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['wild-eyes', 'Wild Eyes', 'Parkway Drive', 'D minor', 170, 4, 'DmP2', 'REP_LONG', 'DROP_B_POWER', 'Dm F C G']
];

const HARD_OPEN = {
  1: 'A slow, gentle song with open chords and space.',
  2: 'A steady acoustic strum with clean chord changes.',
  3: 'A quicker strum with barre chords and tight changes.',
  4: 'A fast, demanding strum with big chord leaps.'
};
const HARD_POWER = {
  1: 'A slow, heavy riff with simple power chords.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
const LEARN_OPEN = {
  1: 'Start with the first two chords. Strum slowly and let each chord ring.',
  2: 'Loop the verse chords slowly. Keep the strum even.',
  3: 'Loop the main changes at half speed before adding the chorus.',
  4: 'Start very slowly and keep the chord changes clean.'
};
const LEARN_POWER = {
  1: 'Chug the first power chord slowly. Add the next chord when ready.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION8_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION8_PATTERNS[pattern];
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

export const EXPANSION8_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
