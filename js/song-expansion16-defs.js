// Catalog definitions for the 100 songs added in the sixteenth library expansion.
// 50 bands, two songs each: 25 bands already in the app with deep cuts, then
// 25 bands new to the app (modern metal, deathcore, and punk and emo).
// Suggested new bands that were already in the app (Polyphia, Lorna Shore, Deep
// Purple, Rainbow, Whitesnake, Cinderella, W.A.S.P., Twisted Sister, Quiet Riot,
// Def Leppard, Europe, Alkaline Trio, Jimmy Eat World) were skipped, and the new
// half uses 16 modern metal and deathcore bands plus all 9 valid punk/emo bands.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note, with standard tuning and no capo.
// Every chord name used here exists in the chord library with more than one shape.

import { EXPANSION15_PATTERNS } from './song-expansion15-defs.js';

// Same 11-section progression shapes as the fifteenth expansion: every chart uses
// all eleven sections in song order.
export const EXPANSION16_PATTERNS = EXPANSION15_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Slipknot (2) — deep cuts
  ['people-equals-shit-slipknot', 'People = Shit', 'Slipknot', 'D minor', 140, 4, 'DmP3', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['the-virus-of-life-slipknot', 'The Virus of Life', 'Slipknot', 'E minor', 120, 4, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Rage Against the Machine (2) — deep cuts
  ['wind-below-rage', 'Wind Below', 'Rage Against the Machine', 'E minor', 90, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['born-as-ghosts-rage', 'Born as Ghosts', 'Rage Against the Machine', 'D minor', 110, 3, 'DmP', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Metallica (2) — deep cuts
  ['trapped-under-ice-metallica', 'Trapped Under Ice', 'Metallica', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['fixxxer-metallica', 'Fixxxer', 'Metallica', 'E minor', 95, 3, 'EmP2', 'REP_LONG', 'EB_POWER', 'Em G D A'],

  // Pantera (2) — deep cuts
  ['shattered-pantera', 'Shattered', 'Pantera', 'D minor', 140, 4, 'DmP2', 'REP88', 'D_STD_POWER', 'Dm F C G'],
  ['10s-pantera', "10's", 'Pantera', 'D minor', 100, 4, 'DmP3', 'REP_LONG', 'D_STD_POWER', 'Dm F C G'],

  // Nirvana (2) — deep cuts
  ['dive-nirvana', 'Dive', 'Nirvana', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['been-a-son-nirvana', 'Been a Son', 'Nirvana', 'E minor', 150, 2, 'Em2', 'REP80', 'STD_OPEN', 'Em C G D'],

  // AC/DC (2) — deep cuts
  ['hell-aint-a-bad-place-to-be-acdc', "Hell Ain't a Bad Place to Be", 'AC/DC', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['walk-all-over-you-acdc', 'Walk All Over You', 'AC/DC', 'A major', 130, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],

  // System Of A Down (2) — deep cuts
  ['shimmy-soad', 'Shimmy', 'System Of A Down', 'E minor', 125, 3, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['cigaro-soad', 'Cigaro', 'System Of A Down', 'D minor', 150, 3, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],

  // Korn (2) — deep cuts
  ['divine-korn', 'Divine', 'Korn', 'D minor', 105, 3, 'DmP', 'REP80', 'DROP_A_POWER', 'Dm F C G'],
  ['no-place-to-hide-korn', 'No Place to Hide', 'Korn', 'D minor', 130, 3, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],

  // Limp Bizkit (2) — deep cuts
  ['sour-limp-bizkit', 'Sour', 'Limp Bizkit', 'E minor', 100, 3, 'EmP2', 'REP80', 'LOW_POWER', 'Em G D A'],
  ['9-teen-90-nine-limp-bizkit', '9 Teen 90 Nine', 'Limp Bizkit', 'D minor', 100, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Disturbed (2) — deep cuts
  ['stupify-disturbed', 'Stupify', 'Disturbed', 'D minor', 100, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['the-night-disturbed', 'The Night', 'Disturbed', 'E minor', 100, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Marilyn Manson (2) — deep cuts
  ['irresponsible-hate-anthem-manson', 'Irresponsible Hate Anthem', 'Marilyn Manson', 'E minor', 160, 3, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['great-big-white-world-manson', 'Great Big White World', 'Marilyn Manson', 'E minor', 100, 3, 'EmP2', 'REP80', 'EB_POWER', 'Em G D A'],

  // Green Day (2) — deep cuts
  ['armatage-shanks-green-day', 'Armatage Shanks', 'Green Day', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['86-green-day', '86', 'Green Day', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // blink-182 (2) — deep cuts
  ['apple-shampoo-blink-182', 'Apple Shampoo', 'blink-182', 'D major', 170, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['dumpweed-blink-182', 'Dumpweed', 'blink-182', 'D major', 180, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],

  // Alice In Chains (2) — deep cuts
  ['sunshine-alice-in-chains', 'Sunshine', 'Alice In Chains', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['god-smack-alice-in-chains', 'God Smack', 'Alice In Chains', 'E minor', 110, 3, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],

  // Soundgarden (2) — deep cuts
  ['slaves-and-bulldozers-soundgarden', 'Slaves & Bulldozers', 'Soundgarden', 'E minor', 90, 3, 'EmP2', 'REP_LONG', 'STD_POWER', 'Em G D A'],
  ['mailman-soundgarden', 'Mailman', 'Soundgarden', 'E minor', 110, 3, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

  // Deftones (2) — deep cuts
  ['headup-deftones', 'Headup', 'Deftones', 'D minor', 130, 4, 'DmP3', 'REP88', 'DROP_CS_POWER', 'Dm F C G'],
  ['needles-and-pins-deftones', 'Needles and Pins', 'Deftones', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_CS_POWER', 'Dm F C G'],

  // Tool (2) — deep cuts
  ['bottom-tool', 'Bottom', 'Tool', 'D minor', 100, 4, 'DmP', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],
  ['h-tool', 'H.', 'Tool', 'D minor', 100, 4, 'DmP2', 'REP_LONG', 'DROP_D_POWER', 'Dm F C G'],

  // Foo Fighters (2) — deep cuts
  ['alone-easy-target-foo-fighters', 'Alone + Easy Target', 'Foo Fighters', 'G major', 140, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['february-stars-foo-fighters', 'February Stars', 'Foo Fighters', 'D major', 80, 2, 'D2', 'REP88', 'STD_OPEN', 'D A G A'],

  // Audioslave (2) — deep cuts
  ['light-my-way-audioslave', 'Light My Way', 'Audioslave', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-worm-audioslave', 'The Worm', 'Audioslave', 'D minor', 140, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Staind (2) — deep cuts
  ['pressure-staind', 'Pressure', 'Staind', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['me-staind', 'Me', 'Staind', 'E minor', 140, 3, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Godsmack (2) — deep cuts
  ['moon-baby-godsmack', 'Moon Baby', 'Godsmack', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['faceless-godsmack', 'Faceless', 'Godsmack', 'D minor', 140, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Pearl Jam (2) — deep cuts
  ['glorified-g-pearl-jam', 'Glorified G', 'Pearl Jam', 'G major', 170, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['red-mosquito-pearl-jam', 'Red Mosquito', 'Pearl Jam', 'E minor', 90, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],

  // Ice Nine Kills (2) — deep cuts
  ['fastest-way-to-a-girls-heart-ink', "The Fastest Way to a Girl's Heart Is Through Her Ribcage", 'Ice Nine Kills', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['me-myself-and-hyde-ink', 'Me, Myself & Hyde', 'Ice Nine Kills', 'E minor', 140, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],

  // Linkin Park (2) — deep cuts
  ['papercut-linkin-park', 'Papercut', 'Linkin Park', 'E minor', 105, 3, 'EmP2', 'REP80', 'DROP_DB_POWER', 'Em G D A'],
  ['lying-from-you-linkin-park', 'Lying from You', 'Linkin Park', 'D minor', 105, 3, 'DmP', 'REP80', 'DROP_DB_POWER', 'Dm F C G'],

  // Avenged Sevenfold (2) — deep cuts
  ['chapter-four-avenged-sevenfold', 'Chapter Four', 'Avenged Sevenfold', 'D minor', 170, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['second-heartbeat-avenged-sevenfold', 'Second Heartbeat', 'Avenged Sevenfold', 'D minor', 180, 4, 'DmP2', 'REP88', 'DROP_D_POWER', 'Dm F C G'],

  // Whitechapel (2) — new band
  ['this-is-exile-whitechapel', 'This Is Exile', 'Whitechapel', 'D minor', 140, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['the-saw-is-the-law-whitechapel', 'The Saw Is the Law', 'Whitechapel', 'D minor', 150, 4, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // Suicide Silence (2) — new band
  ['no-pity-for-a-coward-suicide-silence', 'No Pity for a Coward', 'Suicide Silence', 'D minor', 200, 4, 'DmP3', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['you-only-live-once-suicide-silence', 'You Only Live Once', 'Suicide Silence', 'E minor', 180, 4, 'EmP3', 'REP88', 'DROP_B_POWER', 'Em G D A'],

  // Chelsea Grin (2) — new band
  ['recreant-chelsea-grin', 'Recreant', 'Chelsea Grin', 'D minor', 180, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['dead-rose-chelsea-grin', 'Dead Rose', 'Chelsea Grin', 'D minor', 140, 4, 'DmP3', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // After the Burial (2) — new band
  ['berzerker-after-the-burial', 'Berzerker', 'After the Burial', 'D minor', 140, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['a-wolf-amongst-ravens-after-the-burial', 'A Wolf Amongst Ravens', 'After the Burial', 'D minor', 150, 4, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],

  // Born of Osiris (2) — new band
  ['follow-the-signs-born-of-osiris', 'Follow the Signs', 'Born of Osiris', 'D minor', 140, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['angel-or-alien-born-of-osiris', 'Angel or Alien', 'Born of Osiris', 'D minor', 130, 4, 'DmP2', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // Veil of Maya (2) — new band
  ['mikasa-veil-of-maya', 'Mikasa', 'Veil of Maya', 'D minor', 170, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['members-only-veil-of-maya', 'Members Only', 'Veil of Maya', 'D minor', 140, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Periphery (2) — new band
  ['make-total-destroy-periphery', 'Make Total Destroy', 'Periphery', 'D minor', 160, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['ragnarok-periphery', 'Ragnarok', 'Periphery', 'D minor', 140, 4, 'DmP2', 'REP_LONG', 'DROP_C_POWER', 'Dm F C G'],

  // Monuments (2) — new band
  ['i-the-creator-monuments', 'I, the Creator', 'Monuments', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['atlas-monuments', 'Atlas', 'Monuments', 'D minor', 160, 4, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],

  // Tesseract (2) — new band
  ['dystopia-tesseract', 'Dystopia', 'Tesseract', 'E minor', 130, 4, 'EmP2', 'REP88', 'LOW_POWER', 'Em G D A'],
  ['war-of-being-tesseract', 'War of Being', 'Tesseract', 'D minor', 140, 4, 'DmP3', 'REP_LONG', 'LOW_POWER', 'Dm F C G'],

  // Animals as Leaders (2) — new band
  ['cafo-animals-as-leaders', 'CAFO', 'Animals as Leaders', 'D minor', 160, 4, 'DmP3', 'REP88', 'LOW8_POWER', 'Dm F C G'],
  ['physical-education-animals-as-leaders', 'Physical Education', 'Animals as Leaders', 'E minor', 150, 4, 'EmP3', 'REP80', 'LOW8_POWER', 'Em G D A'],

  // Northlane (2) — new band
  ['quantum-flux-northlane', 'Quantum Flux', 'Northlane', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['bloodline-northlane', 'Bloodline', 'Northlane', 'D minor', 150, 4, 'DmP3', 'REP80', 'LOW_POWER', 'Dm F C G'],

  // Erra (2) — new band
  ['white-noise-erra', 'White Noise', 'Erra', 'E minor', 160, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['snowblood-erra', 'Snowblood', 'Erra', 'D minor', 150, 4, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],

  // Currents (2) — new band
  ['into-despair-currents', 'Into Despair', 'Currents', 'D minor', 150, 4, 'DmP3', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['monsters-currents', 'Monsters', 'Currents', 'E minor', 150, 4, 'EmP2', 'REP88', 'DROP_C_POWER', 'Em G D A'],

  // Thy Art Is Murder (2) — new band
  ['reign-of-darkness-thy-art-is-murder', 'Reign of Darkness', 'Thy Art Is Murder', 'D minor', 180, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['puppet-master-thy-art-is-murder', 'Puppet Master', 'Thy Art Is Murder', 'E minor', 190, 4, 'EmP3', 'REP88', 'LOW_POWER', 'Em G D A'],

  // Fit For An Autopsy (2) — new band
  ['the-sea-of-tragic-beasts-fit-for-an-autopsy', 'The Sea of Tragic Beasts', 'Fit For An Autopsy', 'D minor', 140, 4, 'DmP2', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['heads-will-hang-fit-for-an-autopsy', 'Heads Will Hang', 'Fit For An Autopsy', 'E minor', 150, 4, 'EmP3', 'REP80', 'LOW_POWER', 'Em G D A'],

  // Shadow of Intent (2) — new band
  ['the-heretic-prevails-shadow-of-intent', 'The Heretic Prevails', 'Shadow of Intent', 'D minor', 180, 4, 'DmP3', 'REP88', 'LOW_POWER', 'Dm F C G'],
  ['melancholy-shadow-of-intent', 'Melancholy', 'Shadow of Intent', 'E minor', 120, 4, 'EmP2', 'REP_LONG', 'LOW_POWER', 'Em G D A'],

  // The Ataris (2) — new band
  ['san-dimas-high-school-football-rules-ataris', 'San Dimas High School Football Rules', 'The Ataris', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['in-this-diary-ataris', 'In This Diary', 'The Ataris', 'A major', 150, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // The Get Up Kids (2) — new band
  ['ten-minutes-get-up-kids', 'Ten Minutes', 'The Get Up Kids', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['action-and-action-get-up-kids', 'Action & Action', 'The Get Up Kids', 'A major', 160, 3, 'A2', 'REP80', 'STD_MIX', 'A E D E'],

  // Saves the Day (2) — new band
  ['at-your-funeral-saves-the-day', 'At Your Funeral', 'Saves the Day', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['freakish-saves-the-day', 'Freakish', 'Saves the Day', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Title Fight (2) — new band
  ['shed-title-fight', 'Shed', 'Title Fight', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['head-in-the-ceiling-fan-title-fight', 'Head in the Ceiling Fan', 'Title Fight', 'G major', 120, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Tigers Jaw (2) — new band
  ['i-saw-water-tigers-jaw', 'I Saw Water', 'Tigers Jaw', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['plane-vs-tank-vs-submarine-tigers-jaw', 'Plane vs. Tank vs. Submarine', 'Tigers Jaw', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // Mom Jeans (2) — new band
  ['death-cup-mom-jeans', 'Death Cup', 'Mom Jeans', 'D major', 140, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['edward-40hands-mom-jeans', 'Edward 40hands', 'Mom Jeans', 'A major', 150, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Origami Angel (2) — new band
  ['the-title-track-origami-angel', 'The Title Track', 'Origami Angel', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['24-hr-drive-thru-origami-angel', '24 Hr Drive-Thru', 'Origami Angel', 'A major', 150, 3, 'A2', 'REP80', 'STD_MIX', 'A E D E'],

  // Hot Mulligan (2) — new band
  ['shaylee-shanel-hot-mulligan', 'Shaylee, Shanel', 'Hot Mulligan', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['featuring-mark-hoppus-hot-mulligan', 'Featuring Mark Hoppus', 'Hot Mulligan', 'A major', 140, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Spanish Love Songs (2) — new band
  ['el-nino-considers-his-failures-spanish-love-songs', 'El Niño Considers His Failures', 'Spanish Love Songs', 'D major', 140, 3, 'D1', 'REP88', 'STD_MIX', 'D A G D'],
  ['clean-up-crew-spanish-love-songs', 'Clean-Up Crew', 'Spanish Love Songs', 'G major', 150, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C']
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

export const EXPANSION16_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION16_PATTERNS[pattern];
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

export const EXPANSION16_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
