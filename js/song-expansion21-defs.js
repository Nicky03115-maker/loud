// Catalog definitions for the 100 songs added in the twenty-first library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands already in the
// app, each adding two fresh deep cuts.
// The new half covers classic rock's next wave, 90s alternative, grunge, nu metal,
// punk, emo and doom metal. The deep-cut half focuses on Nicky's favourite bands.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library.

import { EXPANSION18_PATTERNS } from './song-expansion18-defs.js';

// Same 11-section progression shapes as the eighteenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION21_PATTERNS = EXPANSION18_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // The Killers (2) — new band
  ['mr-brightside-the-killers', 'Mr. Brightside', 'The Killers', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['somebody-told-me-the-killers', 'Somebody Told Me', 'The Killers', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Kings of Leon (2) — new band
  ['sex-on-fire-kings-of-leon', 'Sex on Fire', 'Kings of Leon', 'E major', 153, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['use-somebody-kings-of-leon', 'Use Somebody', 'Kings of Leon', 'C major', 136, 2, 'C2', 'REP80', 'STD_OPEN', 'C G Am F'],

  // Placebo (2) — new band
  ['every-you-every-me-placebo', 'Every You Every Me', 'Placebo', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['song-to-say-goodbye-placebo', 'Song to Say Goodbye', 'Placebo', 'D minor', 120, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Collective Soul (2) — new band
  ['shine-collective-soul', 'Shine', 'Collective Soul', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['december-collective-soul', 'December', 'Collective Soul', 'G major', 140, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Sponge (2) — new band
  ['plowed-sponge', 'Plowed', 'Sponge', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wax-ecstatic-sponge', 'Wax Ecstatic', 'Sponge', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Filter (2) — new band
  ['hey-man-nice-shot-filter', 'Hey Man Nice Shot', 'Filter', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['take-a-picture-filter', 'Take a Picture', 'Filter', 'G major', 100, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Matchbox Twenty (2) — new band
  ['push-matchbox-twenty', 'Push', 'Matchbox Twenty', 'G major', 110, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['3am-matchbox-twenty', '3AM', 'Matchbox Twenty', 'C major', 100, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],

  // Gin Blossoms (2) — new band
  ['hey-jealousy-gin-blossoms', 'Hey Jealousy', 'Gin Blossoms', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['found-out-about-you-gin-blossoms', 'Found Out About You', 'Gin Blossoms', 'D major', 120, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Soul Asylum (2) — new band
  ['runaway-train-soul-asylum', 'Runaway Train', 'Soul Asylum', 'C major', 105, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['misery-soul-asylum', 'Misery', 'Soul Asylum', 'G major', 130, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Toad the Wet Sprocket (2) — new band
  ['walk-on-the-ocean-toad-the-wet-sprocket', 'Walk on the Ocean', 'Toad the Wet Sprocket', 'G major', 130, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['all-i-want-toad-the-wet-sprocket', 'All I Want', 'Toad the Wet Sprocket', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Blind Melon (2) — new band
  ['no-rain-blind-melon', 'No Rain', 'Blind Melon', 'E major', 150, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['tones-of-home-blind-melon', 'Tones of Home', 'Blind Melon', 'G major', 120, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],

  // Mad Season (2) — new band
  ['river-of-deceit-mad-season', 'River of Deceit', 'Mad Season', 'E minor', 90, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['i-dont-know-anything-mad-season', "I Don't Know Anything", 'Mad Season', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Melvins (2) — new band
  ['honey-bucket-melvins', 'Honey Bucket', 'Melvins', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['hooch-melvins', 'Hooch', 'Melvins', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Meat Puppets (2) — new band
  ['backwater-meat-puppets', 'Backwater', 'Meat Puppets', 'G major', 130, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['up-on-the-sun-meat-puppets', 'Up on the Sun', 'Meat Puppets', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Jane's Addiction (2) — new band
  ['been-caught-stealing-janes-addiction', 'Been Caught Stealing', "Jane's Addiction", 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mountain-song-janes-addiction', 'Mountain Song', "Jane's Addiction", 'A minor', 130, 4, 'AmP', 'REP88', 'DROP_D_POWER', 'Am C G D'],

  // Mr. Bungle (2) — new band
  ['quote-unquote-mr-bungle', 'Quote Unquote', 'Mr. Bungle', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['my-ass-is-on-fire-mr-bungle', 'My Ass Is on Fire', 'Mr. Bungle', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // P.O.D. (2) — new band
  ['youth-of-the-nation-pod', 'Youth of the Nation', 'P.O.D.', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['southtown-pod', 'Southtown', 'P.O.D.', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Daughtry (2) — new band
  ['its-not-over-daughtry', "It's Not Over", 'Daughtry', 'E minor', 140, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['over-you-daughtry', 'Over You', 'Daughtry', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Anti-Flag (2) — new band
  ['die-for-the-government-anti-flag', 'Die for the Government', 'Anti-Flag', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['turncoat-anti-flag', 'Turncoat', 'Anti-Flag', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // The Bouncing Souls (2) — new band
  ['true-believers-the-bouncing-souls', 'True Believers', 'The Bouncing Souls', 'D major', 150, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['hopeless-romantic-the-bouncing-souls', 'Hopeless Romantic', 'The Bouncing Souls', 'G major', 140, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Against Me! (2) — new band
  ['i-was-a-teenage-anarchist-against-me', 'I Was a Teenage Anarchist', 'Against Me!', 'E minor', 150, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['thrash-unreal-against-me', 'Thrash Unreal', 'Against Me!', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Brand New (2) — new band
  ['the-quiet-things-that-no-one-ever-knows-brand-new', 'The Quiet Things That No One Ever Knows', 'Brand New', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sic-transit-gloria-glory-fades-brand-new', 'Sic Transit Gloria... Glory Fades', 'Brand New', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // AFI (2) — new band
  ['miss-murder-afi', 'Miss Murder', 'AFI', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['girls-not-grey-afi', "Girl's Not Grey", 'AFI', 'D minor', 160, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // The Gaslight Anthem (2) — new band
  ['the-59-sound-the-gaslight-anthem', "The '59 Sound", 'The Gaslight Anthem', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['great-expectations-the-gaslight-anthem', 'Great Expectations', 'The Gaslight Anthem', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Electric Wizard (2) — new band
  ['funeralopolis-electric-wizard', 'Funeralopolis', 'Electric Wizard', 'E minor', 60, 3, 'EmP2', 'REP_LONG', 'DROP_C_POWER', 'Em G D A'],
  ['dopethrone-electric-wizard', 'Dopethrone', 'Electric Wizard', 'D minor', 70, 3, 'DmP2', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],

  // Slipknot (2) — deep cuts
  ['diluted-slipknot', 'Diluted', 'Slipknot', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['tattered-and-torn-slipknot', 'Tattered & Torn', 'Slipknot', 'E minor', 130, 4, 'EmP2', 'REP88', 'DROP_B_POWER', 'Em G D A'],

  // Rage Against The Machine (2) — deep cuts
  ['new-millennium-homes-ratm', 'New Millennium Homes', 'Rage Against The Machine', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['voice-of-the-voiceless-ratm', 'Voice of the Voiceless', 'Rage Against The Machine', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Metallica (2) — deep cuts
  ['phantom-lord-metallica', 'Phantom Lord', 'Metallica', 'E minor', 160, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['motorbreath-metallica', 'Motorbreath', 'Metallica', 'E minor', 170, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],

  // Pantera (2) — deep cuts
  ['regular-people-conceit-pantera', 'Regular People (Conceit)', 'Pantera', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['the-sleep-pantera', 'The Sleep', 'Pantera', 'E minor', 120, 4, 'EmP2', 'REP_LONG', 'DROP_D_POWER', 'Em G D A'],

  // Nirvana (2) — deep cuts
  ['floyd-the-barber-nirvana', 'Floyd the Barber', 'Nirvana', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mr-moustache-nirvana', 'Mr. Moustache', 'Nirvana', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // AC/DC (2) — deep cuts
  ['dog-eat-dog-ac-dc', 'Dog Eat Dog', 'AC/DC', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['overdose-ac-dc', 'Overdose', 'AC/DC', 'D major', 130, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // System Of A Down (2) — deep cuts
  ['darts-system-of-a-down', 'Darts', 'System Of A Down', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['u-fig-system-of-a-down', 'U-Fig', 'System Of A Down', 'E minor', 130, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Korn (2) — deep cuts
  ['helmet-in-the-bush-korn', 'Helmet in the Bush', 'Korn', 'D minor', 100, 4, 'DmP2', 'REP88', 'DROP_A_POWER', 'Dm F C G'],
  ['need-to-korn', 'Need To', 'Korn', 'E minor', 120, 4, 'EmP2', 'REP88', 'DROP_A_POWER', 'Em G D A'],

  // Limp Bizkit (2) — deep cuts
  ['nobody-like-you-limp-bizkit', 'Nobody Like You', 'Limp Bizkit', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['the-one-limp-bizkit', 'The One', 'Limp Bizkit', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Disturbed (2) — deep cuts
  ['bound-disturbed', 'Bound', 'Disturbed', 'D minor', 130, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['fear-disturbed', 'Fear', 'Disturbed', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Green Day (2) — deep cuts
  ['prosthetic-head-green-day', 'Prosthetic Head', 'Green Day', 'D major', 150, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['scattered-green-day', 'Scattered', 'Green Day', 'G major', 160, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // blink-182 (2) — deep cuts
  ['waggy-blink-182', 'Waggy', 'blink-182', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['lemmings-blink-182', 'Lemmings', 'blink-182', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Alice In Chains (2) — deep cuts
  ['confusion-alice-in-chains', 'Confusion', 'Alice In Chains', 'E minor', 120, 4, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['head-creeps-alice-in-chains', 'Head Creeps', 'Alice In Chains', 'D minor', 120, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Soundgarden (2) — deep cuts
  ['tighter-and-tighter-soundgarden', 'Tighter & Tighter', 'Soundgarden', 'E minor', 130, 4, 'Em2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['overfloater-soundgarden', 'Overfloater', 'Soundgarden', 'D minor', 120, 4, 'DmP2', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],

  // Deftones (2) — deep cuts
  ['rx-queen-deftones', 'Rx Queen', 'Deftones', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],
  ['minus-blindfold-deftones', 'Minus Blindfold', 'Deftones', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Tool (2) — deep cuts
  ['sweat-tool', 'Sweat', 'Tool', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['intolerance-tool', 'Intolerance', 'Tool', 'D minor', 130, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Foo Fighters (2) — deep cuts
  ['new-way-home-foo-fighters', 'New Way Home', 'Foo Fighters', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['doll-foo-fighters', 'Doll', 'Foo Fighters', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Audioslave (2) — deep cuts
  ['shape-of-things-to-come-audioslave', 'Shape of Things to Come', 'Audioslave', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['wide-awake-audioslave', 'Wide Awake', 'Audioslave', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Staind (2) — deep cuts
  ['price-to-pay-staind', 'Price to Pay', 'Staind', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['just-go-staind', 'Just Go', 'Staind', 'E minor', 150, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Godsmack (2) — deep cuts
  ['immune-godsmack', 'Immune', 'Godsmack', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['spiral-godsmack', 'Spiral', 'Godsmack', 'E minor', 120, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],

  // Pearl Jam (2) — deep cuts
  ['brain-of-j-pearl-jam', 'Brain of J.', 'Pearl Jam', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['who-you-are-pearl-jam', 'Who You Are', 'Pearl Jam', 'G major', 120, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Ice Nine Kills (2) — deep cuts
  ['fathers-day-ice-nine-kills', "Father's Day", 'Ice Nine Kills', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['the-coffin-is-moving-ice-nine-kills', 'The Coffin Is Moving', 'Ice Nine Kills', 'E minor', 170, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Linkin Park (2) — deep cuts
  ['somewhere-i-belong-linkin-park', 'Somewhere I Belong', 'Linkin Park', 'D minor', 160, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],
  ['breaking-the-habit-linkin-park', 'Breaking the Habit', 'Linkin Park', 'E minor', 160, 3, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],

  // Avenged Sevenfold (2) — deep cuts
  ['remenissions-avenged-sevenfold', 'Remenissions', 'Avenged Sevenfold', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['i-wont-see-you-tonight-part-1-avenged-sevenfold', "I Won't See You Tonight Part 1", 'Avenged Sevenfold', 'E minor', 130, 3, 'EmP2', 'REP_LONG', 'DROP_D_POWER', 'Em G D A'],

  // Black Sabbath (2) — deep cuts
  ['into-the-void-black-sabbath', 'Into the Void', 'Black Sabbath', 'D minor', 140, 3, 'DmP2', 'REP80', 'CS_POWER', 'Dm F C G'],
  ['lord-of-this-world-black-sabbath', 'Lord of This World', 'Black Sabbath', 'E minor', 130, 3, 'EmP2', 'REP80', 'CS_POWER', 'Em G D A']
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

export const EXPANSION21_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION21_PATTERNS[pattern];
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

export const EXPANSION21_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
