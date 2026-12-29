// Catalog definitions for the 100 songs added in the sixty-fifth library
// expansion (song batch 63). Spread across five lanes, ten bands and two songs
// each: Greek rock and metal; 70s to 80s power pop and glam pop; 2000s to 2010s
// active rock radio deeper cuts; blackgaze and shoegaze metal; and 70s funk and
// soul guitar. 29 bands are new to the library and 21 bands add deeper cuts. Every song was checked against
// the full library by artist and title before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION64_PATTERNS } from './song-expansion64-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION65_PATTERNS = EXPANSION64_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Greek rock and metal
  ['mercenary-man-firewind', 'Mercenary Man', 'Firewind', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['falling-to-pieces-firewind', 'Falling to Pieces', 'Firewind', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['ishtar-celebrate-your-beauty-nightfall', 'Ishtar (Celebrate Your Beauty)', 'Nightfall', 'D minor', 126, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['iris-and-the-burning-aureole-nightfall', 'Iris (And the Burning Aureole)', 'Nightfall', 'E minor', 118, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['apokathilosis-suicidal-angels', 'Apokathilosis', 'Suicidal Angels', 'E minor', 176, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['bloodbath-suicidal-angels', 'Bloodbath', 'Suicidal Angels', 'D minor', 184, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['rain-and-tears-aphrodites-child', 'Rain and Tears', "Aphrodite's Child", 'D major', 84, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['the-four-horsemen-aphrodites-child', 'The Four Horsemen', "Aphrodite's Child", 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['starvation-socrates-drank-the-conium', 'Starvation', 'Socrates Drank the Conium', 'E minor', 104, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['mountains-socrates-drank-the-conium', 'Mountains', 'Socrates Drank the Conium', 'D minor', 112, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['epapses-agapi-na-thimizis-pyx-lax', 'Epapses Agapi Na Thimizis', 'Pyx Lax', 'A minor', 116, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['i-palies-agapes-pane-ston-paradiso-pyx-lax', 'I Palies Agapes Pane Ston Paradiso', 'Pyx Lax', 'E minor', 104, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['taksidiara-psichi-trypes', 'Taksidiara Psichi', 'Trypes', 'E minor', 126, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['amnisia-trypes', 'Amnisia', 'Trypes', 'A minor', 132, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['klemeno-podilato-stereo-nova', 'Klemeno Podilato', 'Stereo Nova', 'A minor', 118, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['nea-zoi-705-stereo-nova', 'Nea Zoi 705', 'Stereo Nova', 'E minor', 108, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['grandis-spiritus-diavolos-rotting-christ', 'Grandis Spiritus Diavolos', 'Rotting Christ', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['a-dead-poem-rotting-christ', 'A Dead Poem', 'Rotting Christ', 'E minor', 108, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['anubis-septicflesh', 'Anubis', 'Septicflesh', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['portrait-of-a-headless-man-septicflesh', 'Portrait of a Headless Man', 'Septicflesh', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Power pop and glam pop 70s to 80s
  ['dream-police-cheap-trick', 'Dream Police', 'Cheap Trick', 'A minor', 128, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['the-flame-cheap-trick', 'The Flame', 'Cheap Trick', 'D major', 76, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['what-i-like-about-you-the-romantics', 'What I Like About You', 'The Romantics', 'A major', 160, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['talking-in-your-sleep-the-romantics', 'Talking in Your Sleep', 'The Romantics', 'A minor', 128, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['a-million-miles-away-the-plimsouls', 'A Million Miles Away', 'The Plimsouls', 'A major', 152, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['zero-hour-the-plimsouls', 'Zero Hour', 'The Plimsouls', 'E minor', 140, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['yellow-pills-20-20', 'Yellow Pills', '20/20', 'G major', 138, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['remember-the-lightning-20-20', 'Remember the Lightning', '20/20', 'D major', 132, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['starry-eyes-the-records', 'Starry Eyes', 'The Records', 'G major', 150, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['teenarama-the-records', 'Teenarama', 'The Records', 'D major', 144, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['tomorrow-night-shoes', 'Tomorrow Night', 'Shoes', 'A major', 136, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['too-late-shoes', 'Too Late', 'Shoes', 'G major', 148, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['im-on-fire-dwight-twilley-band', "I'm on Fire", 'Dwight Twilley Band', 'E major', 132, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['looking-for-the-magic-dwight-twilley-band', 'Looking for the Magic', 'Dwight Twilley Band', 'G major', 128, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['in-the-street-big-star', 'In the Street', 'Big Star', 'A major', 132, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['the-ballad-of-el-goodo-big-star', 'The Ballad of El Goodo', 'Big Star', 'G major', 84, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['drive-the-cars', 'Drive', 'The Cars', 'A minor', 92, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['lets-go-the-cars', "Let's Go", 'The Cars', 'A major', 132, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['little-willy-sweet', 'Little Willy', 'Sweet', 'D major', 128, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['block-buster-sweet', 'Block Buster!', 'Sweet', 'A major', 136, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],

  // 2000s to 2010s active rock radio deeper cuts
  ['blame-it-on-the-boom-boom-black-stone-cherry', 'Blame It on the Boom Boom', 'Black Stone Cherry', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['in-my-blood-black-stone-cherry', 'In My Blood', 'Black Stone Cherry', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['better-than-me-hinder', 'Better Than Me', 'Hinder', 'G major', 76, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['use-me-hinder', 'Use Me', 'Hinder', 'E minor', 122, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['next-2-you-buckcherry', 'Next 2 You', 'Buckcherry', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ridin-buckcherry', "Ridin'", 'Buckcherry', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['drowning-saving-abel', 'Drowning', 'Saving Abel', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['new-tattoo-saving-abel', 'New Tattoo', 'Saving Abel', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['over-and-under-egypt-central', 'Over and Under', 'Egypt Central', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['taking-you-down-egypt-central', 'Taking You Down', 'Egypt Central', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['faceless-red', 'Faceless', 'RED', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['let-the-sparks-fly-red', 'Let the Sparks Fly', 'RED', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['halo-starset', 'Halo', 'Starset', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['die-for-you-starset', 'Die for You', 'Starset', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mr-mtv-nothing-more', 'Mr. MTV', 'Nothing More', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['christ-copyright-nothing-more', 'Christ Copyright', 'Nothing More', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['santa-monica-theory-of-a-deadman', 'Santa Monica', 'Theory of a Deadman', 'G major', 92, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['all-or-nothing-theory-of-a-deadman', 'All or Nothing', 'Theory of a Deadman', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['not-again-staind', 'Not Again', 'Staind', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['suffer-staind', 'Suffer', 'Staind', 'D minor', 126, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Blackgaze and shoegaze metal
  ['brought-to-the-water-deafheaven', 'Brought to the Water', 'Deafheaven', 'E minor', 168, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['honeycomb-deafheaven', 'Honeycomb', 'Deafheaven', 'D minor', 172, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ecailles-de-lune-pt-1-alcest', 'Écailles de lune, Pt. 1', 'Alcest', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['percees-de-lumiere-alcest', 'Percées de Lumière', 'Alcest', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['golden-number-ghost-bath', 'Golden Number', 'Ghost Bath', 'E minor', 160, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['happyhouse-ghost-bath', 'Happyhouse', 'Ghost Bath', 'D minor', 172, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['bruma-mol', 'Bruma', 'MØL', 'D minor', 160, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['storm-mol', 'Storm', 'MØL', 'E minor', 176, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['melting-sun-i-azure-chimes-lantlos', 'Melting Sun I: Azure Chimes', 'Lantlôs', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['melting-sun-iv-jade-fields-lantlos', 'Melting Sun IV: Jade Fields', 'Lantlôs', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['retreat-to-hibernate-heretoir', 'Retreat to Hibernate', 'Heretoir', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['golden-dust-heretoir', 'Golden Dust', 'Heretoir', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lappel-du-vide-sylvaine', "L'appel du vide", 'Sylvaine', 'A minor', 112, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['nowhere-still-somewhere-sylvaine', 'Nowhere, Still Somewhere', 'Sylvaine', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['ljos-i-stormi-solstafir', 'Ljós í stormi', 'Sólstafir', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['otta-solstafir', 'Ótta', 'Sólstafir', 'D minor', 100, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['up-and-atom-astronoid', 'Up and Atom', 'Astronoid', 'D major', 168, 4, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['incandescent-astronoid', 'Incandescent', 'Astronoid', 'E minor', 180, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dark-stone-holy-fawn', 'Dark Stone', 'Holy Fawn', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['drag-me-into-the-woods-holy-fawn', 'Drag Me into the Woods', 'Holy Fawn', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // 70s funk and soul guitar
  ['maggot-brain-funkadelic', 'Maggot Brain', 'Funkadelic', 'E minor', 72, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['can-you-get-to-that-funkadelic', 'Can You Get to That', 'Funkadelic', 'G major', 92, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['flash-light-parliament', 'Flash Light', 'Parliament', 'E minor', 105, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['p-funk-wants-to-get-funked-up-parliament', 'P. Funk (Wants to Get Funked Up)', 'Parliament', 'D minor', 100, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['boogie-wonderland-earth-wind-and-fire', 'Boogie Wonderland', 'Earth, Wind & Fire', 'A minor', 132, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['lets-groove-earth-wind-and-fire', "Let's Groove", 'Earth, Wind & Fire', 'E minor', 126, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['jungle-boogie-kool-and-the-gang', 'Jungle Boogie', 'Kool & the Gang', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['celebration-kool-and-the-gang', 'Celebration', 'Kool & the Gang', 'G major', 122, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['fire-ohio-players', 'Fire', 'Ohio Players', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['love-rollercoaster-ohio-players', 'Love Rollercoaster', 'Ohio Players', 'A minor', 116, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['thank-you-falettinme-be-mice-elf-agin-sly-and-the-family-stone', 'Thank You (Falettinme Be Mice Elf Agin)', 'Sly and the Family Stone', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['everyday-people-sly-and-the-family-stone', 'Everyday People', 'Sly and the Family Stone', 'G major', 116, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['low-rider-war', 'Low Rider', 'War', 'E minor', 100, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['why-cant-we-be-friends-war', "Why Can't We Be Friends?", 'War', 'G major', 92, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['what-is-hip-tower-of-power', 'What Is Hip?', 'Tower of Power', 'E minor', 108, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['so-very-hard-to-go-tower-of-power', 'So Very Hard to Go', 'Tower of Power', 'G major', 78, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hey-pocky-a-way-the-meters', 'Hey Pocky A-Way', 'The Meters', 'D minor', 100, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['chicken-strut-the-meters', 'Chicken Strut', 'The Meters', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['move-on-up-curtis-mayfield', 'Move On Up', 'Curtis Mayfield', 'D minor', 134, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['freddies-dead-curtis-mayfield', "Freddie's Dead", 'Curtis Mayfield', 'E minor', 90, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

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

export const EXPANSION65_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION65_PATTERNS[pattern];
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

export const EXPANSION65_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
