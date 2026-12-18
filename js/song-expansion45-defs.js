// Catalog definitions for the 100 songs added in the forty-fifth library
// expansion (song batch 43). Spread across five lanes, ten bands and two songs
// each: black metal and Norwegian legends; blues and soul women; math rock and
// instrumental rock; classic and outlaw country; and power metal deeper cuts.
// 39 bands are new to the library and 11 bands add deeper cuts.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION44_PATTERNS } from './song-expansion44-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION45_PATTERNS = EXPANSION44_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Black metal and Norwegian legends
  ['de-mysteriis-dom-sathanas-mayhem', 'De Mysteriis Dom Sathanas', 'Mayhem', 'E minor', 126, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['deathcrush-mayhem', 'Deathcrush', 'Mayhem', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['transilvanian-hunger-darkthrone', 'Transilvanian Hunger', 'Darkthrone', 'E minor', 180, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['a-blaze-in-the-northern-sky-darkthrone', 'A Blaze in the Northern Sky', 'Darkthrone', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['inno-a-satana-emperor', 'Inno a Satana', 'Emperor', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['i-am-the-black-wizards-emperor', 'I Am the Black Wizards', 'Emperor', 'E minor', 144, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['at-the-heart-of-winter-immortal', 'At the Heart of Winter', 'Immortal', 'D minor', 164, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['sons-of-northern-darkness-immortal', 'Sons of Northern Darkness', 'Immortal', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['mourning-palace-dimmu-borgir', 'Mourning Palace', 'Dimmu Borgir', 'D minor', 142, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['progenies-of-the-great-apocalypse-dimmu-borgir', 'Progenies of the Great Apocalypse', 'Dimmu Borgir', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dusk-and-her-embrace-cradle-of-filth', 'Dusk and Her Embrace', 'Cradle of Filth', 'A minor', 146, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['her-ghost-in-the-fog-cradle-of-filth', 'Her Ghost in the Fog', 'Cradle of Filth', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['mother-north-satyricon', 'Mother North', 'Satyricon', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['k-i-n-g-satyricon', 'K.I.N.G.', 'Satyricon', 'E minor', 150, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['loke-enslaved', 'Loke', 'Enslaved', 'A minor', 140, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['isa-enslaved', 'Isa', 'Enslaved', 'E minor', 148, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['blood-fire-death-bathory', 'Blood Fire Death', 'Bathory', 'D minor', 152, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-golden-walls-of-heaven-bathory', 'The Golden Walls of Heaven', 'Bathory', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['welcome-to-hell-venom', 'Welcome to Hell', 'Venom', 'E minor', 168, 2, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['morbid-metal-venom', 'Morbid Metal', 'Venom', 'D minor', 176, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Blues and soul women
  ['come-to-my-window-melissa-etheridge', 'Come to My Window', 'Melissa Etheridge', 'D major', 110, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['im-the-only-one-melissa-etheridge', "I'm the Only One", 'Melissa Etheridge', 'G major', 120, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['something-to-talk-about-bonnie-raitt', 'Something to Talk About', 'Bonnie Raitt', 'A major', 104, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['love-sneakin-up-on-you-bonnie-raitt', "Love Sneakin' Up on You", 'Bonnie Raitt', 'G major', 126, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['piece-of-my-heart-janis-joplin', 'Piece of My Heart', 'Janis Joplin', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['mercedes-benz-janis-joplin', 'Mercedes Benz', 'Janis Joplin', 'A major', 80, 1, 'A1', 'REP80', 'STD_OPEN', 'A D E'],
  ['leave-the-light-on-beth-hart', 'Leave the Light On', 'Beth Hart', 'G major', 78, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['la-song-beth-hart', 'LA Song', 'Beth Hart', 'D minor', 114, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-story-brandi-carlile', 'The Story', 'Brandi Carlile', 'C major', 88, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['the-joke-brandi-carlile', 'The Joke', 'Brandi Carlile', 'G major', 76, 2, 'G3', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['stay-high-brittany-howard', 'Stay High', 'Brittany Howard', 'C major', 84, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['history-repeats-brittany-howard', 'History Repeats', 'Brittany Howard', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['you-are-not-alone-mavis-staples', 'You Are Not Alone', 'Mavis Staples', 'G major', 76, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ill-take-you-there-mavis-staples', "I'll Take You There", 'Mavis Staples', 'C major', 100, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['always-alright-alabama-shakes', 'Always Alright', 'Alabama Shakes', 'E minor', 124, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sound-and-color-alabama-shakes', 'Sound & Color', 'Alabama Shakes', 'D minor', 96, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['trouble-in-mind-larkin-poe', 'Trouble in Mind', 'Larkin Poe', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mad-as-a-hatter-larkin-poe', 'Mad as a Hatter', 'Larkin Poe', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['chills-and-fever-samantha-fish', 'Chills and Fever', 'Samantha Fish', 'E minor', 116, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['kill-or-be-kind-samantha-fish', 'Kill or Be Kind', 'Samantha Fish', 'A minor', 108, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],

  // Math rock and instrumental rock
  ['never-meant-american-football', 'Never Meant', 'American Football', 'G major', 96, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-summer-ends-american-football', 'The Summer Ends', 'American Football', 'D major', 102, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['pachuca-sunrise-minus-the-bear', 'Pachuca Sunrise', 'Minus the Bear', 'E minor', 140, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['knights-minus-the-bear', 'Knights', 'Minus the Bear', 'D major', 152, 4, 'D3', 'REP80', 'STD_MIX', 'D A G'],
  ['patagonian-rats-tera-melos', 'Patagonian Rats', 'Tera Melos', 'A minor', 168, 4, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['westhampton-tera-melos', 'Westhampton', 'Tera Melos', 'E minor', 132, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['glimmer-covet', 'Glimmer', 'Covet', 'D major', 118, 4, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['shitsune-covet', 'Shitsune', 'Covet', 'A major', 126, 4, 'A2', 'REP80', 'STD_MIX', 'A D E'],
  ['camp-adventure-delta-sleep', 'Camp Adventure', 'Delta Sleep', 'G major', 144, 4, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-detail-delta-sleep', 'The Detail', 'Delta Sleep', 'E minor', 136, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['c-toe', 'C', 'toe', 'D major', 128, 4, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['show-your-number-toe', 'Show Your Number', 'toe', 'A major', 120, 4, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['potsu-tricot', 'Potsu', 'tricot', 'C major', 150, 4, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['melon-soda-tricot', 'Melon Soda', 'tricot', 'G major', 158, 4, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['fireflies-and-empty-skies-god-is-an-astronaut', 'Fireflies and Empty Skies', 'God Is an Astronaut', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['forever-lost-god-is-an-astronaut', 'Forever Lost', 'God Is an Astronaut', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['harper-russian-circles', 'Harper', 'Russian Circles', 'D minor', 114, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['memorial-russian-circles', 'Memorial', 'Russian Circles', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['your-hand-in-mine-explosions-in-the-sky', 'Your Hand in Mine', 'Explosions in the Sky', 'G major', 92, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['first-breath-after-coma-explosions-in-the-sky', 'First Breath After Coma', 'Explosions in the Sky', 'D major', 100, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Classic country and outlaw country
  ['big-river-johnny-cash', 'Big River', 'Johnny Cash', 'G major', 148, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sunday-mornin-comin-down-johnny-cash', "Sunday Mornin' Comin' Down", 'Johnny Cash', 'C major', 92, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['good-hearted-woman-waylon-jennings', 'Good Hearted Woman', 'Waylon Jennings', 'D major', 104, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['are-you-sure-hank-done-it-this-way-waylon-jennings', 'Are You Sure Hank Done It This Way', 'Waylon Jennings', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['blue-eyes-crying-in-the-rain-willie-nelson', 'Blue Eyes Crying in the Rain', 'Willie Nelson', 'A major', 82, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E'],
  ['angel-flying-too-close-to-the-ground-willie-nelson', 'Angel Flying Too Close to the Ground', 'Willie Nelson', 'D major', 78, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['mama-tried-merle-haggard', 'Mama Tried', 'Merle Haggard', 'D major', 128, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['okie-from-muskogee-merle-haggard', 'Okie from Muskogee', 'Merle Haggard', 'G major', 124, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['your-cheatin-heart-hank-williams', "Your Cheatin' Heart", 'Hank Williams', 'C major', 84, 1, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['i-saw-the-light-hank-williams', 'I Saw the Light', 'Hank Williams', 'G major', 132, 1, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['jolene-dolly-parton', 'Jolene', 'Dolly Parton', 'A minor', 108, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['9-to-5-dolly-parton', '9 to 5', 'Dolly Parton', 'G major', 120, 2, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['coal-miners-daughter-loretta-lynn', "Coal Miner's Daughter", 'Loretta Lynn', 'D major', 104, 1, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['fist-city-loretta-lynn', 'Fist City', 'Loretta Lynn', 'G major', 128, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['he-stopped-loving-her-today-george-jones', 'He Stopped Loving Her Today', 'George Jones', 'G major', 76, 2, 'G3', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-race-is-on-george-jones', 'The Race Is On', 'George Jones', 'D major', 140, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['help-me-make-it-through-the-night-kris-kristofferson', 'Help Me Make It Through the Night', 'Kris Kristofferson', 'G major', 74, 1, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['for-the-good-times-kris-kristofferson', 'For the Good Times', 'Kris Kristofferson', 'C major', 82, 2, 'C2', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['turtles-all-the-way-down-sturgill-simpson', 'Turtles All the Way Down', 'Sturgill Simpson', 'D major', 96, 2, 'D3', 'REP80', 'STD_MIX', 'D A G'],
  ['life-aint-fair-and-the-world-is-mean-sturgill-simpson', "Life Ain't Fair and the World Is Mean", 'Sturgill Simpson', 'G major', 108, 2, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],

  // Power metal deeper cuts
  ['san-sebastian-sonata-arctica', 'San Sebastian', 'Sonata Arctica', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['tallulah-sonata-arctica', 'Tallulah', 'Sonata Arctica', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['speed-of-light-stratovarius', 'Speed of Light', 'Stratovarius', 'E minor', 184, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['eagleheart-stratovarius', 'Eagleheart', 'Stratovarius', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['emerald-sword-rhapsody', 'Emerald Sword', 'Rhapsody', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dawn-of-victory-rhapsody', 'Dawn of Victory', 'Rhapsody', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hearts-on-fire-hammerfall', 'Hearts on Fire', 'HammerFall', 'E minor', 160, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['glory-to-the-brave-hammerfall', 'Glory to the Brave', 'HammerFall', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['tears-of-a-mandrake-edguy', 'Tears of a Mandrake', 'Edguy', 'E minor', 170, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['king-of-fools-edguy', 'King of Fools', 'Edguy', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-scarecrow-avantasia', 'The Scarecrow', 'Avantasia', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dying-for-an-angel-avantasia', 'Dying for an Angel', 'Avantasia', 'D minor', 134, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['send-me-a-sign-gamma-ray', 'Send Me a Sign', 'Gamma Ray', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['valley-of-the-kings-gamma-ray', 'Valley of the Kings', 'Gamma Ray', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-chance-helloween', 'The Chance', 'Helloween', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['kids-of-the-century-helloween', 'Kids of the Century', 'Helloween', 'D major', 170, 4, 'D3', 'REP88', 'STD_MIX', 'D A G'],
  ['lost-in-the-twilight-hall-blind-guardian', 'Lost in the Twilight Hall', 'Blind Guardian', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['born-in-a-mourning-hall-blind-guardian', 'Born in a Mourning Hall', 'Blind Guardian', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['liar-liar-kamelot', 'Liar Liar', 'Kamelot', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-haunting-kamelot', 'The Haunting', 'Kamelot', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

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

export const EXPANSION45_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION45_PATTERNS[pattern];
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

export const EXPANSION45_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
