// Catalog definitions for the 100 rock and metal songs added in the twenty-fourth library expansion.
// Heavy on Nicky's favorite bands: 39 bands get new songs, 4 each for the first seven,
// 3 each for the next eight, and 2 each for the other twenty-four bands.
// Every song was checked against the full library by title and artist before it was added.
// Songs are normal library entries. Chords only. No lyrics or words.
// All songs use standard-tuning shapes so they work on an acoustic guitar.
// Original tunings are stated in the matching chart note. Every chart has 11 sections.

import { EXPANSION17_PATTERNS } from './song-expansion17-defs.js';

// Same 11-section progression shapes as the seventeenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION24_PATTERNS = EXPANSION17_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  ['tire-me-rage-against-the-machine', 'Tire Me', 'Rage Against the Machine', 'E minor', 104, 4, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['roll-right-rage-against-the-machine', 'Roll Right', 'Rage Against the Machine', 'E minor', 92, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['in-my-eyes-rage-against-the-machine', 'In My Eyes', 'Rage Against the Machine', 'A minor', 98, 3, 'Am2', 'REP80', 'STD_MIX', 'Am C G D'],
  ['maggies-farm-rage-against-the-machine', 'Maggie\'s Farm', 'Rage Against the Machine', 'E minor', 132, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['liberate-slipknot', 'Liberate', 'Slipknot', 'D minor', 140, 4, 'DmP2', 'REP88', 'DROP_B_POWER', 'Dm F C G'],
  ['the-one-that-kills-the-other-slipknot', 'The One That Kills the Other', 'Slipknot', 'E minor', 130, 4, 'EmP3', 'REP80', 'DROP_A_POWER', 'Em G D A'],
  ['orphan-slipknot', 'Orphan', 'Slipknot', 'D minor', 120, 3, 'DmP', 'REP80', 'DROP_B_POWER', 'Dm F C G'],
  ['not-long-for-this-world-slipknot', 'Not Long for This World', 'Slipknot', 'E minor', 114, 3, 'EmP2', 'REP80', 'DROP_B_POWER', 'Em G D A'],
  ['hit-the-lights-metallica', 'Hit the Lights', 'Metallica', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['damage-inc-metallica', 'Damage, Inc.', 'Metallica', 'E minor', 165, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['halo-on-fire-metallica', 'Halo on Fire', 'Metallica', 'E minor', 84, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['inamorata-metallica', 'Inamorata', 'Metallica', 'E minor', 100, 3, 'Em3', 'REP88', 'STD_MIX', 'Em G D A'],
  ['primal-concrete-sledge-pantera', 'Primal Concrete Sledge', 'Pantera', 'D minor', 156, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['slaughtered-pantera', 'Slaughtered', 'Pantera', 'D minor', 120, 4, 'DmP', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['suicide-note-pt-1-pantera', 'Suicide Note Pt. 1', 'Pantera', 'E minor', 108, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['ill-cast-a-shadow-pantera', 'I\'ll Cast a Shadow', 'Pantera', 'D minor', 104, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['bad-boy-boogie-ac-dc', 'Bad Boy Boogie', 'AC/DC', 'A major', 132, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['down-payment-blues-ac-dc', 'Down Payment Blues', 'AC/DC', 'E minor', 100, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['beating-around-the-bush-ac-dc', 'Beating Around the Bush', 'AC/DC', 'A major', 136, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['what-do-you-do-for-money-honey-ac-dc', 'What Do You Do for Money Honey', 'AC/DC', 'G major', 130, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['love-buzz-nirvana', 'Love Buzz', 'Nirvana', 'E minor', 118, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['paper-cuts-nirvana', 'Paper Cuts', 'Nirvana', 'E minor', 126, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tourettes-nirvana', 'Tourette\'s', 'Nirvana', 'E major', 168, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['son-of-a-gun-nirvana', 'Son of a Gun', 'Nirvana', 'E major', 150, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['know-system-of-a-down', 'Know', 'System of a Down', 'D minor', 128, 4, 'DmP2', 'REP88', 'DROP_C_POWER', 'Dm F C G'],
  ['war-system-of-a-down', 'War?', 'System of a Down', 'E minor', 132, 4, 'EmP3', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['jet-pilot-system-of-a-down', 'Jet Pilot', 'System of a Down', 'D minor', 140, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['violent-pornography-system-of-a-down', 'Violent Pornography', 'System of a Down', 'E minor', 150, 4, 'EmP', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['believe-disturbed', 'Believe', 'Disturbed', 'D minor', 112, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['another-way-to-die-disturbed', 'Another Way to Die', 'Disturbed', 'E minor', 136, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['the-vengeful-one-disturbed', 'The Vengeful One', 'Disturbed', 'E minor', 132, 3, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['fake-korn', 'Fake', 'Korn', 'E minor', 110, 3, 'EmP2', 'REP80', 'DROP_A_POWER', 'Em G D A'],
  ['twist-korn', 'Twist', 'Korn', 'D minor', 124, 3, 'DmP', 'REP80', 'DROP_A_POWER', 'Dm F C G'],
  ['its-on-korn', 'It\'s On!', 'Korn', 'E minor', 134, 4, 'EmP3', 'REP80', 'DROP_A_POWER', 'Em G D A'],
  ['hole-in-the-earth-deftones', 'Hole in the Earth', 'Deftones', 'E minor', 120, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['swerve-city-deftones', 'Swerve City', 'Deftones', 'E minor', 116, 3, 'EmP2', 'REP80', 'DROP_C_SHARP_POWER', 'Em G D A'],
  ['genesis-deftones', 'Genesis', 'Deftones', 'E minor', 104, 3, 'Em2', 'REP88', 'ORIG_LOW_MIX', 'Em G D A'],
  ['with-you-linkin-park', 'With You', 'Linkin Park', 'E minor', 110, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['given-up-linkin-park', 'Given Up', 'Linkin Park', 'E minor', 130, 4, 'EmP3', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['lost-in-the-echo-linkin-park', 'Lost in the Echo', 'Linkin Park', 'D minor', 128, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['almost-easy-avenged-sevenfold', 'Almost Easy', 'Avenged Sevenfold', 'D minor', 150, 4, 'DmP', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['buried-alive-avenged-sevenfold', 'Buried Alive', 'Avenged Sevenfold', 'D minor', 136, 4, 'DmP3', 'REP88', 'DROP_D_POWER', 'Dm F C G'],
  ['shepherd-of-fire-avenged-sevenfold', 'Shepherd of Fire', 'Avenged Sevenfold', 'D minor', 130, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['something-from-nothing-foo-fighters', 'Something from Nothing', 'Foo Fighters', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['run-foo-fighters', 'Run', 'Foo Fighters', 'E minor', 136, 3, 'Em1', 'REP88', 'STD_MIX', 'Em G D A'],
  ['rescued-foo-fighters', 'Rescued', 'Foo Fighters', 'G major', 128, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['east-jesus-nowhere-green-day', 'East Jesus Nowhere', 'Green Day', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['still-breathing-green-day', 'Still Breathing', 'Green Day', 'G major', 132, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dilemma-green-day', 'Dilemma', 'Green Day', 'D major', 148, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['bored-to-death-blink-182', 'Bored to Death', 'blink-182', 'D major', 156, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['one-more-time-blink-182', 'One More Time', 'blink-182', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['up-all-night-blink-182', 'Up All Night', 'blink-182', 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['i-cant-remember-alice-in-chains', 'I Can\'t Remember', 'Alice In Chains', 'E minor', 104, 3, 'Em2', 'REP80', 'EB_MIX', 'Em G D A'],
  ['all-secrets-known-alice-in-chains', 'All Secrets Known', 'Alice In Chains', 'E minor', 92, 3, 'EmP2', 'REP80', 'DROP_DB_POWER', 'Em G D A'],
  ['head-down-soundgarden', 'Head Down', 'Soundgarden', 'E minor', 100, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['by-crooked-steps-soundgarden', 'By Crooked Steps', 'Soundgarden', 'E minor', 110, 3, 'Em2', 'REP80', 'DROP_D_MIX', 'Em G D A'],
  ['hooker-with-a-penis-tool', 'Hooker with a Penis', 'Tool', 'A minor', 88, 4, 'AmP', 'REP88', 'DROP_D_POWER', 'Am C G D'],
  ['fear-inoculum-tool', 'Fear Inoculum', 'Tool', 'E minor', 100, 3, 'Em1', 'REP88', 'STD_MIX', 'Em G D A'],
  ['suffocate-staind', 'Suffocate', 'Staind', 'D minor', 104, 3, 'DmP', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['eyes-wide-open-staind', 'Eyes Wide Open', 'Staind', 'E minor', 108, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['cryin-like-a-bitch-godsmack', 'Cryin\' Like a Bitch', 'Godsmack', 'D minor', 120, 3, 'DmP2', 'REP80', 'DROP_D_POWER', 'Dm F C G'],
  ['bulletproof-godsmack', 'Bulletproof', 'Godsmack', 'E minor', 128, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['enjoy-your-slay-ice-nine-kills', 'Enjoy Your Slay', 'Ice Nine Kills', 'E minor', 148, 4, 'EmP3', 'REP88', 'DROP_C_POWER', 'Em G D A'],
  ['ex-mortis-ice-nine-kills', 'Ex-Mørtis', 'Ice Nine Kills', 'D minor', 150, 4, 'DmP3', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['yesterday-to-tomorrow-audioslave', 'Yesterday to Tomorrow', 'Audioslave', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['broken-city-audioslave', 'Broken City', 'Audioslave', 'D major', 118, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['gold-cobra-limp-bizkit', 'Gold Cobra', 'Limp Bizkit', 'E minor', 118, 3, 'EmP2', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['dad-vibes-limp-bizkit', 'Dad Vibes', 'Limp Bizkit', 'E minor', 104, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hit-that-the-offspring', 'Hit That', 'The Offspring', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['days-go-by-the-offspring', 'Days Go By', 'The Offspring', 'D major', 140, 3, 'D3', 'REP80', 'STD_MIX', 'D A G D'],
  ['the-pride-five-finger-death-punch', 'The Pride', 'Five Finger Death Punch', 'D minor', 128, 3, 'DmP', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['inside-out-five-finger-death-punch', 'Inside Out', 'Five Finger Death Punch', 'D minor', 132, 3, 'DmP2', 'REP80', 'DROP_C_POWER', 'Dm F C G'],
  ['sirens-pearl-jam', 'Sirens', 'Pearl Jam', 'G major', 116, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dance-of-the-clairvoyants-pearl-jam', 'Dance of the Clairvoyants', 'Pearl Jam', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['this-is-the-new-shit-marilyn-manson', 'This Is the New Shit', 'Marilyn Manson', 'E minor', 130, 3, 'EmP3', 'REP88', 'DROP_D_POWER', 'Em G D A'],
  ['killing-strangers-marilyn-manson', 'Killing Strangers', 'Marilyn Manson', 'E minor', 108, 3, 'EmP', 'REP80', 'DROP_D_POWER', 'Em G D A'],
  ['mandatory-suicide-slayer', 'Mandatory Suicide', 'Slayer', 'E minor', 172, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['repentless-slayer', 'Repentless', 'Slayer', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wake-up-dead-megadeth', 'Wake Up Dead', 'Megadeth', 'E minor', 112, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['trust-megadeth', 'Trust', 'Megadeth', 'E minor', 96, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['2-minutes-to-midnight-iron-maiden', '2 Minutes to Midnight', 'Iron Maiden', 'E minor', 136, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wrathchild-iron-maiden', 'Wrathchild', 'Iron Maiden', 'E minor', 160, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['turbo-lover-judas-priest', 'Turbo Lover', 'Judas Priest', 'E minor', 116, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['all-guns-blazing-judas-priest', 'All Guns Blazing', 'Judas Priest', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['neon-knights-black-sabbath', 'Neon Knights', 'Black Sabbath', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fairies-wear-boots-black-sabbath', 'Fairies Wear Boots', 'Black Sabbath', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['shout-at-the-devil-motley-crue', 'Shout at the Devil', 'Mötley Crüe', 'E minor', 152, 3, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['too-young-to-fall-in-love-motley-crue', 'Too Young to Fall in Love', 'Mötley Crüe', 'E minor', 144, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['nightrain-guns-n-roses', 'Nightrain', 'Guns N\' Roses', 'E major', 150, 3, 'E1', 'REP80', 'EB_MIX', 'E A B7 E'],
  ['november-rain-guns-n-roses', 'November Rain', 'Guns N\' Roses', 'D major', 80, 3, 'D1', 'REP88', 'STD_MIX', 'D A G D'],
  ['hot-for-teacher-van-halen', 'Hot for Teacher', 'Van Halen', 'E major', 176, 4, 'E1', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['unchained-van-halen', 'Unchained', 'Van Halen', 'D major', 132, 3, 'D2', 'REP80', 'EB_MIX', 'D A G A'],
  ['dazed-and-confused-led-zeppelin', 'Dazed and Confused', 'Led Zeppelin', 'E minor', 108, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['heartbreaker-led-zeppelin', 'Heartbreaker', 'Led Zeppelin', 'E minor', 96, 4, 'EmP', 'REP88', 'STD_POWER', 'Em G D A'],
  ['back-in-the-saddle-aerosmith', 'Back in the Saddle', 'Aerosmith', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['same-old-song-and-dance-aerosmith', 'Same Old Song and Dance', 'Aerosmith', 'E minor', 132, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bohemian-rhapsody-queen', 'Bohemian Rhapsody', 'Queen', 'Bb major', 72, 4, 'Bb1', 'REP88', 'STD_MIX', 'C G Am F'],
  ['another-one-bites-the-dust-queen', 'Another One Bites the Dust', 'Queen', 'B minor', 110, 2, 'BmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['i-was-made-for-lovin-you-kiss', 'I Was Made for Lovin’ You', 'KISS', 'E minor', 128, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lick-it-up-kiss', 'Lick It Up', 'KISS', 'E minor', 124, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
];

const HARD_POWER = {
  1: 'A slow, heavy riff with simple power chords.',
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
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION24_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION24_PATTERNS[pattern];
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

export const EXPANSION24_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
