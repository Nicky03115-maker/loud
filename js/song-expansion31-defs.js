// Catalog definitions for the 100 songs added in the thirty-first library
// expansion (song batch 29). Spread across five lanes, ten bands and two songs
// each: funk rock and rap rock, prog rock and prog metal, guitar heroes and
// instrumental rock, 2010s and 2020s rock and metal, and 90s alternative rock.
// Every song was checked against the full library by title and artist before
// it was added. Songs are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Original tunings are stated in the matching chart note. Every chart
// has 11 sections.

import { EXPANSION30_PATTERNS } from './song-expansion30-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION31_PATTERNS = EXPANSION30_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Funk rock and rap rock
  ['by-the-way-red-hot-chili-peppers', 'By the Way', 'Red Hot Chili Peppers', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-zephyr-song-red-hot-chili-peppers', 'The Zephyr Song', 'Red Hot Chili Peppers', 'D major', 120, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['falling-to-pieces-faith-no-more', 'Falling to Pieces', 'Faith No More', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['we-care-a-lot-faith-no-more', 'We Care a Lot', 'Faith No More', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ["wynonas-big-brown-beaver-primus", "Wynona's Big Brown Beaver", 'Primus', 'D minor', 120, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['tommy-the-cat-primus', 'Tommy the Cat', 'Primus', 'E minor', 110, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['type-living-colour', 'Type', 'Living Colour', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['glamour-boys-living-colour', 'Glamour Boys', 'Living Colour', 'A major', 120, 3, 'A1', 'REP80', 'STD_MIX', 'A E D E'],
  ['come-original-311', 'Come Original', '311', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['creatures-for-a-while-311', 'Creatures (For a While)', '311', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['drive-incubus', 'Drive', 'Incubus', 'E minor', 100, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['pardon-me-incubus', 'Pardon Me', 'Incubus', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['goodbye-for-now-pod', 'Goodbye for Now', 'P.O.D.', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['rock-the-party-off-the-hook-pod', 'Rock the Party (Off the Hook)', 'P.O.D.', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['re-entry-limp-bizkit', 'Re-Entry', 'Limp Bizkit', 'E minor', 130, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['the-truth-limp-bizkit', 'The Truth', 'Limp Bizkit', 'D minor', 120, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['no-more-sorrow-linkin-park', 'No More Sorrow', 'Linkin Park', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['leave-out-all-the-rest-linkin-park', 'Leave Out All the Rest', 'Linkin Park', 'D minor', 120, 3, 'Dm2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['the-bad-touch-bloodhound-gang', 'The Bad Touch', 'Bloodhound Gang', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fire-water-burn-bloodhound-gang', 'Fire Water Burn', 'Bloodhound Gang', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Prog rock and prog metal
  ['breathe-in-the-air-pink-floyd', 'Breathe (In the Air)', 'Pink Floyd', 'E minor', 80, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em G D A'],
  ['learning-to-fly-pink-floyd', 'Learning to Fly', 'Pink Floyd', 'D major', 110, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['red-barchetta-rush', 'Red Barchetta', 'Rush', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['freewill-rush', 'Freewill', 'Rush', 'D major', 130, 4, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['roundabout-yes', 'Roundabout', 'Yes', 'E minor', 120, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['owner-of-a-lonely-heart-yes', 'Owner of a Lonely Heart', 'Yes', 'A minor', 130, 3, 'AmP2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['21st-century-schizoid-man-king-crimson', '21st Century Schizoid Man', 'King Crimson', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['red-king-crimson', 'Red', 'King Crimson', 'D minor', 140, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['turn-it-on-again-genesis', 'Turn It On Again', 'Genesis', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['invisible-touch-genesis', 'Invisible Touch', 'Genesis', 'C major', 120, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['aqualung-jethro-tull', 'Aqualung', 'Jethro Tull', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['locomotive-breath-jethro-tull', 'Locomotive Breath', 'Jethro Tull', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['take-the-time-dream-theater', 'Take the Time', 'Dream Theater', 'E minor', 140, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['under-a-glass-moon-dream-theater', 'Under a Glass Moon', 'Dream Theater', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['arriving-somewhere-but-not-here-porcupine-tree', 'Arriving Somewhere But Not Here', 'Porcupine Tree', 'E minor', 100, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['lazarus-porcupine-tree', 'Lazarus', 'Porcupine Tree', 'D major', 90, 3, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['the-moor-opeth', 'The Moor', 'Opeth', 'D minor', 120, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['deliverance-opeth', 'Deliverance', 'Opeth', 'E minor', 140, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['operation-mindcrime-queensryche', 'Operation: Mindcrime', 'Queensrÿche', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['take-hold-of-the-flame-queensryche', 'Take Hold of the Flame', 'Queensrÿche', 'D minor', 130, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Guitar heroes and instrumental rock
  ['satch-boogie-joe-satriani', 'Satch Boogie', 'Joe Satriani', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['flying-in-a-blue-dream-joe-satriani', 'Flying in a Blue Dream', 'Joe Satriani', 'D major', 120, 4, 'D1', 'REP88', 'STD_MIX', 'D A G D'],
  ['bad-horsie-steve-vai', 'Bad Horsie', 'Steve Vai', 'E minor', 140, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-audience-is-listening-steve-vai', 'The Audience Is Listening', 'Steve Vai', 'D major', 130, 4, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['rising-force-yngwie-malmsteen', 'Rising Force', 'Yngwie Malmsteen', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ["ill-see-the-light-tonight-yngwie-malmsteen", "I'll See the Light Tonight", 'Yngwie Malmsteen', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['manhattan-eric-johnson', 'Manhattan', 'Eric Johnson', 'G major', 100, 4, 'G1', 'REP88', 'STD_MIX', 'G D Em C'],
  ['srv-eric-johnson', 'S.R.V.', 'Eric Johnson', 'E minor', 120, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['europa-santana', "Europa (Earth's Cry Heaven's Smile)", 'Santana', 'D minor', 90, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['samba-pa-ti-santana', 'Samba Pa Ti', 'Santana', 'G major', 100, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['still-got-the-blues-gary-moore', 'Still Got the Blues', 'Gary Moore', 'D minor', 80, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['parisienne-walkways-gary-moore', 'Parisienne Walkways', 'Gary Moore', 'E minor', 90, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cause-weve-ended-as-lovers-jeff-beck', "Cause We've Ended as Lovers", 'Jeff Beck', 'D major', 80, 4, 'D1', 'REP88', 'STD_MIX', 'D A G D'],
  ['becks-bolero-jeff-beck', "Beck's Bolero", 'Jeff Beck', 'E minor', 120, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['soothsayer-buckethead', 'Soothsayer', 'Buckethead', 'D minor', 100, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['jordan-buckethead', 'Jordan', 'Buckethead', 'E minor', 140, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['world-on-fire-slash', 'World on Fire', 'Slash', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['driving-rain-slash', 'Driving Rain', 'Slash', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['25-years-pantera', '25 Years', 'Pantera', 'D minor', 130, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['the-underground-in-america-pantera', 'The Underground in America', 'Pantera', 'E minor', 140, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],

  // 2010s and 2020s rock and metal
  ['out-of-the-black-royal-blood', 'Out of the Black', 'Royal Blood', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['ten-tonne-skeleton-royal-blood', 'Ten Tonne Skeleton', 'Royal Blood', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['serotonia-highly-suspect', 'Serotonia', 'Highly Suspect', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['little-one-highly-suspect', 'Little One', 'Highly Suspect', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['go-to-war-nothing-more', 'Go to War', 'Nothing More', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['fade-in-fade-out-nothing-more', 'Fade In/Fade Out', 'Nothing More', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['carnivore-starset', 'Carnivore', 'Starset', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ricochet-starset', 'Ricochet', 'Starset', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['promise-me-badflower', 'Promise Me', 'Badflower', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['30-badflower', '30', 'Badflower', 'D major', 110, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['come-and-go-i-prevail', 'Come and Go', 'I Prevail', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['let-me-be-sad-i-prevail', 'Let Me Be Sad', 'I Prevail', 'D minor', 140, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['voices-in-my-head-falling-in-reverse', 'Voices in My Head', 'Falling in Reverse', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['zombified-falling-in-reverse', 'Zombified', 'Falling in Reverse', 'D minor', 150, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['undead-hollywood-undead', 'Undead', 'Hollywood Undead', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['young-hollywood-undead', 'Young', 'Hollywood Undead', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['euclid-sleep-token', 'Euclid', 'Sleep Token', 'D minor', 100, 4, 'Dm2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['vore-sleep-token', 'Vore', 'Sleep Token', 'E minor', 130, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['cobra-spiritbox', 'Cobra', 'Spiritbox', 'E minor', 150, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['perfect-soul-spiritbox', 'Perfect Soul', 'Spiritbox', 'D minor', 120, 4, 'Dm2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // 90s alternative rock
  ['across-the-sea-weezer', 'Across the Sea', 'Weezer', 'C major', 120, 3, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['only-in-dreams-weezer', 'Only in Dreams', 'Weezer', 'D major', 110, 3, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['live-forever-oasis', 'Live Forever', 'Oasis', 'G major', 120, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['supersonic-oasis', 'Supersonic', 'Oasis', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['coffee-and-tv-blur', 'Coffee & TV', 'Blur', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-universal-blur', 'The Universal', 'Blur', 'C major', 110, 3, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['paranoid-android-radiohead', 'Paranoid Android', 'Radiohead', 'E minor', 120, 4, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['high-and-dry-radiohead', 'High and Dry', 'Radiohead', 'D major', 110, 3, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['everything-to-everyone-everclear', 'Everything to Everyone', 'Everclear', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['heroin-girl-everclear', 'Heroin Girl', 'Everclear', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['black-gold-soul-asylum', 'Black Gold', 'Soul Asylum', 'G major', 110, 3, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['somebody-to-shove-soul-asylum', 'Somebody to Shove', 'Soul Asylum', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['til-i-hear-it-from-you-gin-blossoms', 'Til I Hear It from You', 'Gin Blossoms', 'G major', 110, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['allison-road-gin-blossoms', 'Allison Road', 'Gin Blossoms', 'D major', 120, 3, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['two-princes-spin-doctors', 'Two Princes', 'Spin Doctors', 'A major', 130, 3, 'A2', 'REP80', 'STD_MIX', 'A E D E'],
  ["little-miss-cant-be-wrong-spin-doctors", "Little Miss Can't Be Wrong", 'Spin Doctors', 'G major', 140, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mr-jones-counting-crows', 'Mr. Jones', 'Counting Crows', 'A minor', 120, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['round-here-counting-crows', 'Round Here', 'Counting Crows', 'G major', 100, 3, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['iris-the-goo-goo-dolls', 'Iris', 'The Goo Goo Dolls', 'D major', 100, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G D'],
  ['slide-the-goo-goo-dolls', 'Slide', 'The Goo Goo Dolls', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C']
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

export const EXPANSION31_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION31_PATTERNS[pattern];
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

export const EXPANSION31_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
