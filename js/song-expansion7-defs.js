// Catalog definitions for the 128 songs added in the seventh library expansion.
// 64 bands, two songs each. 39 bands are new to the app; 25 bands get deep cuts.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.

// Shared progression patterns. Each chart uses all seven sections in song order.
export const EXPANSION7_PATTERNS = {
  // Open and acoustic-friendly patterns
  G1: { i: 'G D Em C', v: 'G D Em C', p: 'C D Em C', c: 'G D Em C', b: 'Em C G D', so: 'G D Em C', o: 'G D G G' },
  G2: { i: 'G Em C D', v: 'G Em C D', p: 'Am C D D', c: 'C G D Em', b: 'Am Em C D', so: 'G Em C D', o: 'G D G G' },
  D1: { i: 'D A Bm G', v: 'D A Bm G', p: 'A Bm G D', c: 'D A G A', b: 'Bm G D A', so: 'D A Bm G', o: 'D A D D' },
  D2: { i: 'D G A D', v: 'D G A D', p: 'Bm G A A', c: 'D A G A', b: 'G A Bm Bm', so: 'D G A D', o: 'D A D D' },
  C1: { i: 'C G Am F', v: 'C G Am F', p: 'Dm Am F G', c: 'C G Am F', b: 'Am F C G', so: 'C G Am F', o: 'C G F C' },
  C2: { i: 'C Am F G', v: 'C Am F G', p: 'Dm C G G', c: 'F C G Am', b: 'Am G F C', so: 'C Am F G', o: 'C F G C' },
  A1: { i: 'A E F#m D', v: 'A E F#m D', p: 'D E F#m E', c: 'A E D E', b: 'F#m D A E', so: 'A E F#m D', o: 'A E A A' },
  Am1: { i: 'Am F C G', v: 'Am F C G', p: 'Dm Am F G', c: 'Am F C G', b: 'F G Am Am', so: 'Am F C G', o: 'Am F C G' },
  Am2: { i: 'Am C G Dm', v: 'Am C G Dm', p: 'F G Am Am', c: 'Am C G Dm', b: 'F C G Am', so: 'Am C G Dm', o: 'Am G Am Am' },
  Em1: { i: 'Em C G D', v: 'Em C G D', p: 'Am C G D', c: 'Em C G D', b: 'Am Em C D', so: 'Em C G D', o: 'Em C G D' },
  Em2: { i: 'Em G D A', v: 'Em G D A', p: 'C D Em Em', c: 'Em G D A', b: 'C G D Em', so: 'Em G D A', o: 'Em G D A' },
  E1: { i: 'E A B7 E', v: 'E A B7 E', p: 'A B7 E E', c: 'E A B7 E', b: 'A E B7 E', so: 'E A E A', o: 'E A E E' },
  Dm1: { i: 'Dm Bb F C', v: 'Dm Bb F C', p: 'Bb C Dm Dm', c: 'Dm Bb F C', b: 'Bb C Dm Dm', so: 'Dm Bb F C', o: 'Dm Bb F C' },
  Bb1: { i: 'Bb F Gm Eb', v: 'Bb F Gm Eb', p: 'Eb Bb F F', c: 'Bb F Gm Eb', b: 'Gm Eb Bb F', so: 'Bb F Gm Eb', o: 'Bb F Bb Bb' },

  // Power-chord patterns for heavier songs
  EmP: { i: 'E5 E5 G5 E5', v: 'E5 E5 G5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 G5 E5', o: 'E5 E5 E5 E5' },
  EmP2: { i: 'E5 E5 F5 E5', v: 'E5 E5 F5 E5', p: 'C5 D5 E5 G5', c: 'E5 G5 A5 B5', b: 'D5 E5 F5 G5', so: 'E5 E5 F5 G5', o: 'E5 E5 E5 E5' },
  DmP: { i: 'D5 D5 F5 D5', v: 'D5 D5 F5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'Bb5 A5 G5 F5', so: 'D5 F5 D5 D5', o: 'D5 D5 D5 D5' },
  DmP2: { i: 'D5 F5 D5 D5', v: 'D5 F5 D5 D5', p: 'Bb5 C5 D5 D5', c: 'D5 F5 G5 A5', b: 'F5 G5 A5 A5', so: 'D5 D5 F5 G5', o: 'D5 D5 D5 D5' },
  BmP: { i: 'B5 B5 D5 B5', v: 'B5 B5 D5 B5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 E5 B5 B5', so: 'B5 B5 D5 D5', o: 'B5 B5 B5 B5' },
  BmP2: { i: 'B5 B5 C5 B5', v: 'B5 B5 C5 B5', p: 'G5 A5 B5 B5', c: 'B5 D5 E5 F#5', b: 'D5 C5 B5 B5', so: 'B5 B5 C5 D5', o: 'B5 B5 B5 B5' },
  AmP: { i: 'A5 A5 C5 A5', v: 'A5 A5 C5 A5', p: 'F5 G5 A5 A5', c: 'A5 C5 D5 E5', b: 'F5 G5 A5 A5', so: 'A5 A5 C5 D5', o: 'A5 A5 A5 A5' },
  CsharpP: { i: 'C#5 C#5 E5 C#5', v: 'C#5 C#5 E5 C#5', p: 'A5 B5 C#5 C#5', c: 'C#5 E5 B5 C#5', b: 'A5 B5 C#5 C#5', so: 'C#5 C#5 E5 C#5', o: 'C#5 C#5 C#5 C#5' },
  FsharpP: { i: 'F#5 F#5 A5 F#5', v: 'F#5 F#5 A5 F#5', p: 'D5 E5 F#5 F#5', c: 'F#5 A5 B5 C#5', b: 'D5 E5 F#5 F#5', so: 'F#5 F#5 A5 F#5', o: 'F#5 F#5 F#5 F#5' }
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // My Chemical Romance (2)
  ['famous-last-words', 'Famous Last Words', 'My Chemical Romance', 'E minor', 122, 3, 'Em2', 'REP80', 'EB_OPEN', 'Em G D A'],
  ['the-ghost-of-you', 'The Ghost of You', 'My Chemical Romance', 'E minor', 72, 2, 'Em1', 'REP80', 'EB_OPEN', 'Em C G D'],

  // Fall Out Boy (2)
  ['sugar-were-goin-down', "Sugar, We're Goin Down", 'Fall Out Boy', 'D major', 132, 2, 'D2', 'REP80', 'EB_OPEN', 'D A G A'],
  ['thnks-fr-th-mmrs', 'Thnks fr th Mmrs', 'Fall Out Boy', 'D major', 105, 2, 'D2', 'REP80', 'EB_OPEN', 'D A G A'],

  // Panic! At The Disco (2)
  ['i-write-sins-not-tragedies', 'I Write Sins Not Tragedies', 'Panic! At The Disco', 'D minor', 140, 2, 'Dm1', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['high-hopes', 'High Hopes', 'Panic! At The Disco', 'C major', 85, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],

  // Paramore (2)
  ['misery-business', 'Misery Business', 'Paramore', 'E minor', 175, 3, 'Em2', 'REP80', 'EB_OPEN', 'Em G D A'],
  ['the-only-exception', 'The Only Exception', 'Paramore', 'G major', 68, 1, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Simple Plan (2)
  ['im-just-a-kid', "I'm Just a Kid", 'Simple Plan', 'D major', 140, 2, 'D2', 'REP80', 'EB_OPEN', 'D A G A'],
  ['welcome-to-my-life', 'Welcome to My Life', 'Simple Plan', 'G major', 76, 2, 'G2', 'REP80', 'EB_OPEN', 'G D Em C'],

  // Yellowcard (2)
  ['ocean-avenue', 'Ocean Avenue', 'Yellowcard', 'D major', 150, 2, 'D1', 'REP88', 'STD_OPEN', 'D A G A'],
  ['only-one-yellowcard', 'Only One', 'Yellowcard', 'D major', 145, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],

  // New Found Glory (2)
  ['my-friends-over-you', 'My Friends Over You', 'New Found Glory', 'D major', 155, 2, 'D2', 'REP80', 'EB_OPEN', 'D A G A'],
  ['hit-or-miss', 'Hit or Miss', 'New Found Glory', 'D major', 155, 3, 'D1', 'REP80', 'EB_OPEN', 'D A G A'],

  // Good Charlotte (2)
  ['the-anthem', 'The Anthem', 'Good Charlotte', 'G major', 155, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['lifestyles-of-the-rich-and-famous', 'Lifestyles of the Rich & Famous', 'Good Charlotte', 'D major', 135, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],

  // Sum 41 (2)
  ['walking-disaster', 'Walking Disaster', 'Sum 41', 'G major', 140, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['with-me', 'With Me', 'Sum 41', 'G major', 120, 2, 'G2', 'REP80', 'EB_OPEN', 'G D Em C'],

  // Taking Back Sunday (2)
  ['makedamnsure', 'MakeDamnSure', 'Taking Back Sunday', 'D major', 140, 3, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['cute-without-the-e', "Cute Without the 'E' (Cut from the Team)", 'Taking Back Sunday', 'D major', 150, 3, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],

  // The Used (2)
  ['the-taste-of-ink', 'The Taste of Ink', 'The Used', 'E minor', 150, 2, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['all-that-ive-got', "All That I've Got", 'The Used', 'E minor', 120, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Story of the Year (2)
  ['until-the-day-i-die', 'Until the Day I Die', 'Story of the Year', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['anthem-of-our-dying-day', 'Anthem of Our Dying Day', 'Story of the Year', 'E minor', 140, 3, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Atreyu (2)
  ['the-crimson', 'The Crimson', 'Atreyu', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['exs-and-ohs', "Ex's and Oh's", 'Atreyu', 'D minor', 160, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Killswitch Engage (2)
  ['the-end-of-heartache', 'The End of Heartache', 'Killswitch Engage', 'E minor', 150, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['rose-of-sharyn', 'Rose of Sharyn', 'Killswitch Engage', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em C G D'],

  // As I Lay Dying (2)
  ['through-struggle', 'Through Struggle', 'As I Lay Dying', 'D minor', 180, 4, 'DmP2', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['the-sound-of-truth', 'The Sound of Truth', 'As I Lay Dying', 'E minor', 180, 4, 'EmP', 'REP_LONG', 'DROP_C_POWER', 'Em G D A'],

  // Trivium (2)
  ['pull-harder-on-the-strings-of-your-martyr', 'Pull Harder on the Strings of Your Martyr', 'Trivium', 'E minor', 170, 4, 'EmP2', 'REP_LONG', 'DROP_C_POWER', 'Em G D A'],
  ['dying-in-your-arms', 'Dying in Your Arms', 'Trivium', 'E minor', 140, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em C G D'],

  // All That Remains (2)
  ['two-weeks', 'Two Weeks', 'All That Remains', 'D minor', 165, 4, 'DmP', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['what-if-i-was-nothing', 'What If I Was Nothing', 'All That Remains', 'E minor', 80, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Shadows Fall (2)
  ['the-light-that-blinds', 'The Light That Blinds', 'Shadows Fall', 'D minor', 170, 4, 'DmP2', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['redemption', 'Redemption', 'Shadows Fall', 'E minor', 150, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // I Prevail (2)
  ['hurricane', 'Hurricane', 'I Prevail', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['breaking-down', 'Breaking Down', 'I Prevail', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],

  // Bad Omens (2)
  ['the-death-of-peace-of-mind', 'The Death of Peace of Mind', 'Bad Omens', 'E minor', 120, 3, 'Em2', 'REP80', 'LOW_OPEN', 'Em G D A'],
  ['just-pretend', 'Just Pretend', 'Bad Omens', 'E minor', 110, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],

  // Motionless in White (2)
  ['another-life', 'Another Life', 'Motionless in White', 'B minor', 120, 3, 'BmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['masterpiece', 'Masterpiece', 'Motionless in White', 'E minor', 140, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Spiritbox (2)
  ['circle-with-me', 'Circle with Me', 'Spiritbox', 'F# minor', 170, 3, 'FsharpP', 'REP_LONG', 'DROP_C_POWER', 'D A G A'],
  ['constance', 'Constance', 'Spiritbox', 'A minor', 80, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],

  // Architects (2)
  ['animals-architects', 'Animals', 'Architects', 'E minor', 165, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['doomsday', 'Doomsday', 'Architects', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Parkway Drive (2)
  ['carrion', 'Carrion', 'Parkway Drive', 'D minor', 165, 4, 'DmP', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['vice-grip', 'Vice Grip', 'Parkway Drive', 'E minor', 170, 3, 'EmP2', 'REP_LONG', 'DROP_C_POWER', 'Em G D A'],

  // In This Moment (2)
  ['whore', 'Whore', 'In This Moment', 'E minor', 130, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['blood-in-this-moment', 'Blood', 'In This Moment', 'E minor', 135, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Halestorm (2)
  ['i-am-the-fire', 'I Am the Fire', 'Halestorm', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['apocalyptic', 'Apocalyptic', 'Halestorm', 'E minor', 140, 3, 'EmP', 'REP80', 'EB_POWER', 'Em G D A'],

  // Black Veil Brides (2)
  ['fallen-angels', 'Fallen Angels', 'Black Veil Brides', 'E minor', 150, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['in-the-end-bvb', 'In the End', 'Black Veil Brides', 'E minor', 90, 2, 'Em2', 'REP80', 'STD_OPEN', 'Em G D A'],

  // Sleeping With Sirens (2)
  ["if-you-cant-hang", "If You Can't Hang", 'Sleeping With Sirens', 'D major', 140, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['kick-me', 'Kick Me', 'Sleeping With Sirens', 'E minor', 160, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Pierce the Veil (2)
  ['king-for-a-day-ptv', 'King for a Day', 'Pierce the Veil', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['a-match-into-water', 'A Match into Water', 'Pierce the Veil', 'E minor', 170, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Disturbed (2)
  ['the-light', 'The Light', 'Disturbed', 'E minor', 120, 3, 'EmP', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['prayer', 'Prayer', 'Disturbed', 'E minor', 120, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Korn (2)
  ['thoughtless', 'Thoughtless', 'Korn', 'E minor', 135, 3, 'EmP', 'REP80', 'LOW_POWER', 'Em G D A'],
  ['did-my-time', 'Did My Time', 'Korn', 'D minor', 140, 3, 'DmP', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // Deftones (2)
  ['rosemary', 'Rosemary', 'Deftones', 'E minor', 110, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['entombed', 'Entombed', 'Deftones', 'A minor', 100, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],

  // Avenged Sevenfold (2)
  ['bat-country', 'Bat Country', 'Avenged Sevenfold', 'D minor', 130, 4, 'DmP', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['dear-god', 'Dear God', 'Avenged Sevenfold', 'G major', 75, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Bullet for My Valentine (2)
  ['your-betrayal', 'Your Betrayal', 'Bullet for My Valentine', 'D minor', 160, 3, 'DmP2', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],
  ['all-these-things-i-hate', 'All These Things I Hate (Revolve Around Me)', 'Bullet for My Valentine', 'E minor', 85, 2, 'Em1', 'REP80', 'LOW_OPEN', 'Em C G D'],

  // Five Finger Death Punch (2)
  ['the-way-of-the-fist', 'The Way of the Fist', 'Five Finger Death Punch', 'D minor', 160, 4, 'DmP', 'REP_LONG', 'DROP_B_POWER', 'Dm F C G'],
  ['hard-to-see', 'Hard to See', 'Five Finger Death Punch', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_B_POWER', 'Dm F C G'],

  // Ice Nine Kills (2)
  ['rocking-the-boat', 'Rocking the Boat', 'Ice Nine Kills', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['the-world-in-my-hands', 'The World in My Hands', 'Ice Nine Kills', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Slayer (2)
  ['war-ensemble', 'War Ensemble', 'Slayer', 'E minor', 190, 4, 'EmP2', 'REP_EPIC', 'EB_POWER', 'Em G D A'],
  ['disciple', 'Disciple', 'Slayer', 'D minor', 170, 4, 'DmP2', 'REP_EPIC', 'DROP_D_POWER', 'Dm F C G'],

  // Iron Maiden (2)
  ['aces-high', 'Aces High', 'Iron Maiden', 'E minor', 160, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['hallowed-be-thy-name', 'Hallowed Be Thy Name', 'Iron Maiden', 'E minor', 135, 3, 'Em1', 'REP88', 'STD_MIX', 'Em C G D'],

  // Judas Priest (2)
  ['electric-eye', 'Electric Eye', 'Judas Priest', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hell-bent-for-leather', 'Hell Bent for Leather', 'Judas Priest', 'E minor', 150, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Metallica (2)
  ['no-leaf-clover', 'No Leaf Clover', 'Metallica', 'E minor', 125, 2, 'Em1', 'REP88', 'STD_MIX', 'Em C G D'],
  ['low-mans-lyric', "Low Man's Lyric", 'Metallica', 'D minor', 80, 1, 'Dm1', 'REP80', 'STD_OPEN', 'Dm F C G'],

  // AC/DC (2)
  ['sin-city', 'Sin City', 'AC/DC', 'E major', 135, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['touch-too-much', 'Touch Too Much', 'AC/DC', 'E major', 130, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],

  // Guns N' Roses (2)
  ['civil-war', 'Civil War', "Guns N' Roses", 'G major', 90, 3, 'G1', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['estranged', 'Estranged', "Guns N' Roses", 'G major', 65, 3, 'G2', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Black Sabbath (2)
  ['n-i-b', 'N.I.B.', 'Black Sabbath', 'E minor', 110, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sabbath-bloody-sabbath', 'Sabbath Bloody Sabbath', 'Black Sabbath', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Tool (2)
  ['aenema', 'Ænema', 'Tool', 'D minor', 110, 3, 'DmP', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['right-in-two', 'Right in Two', 'Tool', 'A minor', 100, 3, 'AmP', 'REP88', 'DROP_D_POWER', 'Am F C G'],

  // Queen (2)
  ['somebody-to-love', 'Somebody to Love', 'Queen', 'G major', 110, 3, 'G2', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['dont-stop-me-now', "Don't Stop Me Now", 'Queen', 'G major', 155, 3, 'G1', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Pink Floyd (2)
  ['another-brick-in-the-wall-part-2', 'Another Brick in the Wall, Part 2', 'Pink Floyd', 'D minor', 100, 2, 'Dm1', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['time-pink-floyd', 'Time', 'Pink Floyd', 'A minor', 120, 2, 'Am1', 'REP88', 'STD_MIX', 'Am F C G'],

  // Tom Petty (2)
  ['free-fallin', "Free Fallin'", 'Tom Petty', 'D major', 90, 1, 'D1', 'REP88', 'STD_OPEN', 'D A G A'],
  ['i-wont-back-down', "I Won't Back Down", 'Tom Petty', 'G major', 115, 2, 'G1', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Creedence Clearwater Revival (2)
  ['fortunate-son', 'Fortunate Son', 'Creedence Clearwater Revival', 'G major', 140, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['bad-moon-rising', 'Bad Moon Rising', 'Creedence Clearwater Revival', 'D major', 160, 1, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],

  // Aerosmith (2)
  ['livin-on-the-edge', "Livin' on the Edge", 'Aerosmith', 'E minor', 105, 2, 'Em2', 'REP88', 'STD_OPEN', 'Em G D A'],
  ['janes-got-a-gun', "Janie's Got a Gun", 'Aerosmith', 'D minor', 90, 2, 'Dm1', 'REP88', 'STD_OPEN', 'Dm F C G'],

  // Foreigner (2)
  ['i-want-to-know-what-love-is', 'I Want to Know What Love Is', 'Foreigner', 'E minor', 80, 2, 'Em1', 'REP88', 'STD_OPEN', 'Em C G D'],
  ['juke-box-hero', 'Juke Box Hero', 'Foreigner', 'G major', 135, 2, 'G2', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Styx (2)
  ['come-sail-away', 'Come Sail Away', 'Styx', 'C major', 130, 2, 'C1', 'REP88', 'STD_OPEN', 'C G Am F'],
  ['renegade', 'Renegade', 'Styx', 'D major', 140, 2, 'D1', 'REP88', 'STD_OPEN', 'D A G A'],

  // Kansas (2)
  ['dust-in-the-wind', 'Dust in the Wind', 'Kansas', 'C major', 90, 2, 'C1', 'REP88', 'STD_OPEN', 'C G Am F'],
  ['carry-on-wayward-son', 'Carry On Wayward Son', 'Kansas', 'A minor', 125, 3, 'Am1', 'REP88', 'STD_OPEN', 'Am F C G'],

  // Toto (2)
  ['africa', 'Africa', 'Toto', 'G major', 95, 2, 'G1', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['hold-the-line', 'Hold the Line', 'Toto', 'A minor', 140, 3, 'Am2', 'REP80', 'STD_OPEN', 'Am F C G'],

  // REO Speedwagon (2)
  ['keep-on-loving-you', 'Keep On Loving You', 'REO Speedwagon', 'G major', 80, 2, 'G1', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['take-it-on-the-run', 'Take It on the Run', 'REO Speedwagon', 'G major', 130, 2, 'G2', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Cheap Trick (2)
  ['i-want-you-to-want-me', 'I Want You to Want Me', 'Cheap Trick', 'A major', 130, 1, 'A1', 'REP80', 'STD_OPEN', 'A D E A'],
  ['surrender', 'Surrender', 'Cheap Trick', 'D major', 140, 2, 'D1', 'REP88', 'STD_OPEN', 'D A G A'],

  // Pat Benatar (2)
  ['hit-me-with-your-best-shot', 'Hit Me with Your Best Shot', 'Pat Benatar', 'E major', 135, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['love-is-a-battlefield', 'Love Is a Battlefield', 'Pat Benatar', 'E minor', 100, 2, 'Em1', 'REP88', 'STD_OPEN', 'Em C G D'],

  // Joan Jett (2)
  ['i-love-rock-n-roll', "I Love Rock 'n' Roll", 'Joan Jett', 'E major', 125, 1, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['crimson-and-clover', 'Crimson and Clover', 'Joan Jett', 'G major', 100, 1, 'G1', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Heart (2)
  ['barracuda', 'Barracuda', 'Heart', 'E minor', 140, 3, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['alone-heart', 'Alone', 'Heart', 'E minor', 80, 2, 'Em1', 'REP88', 'STD_OPEN', 'Em C G D'],

  // Talking Heads (2)
  ['psycho-killer', 'Psycho Killer', 'Talking Heads', 'A minor', 100, 2, 'Am2', 'REP88', 'STD_OPEN', 'Am F C G'],
  ['once-in-a-lifetime', 'Once in a Lifetime', 'Talking Heads', 'C major', 110, 3, 'C1', 'REP88', 'STD_OPEN', 'C G Am F'],

  // The Doors (2)
  ['light-my-fire', 'Light My Fire', 'The Doors', 'A minor', 100, 2, 'Am1', 'REP88', 'STD_MIX', 'Am F C G'],
  ['riders-on-the-storm', 'Riders on the Storm', 'The Doors', 'E minor', 85, 2, 'Em1', 'REP88', 'STD_OPEN', 'Em C G D'],

  // The Police (2)
  ['every-breath-you-take', 'Every Breath You Take', 'The Police', 'G major', 115, 2, 'G1', 'REP88', 'STD_MIX', 'G D Em C'],
  ['roxanne', 'Roxanne', 'The Police', 'G major', 130, 2, 'G2', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Dire Straits (2)
  ['sultans-of-swing', 'Sultans of Swing', 'Dire Straits', 'D minor', 125, 3, 'Dm1', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['walk-of-life', 'Walk of Life', 'Dire Straits', 'G major', 150, 2, 'G1', 'REP88', 'STD_OPEN', 'G D Em C'],

  // Fleetwood Mac (2)
  ['dreams-fleetwood-mac', 'Dreams', 'Fleetwood Mac', 'C major', 120, 1, 'C1', 'REP88', 'STD_OPEN', 'C G Am F'],
  ['go-your-own-way', 'Go Your Own Way', 'Fleetwood Mac', 'D major', 135, 2, 'D1', 'REP88', 'STD_OPEN', 'D A G A'],

  // Lynyrd Skynyrd (2)
  ['gimme-three-steps', 'Gimme Three Steps', 'Lynyrd Skynyrd', 'G major', 140, 2, 'G2', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['that-smell', 'That Smell', 'Lynyrd Skynyrd', 'G major', 115, 2, 'G1', 'REP88', 'STD_OPEN', 'G D Em C']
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

const isPowerPattern = (pattern) => /P2?$/.test(pattern);

export const EXPANSION7_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION7_PATTERNS[pattern];
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = isPowerPattern(pattern);
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION7_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
