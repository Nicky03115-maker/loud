// Catalog definitions for the 100 songs added in the twentieth library expansion.
// 50 bands, two songs each: 25 bands new to the app and 25 bands already in the
// app, each adding two fresh deep cuts.
// The new half covers classic rock and AOR, hard rock, 80s alternative and punk,
// modern rock, metalcore and post-grunge. The deep-cut half focuses on Nicky's
// favourite bands.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library.

import { EXPANSION18_PATTERNS } from './song-expansion18-defs.js';

// Same 11-section progression shapes as the eighteenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION20_PATTERNS = EXPANSION18_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Survivor (2) — new band
  ['eye-of-the-tiger-survivor', 'Eye of the Tiger', 'Survivor', 'C minor', 109, 2, 'Cm1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['burning-heart-survivor', 'Burning Heart', 'Survivor', 'C minor', 110, 2, 'Cm1', 'REP80', 'STD_MIX', 'Em G D A'],

  // Night Ranger (2) — new band
  ['you-can-still-rock-in-america-night-ranger', '(You Can Still) Rock in America', 'Night Ranger', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sister-christian-night-ranger', 'Sister Christian', 'Night Ranger', 'C major', 80, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],

  // Loverboy (2) — new band
  ['working-for-the-weekend-loverboy', 'Working for the Weekend', 'Loverboy', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['turn-me-loose-loverboy', 'Turn Me Loose', 'Loverboy', 'A minor', 150, 3, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],

  // Trooper (2) — new band
  ['raise-a-little-hell-trooper', 'Raise a Little Hell', 'Trooper', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['were-here-for-a-good-time-trooper', "We're Here for a Good Time (Not a Long Time)", 'Trooper', 'G major', 130, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // April Wine (2) — new band
  ['roller-april-wine', 'Roller', 'April Wine', 'A major', 130, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['just-between-you-and-me-april-wine', 'Just Between You and Me', 'April Wine', 'G major', 100, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Triumph (2) — new band
  ['magic-power-triumph', 'Magic Power', 'Triumph', 'E minor', 130, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lay-it-on-the-line-triumph', 'Lay It on the Line', 'Triumph', 'A minor', 130, 3, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],

  // Uriah Heep (2) — new band
  ['easy-livin-uriah-heep', "Easy Livin'", 'Uriah Heep', 'A minor', 160, 3, 'Am1', 'REP80', 'STD_MIX', 'Am C G D'],
  ['gypsy-uriah-heep', 'Gypsy', 'Uriah Heep', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Status Quo (2) — new band
  ['whatever-you-want-status-quo', 'Whatever You Want', 'Status Quo', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['rockin-all-over-the-world-status-quo', "Rockin' All Over the World", 'Status Quo', 'A major', 160, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],

  // Thunder (2) — new band
  ['dirty-love-thunder', 'Dirty Love', 'Thunder', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['love-walked-in-thunder', 'Love Walked In', 'Thunder', 'D major', 140, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],

  // The Cult (2) — new band
  ['she-sells-sanctuary-the-cult', 'She Sells Sanctuary', 'The Cult', 'E minor', 150, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['love-removal-machine-the-cult', 'Love Removal Machine', 'The Cult', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // Big Country (2) — new band
  ['in-a-big-country-big-country', 'In a Big Country', 'Big Country', 'E major', 130, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['fields-of-fire-big-country', 'Fields of Fire', 'Big Country', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // The Jam (2) — new band
  ['town-called-malice-the-jam', 'Town Called Malice', 'The Jam', 'C major', 100, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['going-underground-the-jam', 'Going Underground', 'The Jam', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Sham 69 (2) — new band
  ['if-the-kids-are-united-sham-69', 'If the Kids Are United', 'Sham 69', 'E minor', 150, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hurry-up-harry-sham-69', 'Hurry Up Harry', 'Sham 69', 'D major', 160, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Stiff Little Fingers (2) — new band
  ['alternative-ulster-stiff-little-fingers', 'Alternative Ulster', 'Stiff Little Fingers', 'E minor', 170, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['suspect-device-stiff-little-fingers', 'Suspect Device', 'Stiff Little Fingers', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Pop Evil (2) — new band
  ['trenches-pop-evil', 'Trenches', 'Pop Evil', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['footsteps-pop-evil', 'Footsteps', 'Pop Evil', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Fit for a King (2) — new band
  ['slave-to-nothing-fit-for-a-king', 'Slave to Nothing', 'Fit for a King', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['when-everything-means-nothing-fit-for-a-king', 'When Everything Means Nothing', 'Fit for a King', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Norma Jean (2) — new band
  ['memphis-will-be-laid-to-waste-norma-jean', 'Memphis Will Be Laid to Waste', 'Norma Jean', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['blueprints-for-future-homes-norma-jean', 'Blueprints for Future Homes', 'Norma Jean', 'E minor', 170, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Arctic Monkeys (2) — new band
  ['do-i-wanna-know-arctic-monkeys', 'Do I Wanna Know?', 'Arctic Monkeys', 'D minor', 85, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['r-u-mine-arctic-monkeys', 'R U Mine?', 'Arctic Monkeys', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Franz Ferdinand (2) — new band
  ['take-me-out-franz-ferdinand', 'Take Me Out', 'Franz Ferdinand', 'C major', 145, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['do-you-want-to-franz-ferdinand', 'Do You Want To', 'Franz Ferdinand', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // The Fratellis (2) — new band
  ['chelsea-dagger-the-fratellis', 'Chelsea Dagger', 'The Fratellis', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['henrietta-the-fratellis', 'Henrietta', 'The Fratellis', 'A major', 130, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Jet (2) — new band
  ['are-you-gonna-be-my-girl-jet', 'Are You Gonna Be My Girl', 'Jet', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['cold-hard-bitch-jet', 'Cold Hard Bitch', 'Jet', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Wolfmother (2) — new band
  ['woman-wolfmother', 'Woman', 'Wolfmother', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['joker-and-the-thief-wolfmother', 'Joker & the Thief', 'Wolfmother', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // The Darkness (2) — new band
  ['i-believe-in-a-thing-called-love-the-darkness', 'I Believe in a Thing Called Love', 'The Darkness', 'E major', 145, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['growing-on-me-the-darkness', 'Growing on Me', 'The Darkness', 'A major', 130, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Nickelback (2) — new band
  ['how-you-remind-me-nickelback', 'How You Remind Me', 'Nickelback', 'D major', 110, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['rockstar-nickelback', 'Rockstar', 'Nickelback', 'A major', 140, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // The Tragically Hip (2) — new band
  ['new-orleans-is-sinking-the-tragically-hip', 'New Orleans Is Sinking', 'The Tragically Hip', 'E minor', 130, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bobcaygeon-the-tragically-hip', 'Bobcaygeon', 'The Tragically Hip', 'G major', 100, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Slipknot (2) — deep cuts
  ['vendetta-slipknot', 'Vendetta', 'Slipknot', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_B_POWER', 'Em G D A'],
  ['lech-slipknot', 'Lech', 'Slipknot', 'D minor', 150, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],

  // Rage Against The Machine (2) — deep cuts
  ['darkness-of-greed-ratm', 'Darkness of Greed', 'Rage Against The Machine', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['clear-the-lane-ratm', 'Clear the Lane', 'Rage Against The Machine', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Metallica (2) — deep cuts
  ['jump-in-the-fire-metallica', 'Jump in the Fire', 'Metallica', 'E minor', 150, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],
  ['no-remorse-metallica', 'No Remorse', 'Metallica', 'D minor', 160, 4, 'DmP3', 'REP88', 'EB_POWER', 'Dm F C G'],

  // Pantera (2) — deep cuts
  ['the-art-of-shredding-pantera', 'The Art of Shredding', 'Pantera', 'E minor', 160, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['shedding-skin-pantera', 'Shedding Skin', 'Pantera', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Nirvana (2) — deep cuts
  ['verse-chorus-verse-nirvana', 'Verse Chorus Verse', 'Nirvana', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['i-hate-myself-and-want-to-die-nirvana', 'I Hate Myself and Want to Die', 'Nirvana', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // AC/DC (2) — deep cuts
  ['ride-on-ac-dc', 'Ride On', 'AC/DC', 'A major', 100, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['have-a-drink-on-me-ac-dc', 'Have a Drink on Me', 'AC/DC', 'E major', 130, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // System Of A Down (2) — deep cuts
  ['peephole-system-of-a-down', 'Peephole', 'System Of A Down', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['soldier-side-system-of-a-down', 'Soldier Side', 'System Of A Down', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Korn (2) — deep cuts
  ['faget-korn', 'Faget', 'Korn', 'D minor', 130, 4, 'DmP2', 'REP88', 'DROP_A_POWER', 'Dm F C G'],
  ['chi-korn', 'Chi', 'Korn', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_A_POWER', 'Em G D A'],

  // Limp Bizkit (2) — deep cuts
  ['creamer-radio-is-dead-limp-bizkit', 'Creamer (Radio Is Dead)', 'Limp Bizkit', 'E minor', 130, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['ready-to-go-limp-bizkit', 'Ready to Go', 'Limp Bizkit', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Disturbed (2) — deep cuts
  ['the-sickness-disturbed', 'The Sickness', 'Disturbed', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['violence-fetish-disturbed', 'Violence Fetish', 'Disturbed', 'D minor', 140, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // Green Day (2) — deep cuts
  ['2000-light-years-away-green-day', '2000 Light Years Away', 'Green Day', 'D major', 150, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['before-the-lobotomy-green-day', 'Before the Lobotomy', 'Green Day', 'G major', 130, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // blink-182 (2) — deep cuts
  ['pathetic-blink-182', 'Pathetic', 'blink-182', 'D major', 170, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['stockholm-syndrome-blink-182', 'Stockholm Syndrome', 'blink-182', 'E minor', 160, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Alice In Chains (2) — deep cuts
  ['it-aint-like-that-alice-in-chains', "It Ain't Like That", 'Alice In Chains', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['what-the-hell-have-i-alice-in-chains', 'What the Hell Have I', 'Alice In Chains', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Soundgarden (2) — deep cuts
  ['nothing-to-say-soundgarden', 'Nothing to Say', 'Soundgarden', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['limo-wreck-soundgarden', 'Limo Wreck', 'Soundgarden', 'D minor', 120, 4, 'DmP2', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],

  // Deftones (2) — deep cuts
  ['engine-no-9-deftones', 'Engine No. 9', 'Deftones', 'E minor', 140, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['976-evil-deftones', '976-EVIL', 'Deftones', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],

  // Tool (2) — deep cuts
  ['crawl-away-tool', 'Crawl Away', 'Tool', 'E minor', 130, 4, 'EmP2', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['jimmy-tool', 'Jimmy', 'Tool', 'D minor', 120, 4, 'DmP2', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],

  // Foo Fighters (2) — deep cuts
  ['good-grief-foo-fighters', 'Good Grief', 'Foo Fighters', 'D major', 130, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['breakout-foo-fighters', 'Breakout', 'Foo Fighters', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Audioslave (2) — deep cuts
  ['man-or-animal-audioslave', 'Man or Animal', 'Audioslave', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['revelations-audioslave', 'Revelations', 'Audioslave', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Staind (2) — deep cuts
  ['could-it-be-staind', 'Could It Be', 'Staind', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['zoe-jane-staind', 'Zoe Jane', 'Staind', 'G major', 110, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Godsmack (2) — deep cuts
  ['bad-magick-godsmack', 'Bad Magick', 'Godsmack', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['re-align-godsmack', 'Re-Align', 'Godsmack', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Pearl Jam (2) — deep cuts
  ['off-he-goes-pearl-jam', 'Off He Goes', 'Pearl Jam', 'G major', 110, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['in-hiding-pearl-jam', 'In Hiding', 'Pearl Jam', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Ice Nine Kills (2) — deep cuts
  ['the-greatest-story-ever-told-ice-nine-kills', 'The Greatest Story Ever Told', 'Ice Nine Kills', 'E minor', 160, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['hell-in-the-hallways-ice-nine-kills', 'Hell in the Hallways', 'Ice Nine Kills', 'D minor', 170, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // Linkin Park (2) — deep cuts
  ['easier-to-run-linkin-park', 'Easier to Run', 'Linkin Park', 'E minor', 140, 3, 'EmP2', 'REP80', 'DROP_CS_POWER', 'Em G D A'],
  ['figure-09-linkin-park', 'Figure.09', 'Linkin Park', 'D minor', 150, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],

  // Avenged Sevenfold (2) — deep cuts
  ['critical-acclaim-avenged-sevenfold', 'Critical Acclaim', 'Avenged Sevenfold', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['a-little-piece-of-heaven-avenged-sevenfold', 'A Little Piece of Heaven', 'Avenged Sevenfold', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Black Sabbath (2) — deep cuts
  ['hole-in-the-sky-black-sabbath', 'Hole in the Sky', 'Black Sabbath', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-wizard-black-sabbath', 'The Wizard', 'Black Sabbath', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A']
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

export const EXPANSION20_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION20_PATTERNS[pattern];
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

export const EXPANSION20_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
