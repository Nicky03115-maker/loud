// Catalog definitions for the 100 songs added in the sixty-fourth library
// expansion (song batch 62). Spread across five lanes, ten bands and two songs
// each: Middle Eastern and North African rock and metal; industrial metal and
// electro rock deeper cuts; 70s and 80s soft rock and yacht rock; British and
// Irish folk rock; and 70s heavy metal and hard rock deeper cuts. 33 bands are new to the library and 17 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION63_PATTERNS } from './song-expansion63-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION64_PATTERNS = EXPANSION63_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Middle Eastern and North African rock and metal
  ['all-is-one-orphaned-land', 'All Is One', 'Orphaned Land', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['norra-el-norra-entering-the-ark-orphaned-land', 'Norra el Norra (Entering the Ark)', 'Orphaned Land', 'E minor', 150, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sphinx-melechesh', 'Sphinx', 'Melechesh', 'E minor', 172, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ladders-to-sumeria-melechesh', 'Ladders to Sumeria', 'Melechesh', 'D minor', 164, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['believer-myrath', 'Believer', 'Myrath', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['tales-of-the-sands-myrath', 'Tales of the Sands', 'Myrath', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['flesh-and-memories-nervecell', 'Flesh & Memories', 'Nervecell', 'D minor', 176, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['all-eyes-on-them-nervecell', 'All Eyes on Them', 'Nervecell', 'E minor', 168, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['roman-mashrou-leila', 'Roman', "Mashrou' Leila", 'A minor', 112, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['3-minutes-mashrou-leila', '3 Minutes', "Mashrou' Leila", 'D minor', 104, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['telk-qadeya-cairokee', 'Telk Qadeya', 'Cairokee', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['basrah-w-atooh-cairokee', 'Basrah w Atooh', 'Cairokee', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['el-makina-jadal', 'El Makina', 'JadaL', 'D minor', 116, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['yumain-o-leila-jadal', 'Yumain O Leila', 'JadaL', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['alber-autostrad', 'Alber', 'Autostrad', 'A minor', 108, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['rahat-ya-khal-autostrad', 'Rahat Ya Khal', 'Autostrad', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mafi-mennik-aziz-maraka', 'Mafi Mennik', 'Aziz Maraka', 'D major', 102, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['bint-el-nas-aziz-maraka', 'Bint El Nas', 'Aziz Maraka', 'A minor', 96, 2, 'Am2', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['inta-omri-khalas', 'Inta Omri', 'Khalas', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['alf-leila-khalas', 'Alf Leila', 'Khalas', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Industrial metal and electro rock deeper cuts
  ['free-your-hate-kmfdm', 'Free Your Hate', 'KMFDM', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wwiii-kmfdm', 'WWIII', 'KMFDM', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['burning-inside-ministry', 'Burning Inside', 'Ministry', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['thieves-ministry', 'Thieves', 'Ministry', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['smothered-hope-skinny-puppy', 'Smothered Hope', 'Skinny Puppy', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dig-it-skinny-puppy', 'Dig It', 'Skinny Puppy', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['no-shuffle-front-242', 'No Shuffle', 'Front 242', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['body-to-body-front-242', 'Body to Body', 'Front 242', 'D minor', 124, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['join-in-the-chant-nitzer-ebb', 'Join in the Chant', 'Nitzer Ebb', 'E minor', 126, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['control-im-here-nitzer-ebb', "Control I'm Here", 'Nitzer Ebb', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['millennium-front-line-assembly', 'Millennium', 'Front Line Assembly', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['iceolate-front-line-assembly', 'Iceolate', 'Front Line Assembly', 'E minor', 126, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['christbait-rising-godflesh', 'Christbait Rising', 'Godflesh', 'D minor', 96, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['crush-my-soul-godflesh', 'Crush My Soul', 'Godflesh', 'E minor', 104, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['something-i-can-never-have-nine-inch-nails', 'Something I Can Never Have', 'Nine Inch Nails', 'A minor', 92, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['sin-nine-inch-nails', 'Sin', 'Nine Inch Nails', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['engel-rammstein', 'Engel', 'Rammstein', 'D minor', 124, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['mein-herz-brennt-rammstein', 'Mein Herz Brennt', 'Rammstein', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cake-and-sodomy-marilyn-manson', 'Cake and Sodomy', 'Marilyn Manson', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['get-your-gunn-marilyn-manson', 'Get Your Gunn', 'Marilyn Manson', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // 70s and 80s soft rock and yacht rock
  ['peg-steely-dan', 'Peg', 'Steely Dan', 'G major', 124, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['deacon-blues-steely-dan', 'Deacon Blues', 'Steely Dan', 'D major', 88, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['sara-smile-hall-and-oates', 'Sara Smile', 'Hall & Oates', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['you-make-my-dreams-hall-and-oates', 'You Make My Dreams', 'Hall & Oates', 'A major', 132, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['sweet-freedom-michael-mcdonald', 'Sweet Freedom', 'Michael McDonald', 'G major', 112, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['i-keep-forgettin-every-time-youre-near-michael-mcdonald', "I Keep Forgettin' (Every Time You're Near)", 'Michael McDonald', 'E minor', 96, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['this-is-it-kenny-loggins', 'This Is It', 'Kenny Loggins', 'D major', 120, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['whenever-i-call-you-friend-kenny-loggins', 'Whenever I Call You Friend', 'Kenny Loggins', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sailing-christopher-cross', 'Sailing', 'Christopher Cross', 'D major', 88, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['ride-like-the-wind-christopher-cross', 'Ride Like the Wind', 'Christopher Cross', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['biggest-part-of-me-ambrosia', 'Biggest Part of Me', 'Ambrosia', 'G major', 124, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['how-much-i-feel-ambrosia', 'How Much I Feel', 'Ambrosia', 'D major', 96, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['escape-the-pina-colada-song-rupert-holmes', 'Escape (The Piña Colada Song)', 'Rupert Holmes', 'D major', 116, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['answering-machine-rupert-holmes', 'Answering Machine', 'Rupert Holmes', 'G major', 102, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['baby-come-back-player', 'Baby Come Back', 'Player', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['this-time-im-in-it-for-love-player', "This Time I'm in It for Love", 'Player', 'D major', 108, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['ill-supply-the-love-toto', "I'll Supply the Love", 'Toto', 'A major', 128, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['pamela-toto', 'Pamela', 'Toto', 'E major', 120, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['take-the-long-way-home-supertramp', 'Take the Long Way Home', 'Supertramp', 'G major', 112, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['its-raining-again-supertramp', "It's Raining Again", 'Supertramp', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // British and Irish folk rock
  ['meet-on-the-ledge-fairport-convention', 'Meet on the Ledge', 'Fairport Convention', 'G major', 138, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['who-knows-where-the-time-goes-fairport-convention', 'Who Knows Where the Time Goes?', 'Fairport Convention', 'D major', 92, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['all-around-my-hat-steeleye-span', 'All Around My Hat', 'Steeleye Span', 'G major', 132, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['gaudete-steeleye-span', 'Gaudete', 'Steeleye Span', 'A minor', 108, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['light-flight-pentangle', 'Light Flight', 'Pentangle', 'A minor', 148, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['let-no-man-steal-your-thyme-pentangle', 'Let No Man Steal Your Thyme', 'Pentangle', 'A minor', 96, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['lady-eleanor-lindisfarne', 'Lady Eleanor', 'Lindisfarne', 'G major', 108, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['meet-me-on-the-corner-lindisfarne', 'Meet Me on the Corner', 'Lindisfarne', 'D major', 118, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['1952-vincent-black-lightning-richard-thompson', '1952 Vincent Black Lightning', 'Richard Thompson', 'G major', 112, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['beeswing-richard-thompson', 'Beeswing', 'Richard Thompson', 'D major', 88, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['solid-air-john-martyn', 'Solid Air', 'John Martyn', 'E minor', 72, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['may-you-never-john-martyn', 'May You Never', 'John Martyn', 'G major', 102, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-blacksmith-planxty', 'The Blacksmith', 'Planxty', 'A minor', 108, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['follow-me-up-to-carlow-planxty', 'Follow Me Up to Carlow', 'Planxty', 'E minor', 132, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['women-of-ireland-the-chieftains', 'Women of Ireland', 'The Chieftains', 'D minor', 76, 2, 'Dm1', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['the-foggy-dew-the-chieftains', 'The Foggy Dew', 'The Chieftains', 'E minor', 84, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['the-wild-rover-the-dubliners', 'The Wild Rover', 'The Dubliners', 'G major', 128, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-black-velvet-band-the-dubliners', 'The Black Velvet Band', 'The Dubliners', 'D major', 124, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['need-your-love-so-bad-fleetwood-mac', 'Need Your Love So Bad', 'Fleetwood Mac', 'A minor', 68, 2, 'BluesAm', 'REP80', 'STD_MIX', 'Am Dm E Am'],
  ['the-green-manalishi-with-the-two-prong-crown-fleetwood-mac', 'The Green Manalishi (With the Two Prong Crown)', 'Fleetwood Mac', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // 70s heavy metal and hard rock deeper cuts
  ['harvester-of-eyes-blue-oyster-cult', 'Harvester of Eyes', 'Blue Oyster Cult', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hot-rails-to-hell-blue-oyster-cult', 'Hot Rails to Hell', 'Blue Oyster Cult', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['shoot-shoot-ufo', 'Shoot Shoot', 'UFO', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['only-you-can-rock-me-ufo', 'Only You Can Rock Me', 'UFO', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['breadfan-budgie', 'Breadfan', 'Budgie', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['in-for-the-kill-budgie', 'In for the Kill', 'Budgie', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['lions-christians-bang', 'Lions, Christians', 'Bang', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['questions-bang', 'Questions', 'Bang', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['stone-woman-dust', 'Stone Woman', 'Dust', 'E major', 116, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['from-a-dry-camel-dust', 'From a Dry Camel', 'Dust', 'D minor', 108, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sunrise-come-my-way-buffalo', 'Sunrise (Come My Way)', 'Buffalo', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['shylock-buffalo', 'Shylock', 'Buffalo', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['loving-you-iron-claw', 'Loving You', 'Iron Claw', 'E major', 120, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['skullcrusher-iron-claw', 'Skullcrusher', 'Iron Claw', 'E minor', 136, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ride-the-sky-lucifers-friend', 'Ride the Sky', "Lucifer's Friend", 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['toxic-shadows-lucifers-friend', 'Toxic Shadows', "Lucifer's Friend", 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['loving-you-sunday-morning-scorpions', 'Loving You Sunday Morning', 'Scorpions', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['in-trance-scorpions', 'In Trance', 'Scorpions', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dont-believe-a-word-thin-lizzy', "Don't Believe a Word", 'Thin Lizzy', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['killer-on-the-loose-thin-lizzy', 'Killer on the Loose', 'Thin Lizzy', 'D minor', 144, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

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

export const EXPANSION64_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION64_PATTERNS[pattern];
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

export const EXPANSION64_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
