// Catalog definitions for the 100 songs added in the fifty-second library
// expansion (song batch 50). Spread across five lanes, ten bands and two songs
// each: 2000s thrash revival; Finnish and Scandinavian melodic and gothic
// metal; 70s hard rock and boogie; guitar shred and instrumental deeper cuts;
// and death metal and deathcore deeper cuts. 20 bands are new to the library and 30 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION51_PATTERNS } from './song-expansion51-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION52_PATTERNS = EXPANSION51_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // 2000s thrash revival
  ['sadistic-magician-municipal-waste', 'Sadistic Magician', 'Municipal Waste', 'D minor', 196, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['masked-by-delirium-municipal-waste', 'Masked by Delirium', 'Municipal Waste', 'E minor', 204, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['an-overdose-of-death-toxic-holocaust', 'An Overdose of Death', 'Toxic Holocaust', 'E minor', 186, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['nuke-the-cross-toxic-holocaust', 'Nuke the Cross', 'Toxic Holocaust', 'D minor', 194, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['combat-shock-warbringer', 'Combat Shock', 'Warbringer', 'D minor', 192, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['hunter-seeker-warbringer', 'Hunter-Seeker', 'Warbringer', 'E minor', 200, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['zombi-brew-gama-bomb', 'Zombi Brew', 'Gama Bomb', 'E minor', 210, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['terrorscope-gama-bomb', 'Terrorscope', 'Gama Bomb', 'D minor', 204, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['enter-the-grave-evile', 'Enter the Grave', 'Evile', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['infected-nation-evile', 'Infected Nation', 'Evile', 'E minor', 188, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['unnatural-selection-havok', 'Unnatural Selection', 'Havok', 'E minor', 190, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['prepare-for-attack-havok', 'Prepare for Attack', 'Havok', 'D minor', 196, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['miserable-failure-iron-reagan', 'Miserable Failure', 'Iron Reagan', 'D minor', 208, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['toxic-shock-iron-reagan', 'Toxic Shock', 'Iron Reagan', 'E minor', 210, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['eerie-inhabitants-testament', 'Eerie Inhabitants', 'Testament', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['burnt-offerings-testament', 'Burnt Offerings', 'Testament', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fabulous-disaster-exodus', 'Fabulous Disaster', 'Exodus', 'E minor', 190, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['deliver-us-to-evil-exodus', 'Deliver Us to Evil', 'Exodus', 'D minor', 184, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['ironbound-overkill', 'Ironbound', 'Overkill', 'E minor', 180, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['wrecking-crew-overkill', 'Wrecking Crew', 'Overkill', 'D minor', 174, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Finnish and Scandinavian melodic and gothic metal
  ['heart-like-a-grave-insomnium', 'Heart Like a Grave', 'Insomnium', 'D minor', 142, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['weather-the-storm-insomnium', 'Weather the Storm', 'Insomnium', 'E minor', 138, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['new-dynamic-omnium-gatherum', 'New Dynamic', 'Omnium Gatherum', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['blade-reflections-omnium-gatherum', 'Blade Reflections', 'Omnium Gatherum', 'D minor', 158, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['ghosts-of-karelia-wolfheart', 'Ghosts of Karelia', 'Wolfheart', 'D minor', 160, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['boneyard-wolfheart', 'Boneyard', 'Wolfheart', 'E minor', 150, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-groan-of-wind-kalmah', 'The Groan of Wind', 'Kalmah', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['swamphell-kalmah', 'Swamphell', 'Kalmah', 'D minor', 172, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['my-kantele-amorphis', 'My Kantele', 'Amorphis', 'D minor', 126, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['death-of-a-king-amorphis', 'Death of a King', 'Amorphis', 'E minor', 134, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cathedral-walls-swallow-the-sun', 'Cathedral Walls', 'Swallow the Sun', 'D minor', 96, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['falling-world-swallow-the-sun', 'Falling World', 'Swallow the Sun', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['love-infernal-poisonblack', 'Love Infernal', 'Poisonblack', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mercury-falling-poisonblack', 'Mercury Falling', 'Poisonblack', 'D minor', 124, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['killing-me-killing-you-sentenced', 'Killing Me Killing You', 'Sentenced', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['noose-sentenced', 'Noose', 'Sentenced', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['right-here-in-my-arms-him', 'Right Here in My Arms', 'HIM', 'D minor', 112, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['wings-of-a-butterfly-him', 'Wings of a Butterfly', 'HIM', 'E minor', 120, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['the-pharaoh-sails-to-orion-nightwish', 'The Pharaoh Sails to Orion', 'Nightwish', 'E minor', 148, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-poet-and-the-pendulum-nightwish', 'The Poet and the Pendulum', 'Nightwish', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // 70s hard rock and boogie
  ['parchman-farm-cactus', 'Parchman Farm', 'Cactus', 'E major', 132, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['let-me-swim-cactus', 'Let Me Swim', 'Cactus', 'G major', 112, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dont-ever-say-goodbye-rick-derringer', "Don't Ever Say Goodbye", 'Rick Derringer', 'A major', 124, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['teenage-love-affair-rick-derringer', 'Teenage Love Affair', 'Rick Derringer', 'D major', 118, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['smokin-in-the-boys-room-brownsville-station', "Smokin' in the Boys Room", 'Brownsville Station', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['kings-of-the-party-brownsville-station', 'Kings of the Party', 'Brownsville Station', 'A major', 138, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['rosalie-thin-lizzy', 'Rosalie', 'Thin Lizzy', 'A major', 132, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['cold-sweat-thin-lizzy', 'Cold Sweat', 'Thin Lizzy', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['gates-of-babylon-rainbow', 'Gates of Babylon', 'Rainbow', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['temple-of-the-king-rainbow', 'Temple of the King', 'Rainbow', 'E minor', 104, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['good-lovin-gone-bad-bad-company', "Good Lovin' Gone Bad", 'Bad Company', 'A major', 132, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['silver-blue-and-gold-bad-company', 'Silver, Blue & Gold', 'Bad Company', 'G major', 92, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-hunter-free', 'The Hunter', 'Free', 'E minor', 84, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['little-bit-of-love-free', 'Little Bit of Love', 'Free', 'G major', 112, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['black-coffee-humble-pie', 'Black Coffee', 'Humble Pie', 'G major', 100, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['stone-cold-fever-humble-pie', 'Stone Cold Fever', 'Humble Pie', 'A major', 128, 2, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['for-yasgurs-farm-mountain', "For Yasgur's Farm", 'Mountain', 'A major', 96, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E A'],
  ['never-in-my-life-mountain', 'Never in My Life', 'Mountain', 'E minor', 136, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['closer-to-home-grand-funk-railroad', 'Closer to Home', 'Grand Funk Railroad', 'D major', 92, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['mean-mistreater-grand-funk-railroad', 'Mean Mistreater', 'Grand Funk Railroad', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // Guitar shred and instrumental deeper cuts
  ['building-the-church-steve-vai', 'Building the Church', 'Steve Vai', 'E minor', 132, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['erotic-nightmares-steve-vai', 'Erotic Nightmares', 'Steve Vai', 'D minor', 140, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['crushing-day-joe-satriani', 'Crushing Day', 'Joe Satriani', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['summer-song-joe-satriani', 'Summer Song', 'Joe Satriani', 'G major', 136, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['east-wes-eric-johnson', 'East Wes', 'Eric Johnson', 'A major', 120, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['bristol-shore-eric-johnson', 'Bristol Shore', 'Eric Johnson', 'D major', 116, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['get-out-of-my-yard-paul-gilbert', 'Get Out of My Yard', 'Paul Gilbert', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['fuzz-universe-paul-gilbert', 'Fuzz Universe', 'Paul Gilbert', 'D minor', 154, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['street-lethal-racer-x', 'Street Lethal', 'Racer X', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hammer-away-racer-x', 'Hammer Away', 'Racer X', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['daddy-brother-lover-little-boy-mr-big', 'Daddy, Brother, Lover, Little Boy', 'Mr. Big', 'A major', 152, 4, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['colorado-bulldog-mr-big', 'Colorado Bulldog', 'Mr. Big', 'E major', 144, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['tears-of-sahara-tony-macalpine', 'Tears of Sahara', 'Tony MacAlpine', 'E minor', 140, 4, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['edge-of-insanity-tony-macalpine', 'Edge of Insanity', 'Tony MacAlpine', 'D minor', 156, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['speed-metal-symphony-cacophony', 'Speed Metal Symphony', 'Cacophony', 'E minor', 180, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['concerto-cacophony', 'Concerto', 'Cacophony', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dragon-mistress-marty-friedman', 'Dragon Mistress', 'Marty Friedman', 'D minor', 152, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['elixir-marty-friedman', 'Elixir', 'Marty Friedman', 'E minor', 144, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['temple-of-the-absurd-jason-becker', 'Temple of the Absurd', 'Jason Becker', 'E minor', 164, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['river-of-longing-jason-becker', 'River of Longing', 'Jason Becker', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Death metal and deathcore deeper cuts
  ['intensified-genocide-shadow-of-intent', 'Intensified Genocide', 'Shadow of Intent', 'D minor', 196, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['blood-in-the-sands-of-time-shadow-of-intent', 'Blood in the Sands of Time', 'Shadow of Intent', 'E minor', 188, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['i-dementia-whitechapel', 'I, Dementia', 'Whitechapel', 'D minor', 148, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['when-a-demon-defiles-a-witch-whitechapel', 'When a Demon Defiles a Witch', 'Whitechapel', 'E minor', 132, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['coffin-dragger-thy-art-is-murder', 'Coffin Dragger', 'Thy Art Is Murder', 'E minor', 200, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['slaves-beyond-death-thy-art-is-murder', 'Slaves Beyond Death', 'Thy Art Is Murder', 'D minor', 190, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['black-mammoth-fit-for-an-autopsy', 'Black Mammoth', 'Fit For An Autopsy', 'D minor', 150, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['far-from-heaven-fit-for-an-autopsy', 'Far from Heaven', 'Fit For An Autopsy', 'E minor', 140, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['unanswered-suicide-silence', 'Unanswered', 'Suicide Silence', 'D minor', 176, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['disengage-suicide-silence', 'Disengage', 'Suicide Silence', 'E minor', 184, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hell-chose-me-carnifex', 'Hell Chose Me', 'Carnifex', 'E minor', 198, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['slow-death-carnifex', 'Slow Death', 'Carnifex', 'D minor', 190, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['praise-the-lord-opium-of-the-masses-dying-fetus', 'Praise the Lord (Opium of the Masses)', 'Dying Fetus', 'D minor', 180, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['compulsion-for-cruelty-dying-fetus', 'Compulsion for Cruelty', 'Dying Fetus', 'E minor', 174, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['psalm-of-agony-enterprise-earth', 'Psalm of Agony', 'Enterprise Earth', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['death-magick-enterprise-earth', 'Death Magick', 'Enterprise Earth', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dismantle-the-dictator-revocation', 'Dismantle the Dictator', 'Revocation', 'D minor', 186, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['teratogenesis-revocation', 'Teratogenesis', 'Revocation', 'E minor', 192, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['funeral-thirst-the-black-dahlia-murder', 'Funeral Thirst', 'The Black Dahlia Murder', 'D minor', 200, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['what-a-horrible-night-to-have-a-curse-the-black-dahlia-murder', 'What a Horrible Night to Have a Curse', 'The Black Dahlia Murder', 'E minor', 208, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION52_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION52_PATTERNS[pattern];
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

export const EXPANSION52_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
