// Catalog definitions for the 100 songs added in the thirty-seventh library
// expansion (song batch 35). Spread across five lanes, ten bands and two songs
// each: post-grunge and radio rock deeper cuts; ska punk and third wave ska;
// glam rock and 70s rock; 90s and 2000s British rock and indie; and industrial
// and dark electronic rock. 40 bands are new to the library, including
// Tantric, Oleander, Tonic, Vertical Horizon, The Mighty Mighty Bosstones, Sublime, Save Ferris, The Aquabats, Streetlight Manifesto, Catch 22, Mustard Plug, The Suicide Machines, The Specials, Madness, David Bowie, T. Rex, Mott the Hoople, Sweet, Roxy Music, Elton John, Faces, Rod Stewart, Kasabian, The Libertines, The Kooks, Stereophonics, Manic Street Preachers, The Verve, Suede, Pulp, Celldweller, Blue Stahli, Pendulum, The Prodigy, The Crystal Method, Front Line Assembly, Front 242, VNV Nation, Combichrist, The Birthday Massacre.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Original tunings are stated in the matching chart note. Every chart
// has 11 sections.

import { EXPANSION36_PATTERNS } from './song-expansion36-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION37_PATTERNS = EXPANSION36_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Post-grunge and radio rock deeper cuts
  ['when-im-gone-3-doors-down', "When I'm Gone", '3 Doors Down', 'G major', 148, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['loser-3-doors-down', 'Loser', '3 Doors Down', 'D major', 112, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['photograph-nickelback', 'Photograph', 'Nickelback', 'G major', 76, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['far-away-nickelback', 'Far Away', 'Nickelback', 'G major', 84, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['one-last-breath-creed', 'One Last Breath', 'Creed', 'D major', 82, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['my-sacrifice-creed', 'My Sacrifice', 'Creed', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['home-daughtry', 'Home', 'Daughtry', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['what-about-now-daughtry', 'What About Now', 'Daughtry', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['first-time-lifehouse', 'First Time', 'Lifehouse', 'D major', 142, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['halfway-gone-lifehouse', 'Halfway Gone', 'Lifehouse', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['breakdown-tantric', 'Breakdown', 'Tantric', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mourning-tantric', 'Mourning', 'Tantric', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['falls-on-me-fuel', 'Falls on Me', 'Fuel', 'E minor', 134, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wasted-time-fuel', 'Wasted Time', 'Fuel', 'A minor', 124, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['i-walk-alone-oleander', 'I Walk Alone', 'Oleander', 'E minor', 130, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['are-you-there-oleander', 'Are You There?', 'Oleander', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['if-you-could-only-see-tonic', 'If You Could Only See', 'Tonic', 'G major', 92, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['open-up-your-eyes-tonic', 'Open Up Your Eyes', 'Tonic', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['everything-you-want-vertical-horizon', 'Everything You Want', 'Vertical Horizon', 'D major', 92, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['youre-a-god-vertical-horizon', "You're a God", 'Vertical Horizon', 'E major', 125, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // Ska punk and third wave ska
  ['the-impression-that-i-get-the-mighty-mighty-bosstones', 'The Impression That I Get', 'The Mighty Mighty Bosstones', 'A major', 158, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['someday-i-suppose-the-mighty-mighty-bosstones', 'Someday I Suppose', 'The Mighty Mighty Bosstones', 'G major', 136, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['what-i-got-sublime', 'What I Got', 'Sublime', 'D major', 96, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['santeria-sublime', 'Santeria', 'Sublime', 'E major', 104, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['come-on-eileen-save-ferris', 'Come On Eileen', 'Save Ferris', 'C major', 128, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['goodbye-save-ferris', 'Goodbye', 'Save Ferris', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['super-rad-the-aquabats', 'Super Rad!', 'The Aquabats', 'G major', 142, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['pool-party-the-aquabats', 'Pool Party', 'The Aquabats', 'E major', 165, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['point-counterpoint-streetlight-manifesto', 'Point/Counterpoint', 'Streetlight Manifesto', 'D major', 168, 4, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['a-better-place-a-better-time-streetlight-manifesto', 'A Better Place, a Better Time', 'Streetlight Manifesto', 'G major', 152, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['keasbey-nights-catch-22', 'Keasbey Nights', 'Catch 22', 'A major', 170, 4, 'A2', 'REP88', 'STD_MIX', 'A E D A'],
  ['1234-1234-catch-22', '1234, 1234', 'Catch 22', 'D major', 165, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['mr-smiley-mustard-plug', 'Mr. Smiley', 'Mustard Plug', 'E major', 172, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['beer-mustard-plug', 'Beer', 'Mustard Plug', 'A major', 160, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['new-girl-the-suicide-machines', 'New Girl', 'The Suicide Machines', 'D major', 180, 4, 'D2', 'REP88', 'STD_MIX', 'D A G A'],
  ['no-face-the-suicide-machines', 'No Face', 'The Suicide Machines', 'E minor', 174, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['a-message-to-you-rudy-the-specials', 'A Message to You Rudy', 'The Specials', 'D minor', 128, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ghost-town-the-specials', 'Ghost Town', 'The Specials', 'D minor', 148, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['our-house-madness', 'Our House', 'Madness', 'C major', 122, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['one-step-beyond-madness', 'One Step Beyond', 'Madness', 'A minor', 140, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],

  // Glam rock and 70s rock
  ['rebel-rebel-david-bowie', 'Rebel Rebel', 'David Bowie', 'A major', 126, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['ziggy-stardust-david-bowie', 'Ziggy Stardust', 'David Bowie', 'G major', 160, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bang-a-gong-get-it-on-t-rex', 'Bang a Gong (Get It On)', 'T. Rex', 'G major', 124, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['20th-century-boy-t-rex', '20th Century Boy', 'T. Rex', 'E major', 136, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['all-the-young-dudes-mott-the-hoople', 'All the Young Dudes', 'Mott the Hoople', 'D major', 72, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G A'],
  ['all-the-way-from-memphis-mott-the-hoople', 'All the Way from Memphis', 'Mott the Hoople', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['ballroom-blitz-sweet', 'Ballroom Blitz', 'Sweet', 'A major', 136, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['fox-on-the-run-sweet', 'Fox on the Run', 'Sweet', 'E major', 126, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['cum-on-feel-the-noize-slade', 'Cum On Feel the Noize', 'Slade', 'A major', 136, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['mama-weer-all-crazee-now-slade', 'Mama Weer All Crazee Now', 'Slade', 'E major', 142, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['elected-alice-cooper', 'Elected', 'Alice Cooper', 'A major', 130, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['hey-stoopid-alice-cooper', 'Hey Stoopid', 'Alice Cooper', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['love-is-the-drug-roxy-music', 'Love Is the Drug', 'Roxy Music', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['virginia-plain-roxy-music', 'Virginia Plain', 'Roxy Music', 'A major', 146, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['saturday-nights-alright-for-fighting-elton-john', "Saturday Night's Alright for Fighting", 'Elton John', 'C major', 148, 3, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['rocket-man-elton-john', 'Rocket Man', 'Elton John', 'C major', 72, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['stay-with-me-faces', 'Stay with Me', 'Faces', 'A major', 130, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['ooh-la-la-faces', 'Ooh La La', 'Faces', 'G major', 102, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['maggie-may-rod-stewart', 'Maggie May', 'Rod Stewart', 'D major', 128, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['you-wear-it-well-rod-stewart', 'You Wear It Well', 'Rod Stewart', 'C major', 126, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],

  // 90s and 2000s British rock and indie
  ['club-foot-kasabian', 'Club Foot', 'Kasabian', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['fire-kasabian', 'Fire', 'Kasabian', 'G major', 126, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['stockholm-syndrome-muse', 'Stockholm Syndrome', 'Muse', 'D minor', 138, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['new-born-muse', 'New Born', 'Muse', 'E minor', 148, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['cant-stand-me-now-the-libertines', "Can't Stand Me Now", 'The Libertines', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['dont-look-back-into-the-sun-the-libertines', "Don't Look Back into the Sun", 'The Libertines', 'A major', 152, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['flathead-the-fratellis', 'Flathead', 'The Fratellis', 'E minor', 156, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['whistle-for-the-choir-the-fratellis', 'Whistle for the Choir', 'The Fratellis', 'D major', 120, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['naive-the-kooks', 'Naive', 'The Kooks', 'D major', 136, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['she-moves-in-her-own-way-the-kooks', 'She Moves in Her Own Way', 'The Kooks', 'G major', 124, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dakota-stereophonics', 'Dakota', 'Stereophonics', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-bartender-and-the-thief-stereophonics', 'The Bartender and the Thief', 'Stereophonics', 'G major', 132, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['a-design-for-life-manic-street-preachers', 'A Design for Life', 'Manic Street Preachers', 'C major', 122, 3, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['motorcycle-emptiness-manic-street-preachers', 'Motorcycle Emptiness', 'Manic Street Preachers', 'E minor', 126, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bitter-sweet-symphony-the-verve', 'Bitter Sweet Symphony', 'The Verve', 'E major', 86, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['lucky-man-the-verve', 'Lucky Man', 'The Verve', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['beautiful-ones-suede', 'Beautiful Ones', 'Suede', 'A major', 134, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['animal-nitrate-suede', 'Animal Nitrate', 'Suede', 'E major', 142, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['common-people-pulp', 'Common People', 'Pulp', 'C major', 138, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['disco-2000-pulp', 'Disco 2000', 'Pulp', 'D major', 124, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],

  // Industrial and dark electronic rock
  ['switchback-celldweller', 'Switchback', 'Celldweller', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['frozen-celldweller', 'Frozen', 'Celldweller', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ultranumb-blue-stahli', 'ULTRAnumb', 'Blue Stahli', 'D minor', 132, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['scrape-blue-stahli', 'Scrape', 'Blue Stahli', 'E minor', 136, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['propane-nightmares-pendulum', 'Propane Nightmares', 'Pendulum', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['witchcraft-pendulum', 'Witchcraft', 'Pendulum', 'E minor', 174, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['firestarter-the-prodigy', 'Firestarter', 'The Prodigy', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['breathe-the-prodigy', 'Breathe', 'The Prodigy', 'D minor', 112, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['busy-child-the-crystal-method', 'Busy Child', 'The Crystal Method', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['name-of-the-game-the-crystal-method', 'Name of the Game', 'The Crystal Method', 'D minor', 116, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['mindphaser-front-line-assembly', 'Mindphaser', 'Front Line Assembly', 'D minor', 130, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['plasticity-front-line-assembly', 'Plasticity', 'Front Line Assembly', 'E minor', 140, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['headhunter-front-242', 'Headhunter', 'Front 242', 'E minor', 126, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['welcome-to-paradise-front-242', 'Welcome to Paradise', 'Front 242', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['chrome-vnv-nation', 'Chrome', 'VNV Nation', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['illusion-vnv-nation', 'Illusion', 'VNV Nation', 'D minor', 130, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['get-your-body-beat-combichrist', 'Get Your Body Beat', 'Combichrist', 'E minor', 140, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['never-surrender-combichrist', 'Never Surrender', 'Combichrist', 'D minor', 138, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['red-stars-the-birthday-massacre', 'Red Stars', 'The Birthday Massacre', 'E minor', 126, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['looking-glass-the-birthday-massacre', 'Looking Glass', 'The Birthday Massacre', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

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

export const EXPANSION37_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION37_PATTERNS[pattern];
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

export const EXPANSION37_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
