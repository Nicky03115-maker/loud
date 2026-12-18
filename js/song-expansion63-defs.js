// Catalog definitions for the 100 songs added in the sixty-third library
// expansion (song batch 61). Spread across five lanes, ten bands and two songs
// each: modern women-fronted rock and pop punk; folk punk and gypsy punk;
// nu-metal era alt metal radio late 90s to 2000s; 70s punk and pub rock; and
// Finnish rock and metal. 22 bands are new to the library and 28 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION62_PATTERNS } from './song-expansion62-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION63_PATTERNS = EXPANSION62_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern women-fronted rock and pop punk
  ['im-not-an-angel-halestorm', "I'm Not an Angel", 'Halestorm', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dear-daughter-halestorm', 'Dear Daughter', 'Halestorm', 'G major', 76, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['blame-me-the-pretty-reckless', 'Blame Me', 'The Pretty Reckless', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['absolution-the-pretty-reckless', 'Absolution', 'The Pretty Reckless', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['black-sheep-dorothy', 'Black Sheep', 'Dorothy', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['down-to-the-bottom-dorothy', 'Down to the Bottom', 'Dorothy', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-fighter-in-this-moment', 'The Fighter', 'In This Moment', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['born-in-flames-in-this-moment', 'Born in Flames', 'In This Moment', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['angel-eyes-new-years-day', 'Angel Eyes', 'New Years Day', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['victim-to-the-night-new-years-day', 'Victim to the Night', 'New Years Day', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['i-smell-a-massacre-butcher-babies', 'I Smell a Massacre', 'Butcher Babies', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['goliath-butcher-babies', 'Goliath', 'Butcher Babies', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dust-to-dust-the-warning', 'Dust to Dust', 'The Warning', 'D minor', 112, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['queen-of-the-murder-scene-the-warning', 'Queen of the Murder Scene', 'The Warning', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hate-plush', 'Hate', 'Plush', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['athena-plush', 'Athena', 'Plush', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['coming-in-hot-diamante', 'Coming in Hot', 'Diamante', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['im-sorry-diamante', "I'm Sorry", 'Diamante', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['anarchy-lilith-czar', 'Anarchy', 'Lilith Czar', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['king-lilith-czar', 'King', 'Lilith Czar', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // Folk punk and gypsy punk
  ['not-a-crime-gogol-bordello', 'Not a Crime', 'Gogol Bordello', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wonderlust-king-gogol-bordello', 'Wonderlust King', 'Gogol Bordello', 'D minor', 152, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['eliza-lee-the-dreadnoughts', 'Eliza Lee', 'The Dreadnoughts', 'G major', 152, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['roll-northumbria-the-dreadnoughts', 'Roll Northumbria', 'The Dreadnoughts', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['clandestino-manu-chao', 'Clandestino', 'Manu Chao', 'A minor', 96, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['me-gustas-tu-manu-chao', 'Me Gustas Tu', 'Manu Chao', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hermetico-balkan-beat-box', 'Hermetico', 'Balkan Beat Box', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['move-it-balkan-beat-box', 'Move It', 'Balkan Beat Box', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['zobi-la-mouche-les-negresses-vertes', 'Zobi la Mouche', 'Les Négresses Vertes', 'A minor', 132, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['voila-lete-les-negresses-vertes', "Voilà l'été", 'Les Négresses Vertes', 'G major', 124, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['mama-meri-kultur-shock', 'Mama Meri', 'Kultur Shock', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['god-is-busy-kultur-shock', 'God Is Busy', 'Kultur Shock', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['energia-russkaja', 'Energia', 'Russkaja', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['traktor-russkaja', 'Traktor', 'Russkaja', 'D minor', 160, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['limonchiki-amsterdam-klezmer-band', 'Limonchiki', 'Amsterdam Klezmer Band', 'A minor', 138, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['kalaschnikow-amsterdam-klezmer-band', 'Kalaschnikow', 'Amsterdam Klezmer Band', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['bourbon-and-shit-firewater', 'Bourbon and Shit', 'Firewater', 'E minor', 126, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-beat-goes-on-firewater', 'The Beat Goes On', 'Firewater', 'D minor', 116, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['roll-me-through-the-gates-of-hell-mischief-brew', 'Roll Me Through the Gates of Hell', 'Mischief Brew', 'G major', 148, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['coffee-god-and-cigarettes-mischief-brew', 'Coffee, God, and Cigarettes', 'Mischief Brew', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Nu-metal era alt metal radio, late 90s to 2000s
  ['give-cold', 'Give', 'Cold', 'D minor', 128, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['end-of-the-world-cold', 'End of the World', 'Cold', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['unstable-adema', 'Unstable', 'Adema', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['planet-earth-adema', 'Planet Earth', 'Adema', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['only-the-strong-flaw', 'Only the Strong', 'Flaw', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wait-for-me-flaw', 'Wait for Me', 'Flaw', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['seen-it-all-mushroomhead', 'Seen It All', 'Mushroomhead', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['qwerty-mushroomhead', 'Qwerty', 'Mushroomhead', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['stronger-trust-company', 'Stronger', 'Trust Company', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['running-from-me-trust-company', 'Running from Me', 'Trust Company', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['crash-12-stones', 'Crash', '12 Stones', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['anthem-for-the-underdog-12-stones', 'Anthem for the Underdog', '12 Stones', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['broken-promises-element-eighty', 'Broken Promises', 'Element Eighty', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['bloodshot-element-eighty', 'Bloodshot', 'Element Eighty', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['do-you-call-my-name-ra', 'Do You Call My Name', 'Ra', 'D minor', 144, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['rectifier-ra', 'Rectifier', 'Ra', 'E minor', 152, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['unreal-soil', 'Unreal', 'Soil', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['redefine-soil', 'Redefine', 'Soil', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['nowhere-kids-smile-empty-soul', 'Nowhere Kids', 'Smile Empty Soul', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['this-is-war-smile-empty-soul', 'This Is War', 'Smile Empty Soul', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // 70s punk and pub rock
  ['my-perfect-cousin-the-undertones', 'My Perfect Cousin', 'The Undertones', 'D major', 164, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['jimmy-jimmy-the-undertones', 'Jimmy Jimmy', 'The Undertones', 'E major', 168, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['gotta-gettaway-stiff-little-fingers', 'Gotta Gettaway', 'Stiff Little Fingers', 'E minor', 164, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['at-the-edge-stiff-little-fingers', 'At the Edge', 'Stiff Little Fingers', 'D minor', 156, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['borstal-breakout-sham-69', 'Borstal Breakout', 'Sham 69', 'E major', 172, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['angels-with-dirty-faces-sham-69', 'Angels with Dirty Faces', 'Sham 69', 'D major', 164, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['take-em-all-cock-sparrer', "Take 'Em All", 'Cock Sparrer', 'E major', 168, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['riot-squad-cock-sparrer', 'Riot Squad', 'Cock Sparrer', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['roxette-dr-feelgood', 'Roxette', 'Dr. Feelgood', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['she-does-it-right-dr-feelgood', 'She Does It Right', 'Dr. Feelgood', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['do-anything-you-wanna-do-eddie-and-the-hot-rods', 'Do Anything You Wanna Do', 'Eddie and the Hot Rods', 'G major', 156, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['teenage-depression-eddie-and-the-hot-rods', 'Teenage Depression', 'Eddie and the Hot Rods', 'E major', 164, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['cruel-to-be-kind-nick-lowe', 'Cruel to Be Kind', 'Nick Lowe', 'G major', 128, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['so-it-goes-nick-lowe', 'So It Goes', 'Nick Lowe', 'D major', 124, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['i-hear-you-knocking-dave-edmunds', 'I Hear You Knocking', 'Dave Edmunds', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['girls-talk-dave-edmunds', 'Girls Talk', 'Dave Edmunds', 'G major', 136, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sex-and-drugs-and-rock-and-roll-ian-dury-and-the-blockheads', 'Sex & Drugs & Rock & Roll', 'Ian Dury and the Blockheads', 'D major', 124, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['reasons-to-be-cheerful-part-3-ian-dury-and-the-blockheads', 'Reasons to Be Cheerful, Part 3', 'Ian Dury and the Blockheads', 'E major', 106, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['oh-bondage-up-yours-x-ray-spex', 'Oh Bondage Up Yours!', 'X-Ray Spex', 'E major', 172, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['germ-free-adolescents-x-ray-spex', 'Germ Free Adolescents', 'X-Ray Spex', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Finnish rock and metal
  ['sixpounder-children-of-bodom', 'Sixpounder', 'Children of Bodom', 'D minor', 196, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['angels-dont-kill-children-of-bodom', "Angels Don't Kill", 'Children of Bodom', 'E minor', 160, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-funeral-of-hearts-him', 'The Funeral of Hearts', 'HIM', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['killing-loneliness-him', 'Killing Loneliness', 'HIM', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bye-bye-beautiful-nightwish', 'Bye Bye Beautiful', 'Nightwish', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-islander-nightwish', 'The Islander', 'Nightwish', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['dont-say-a-word-sonata-arctica', "Don't Say a Word", 'Sonata Arctica', 'E minor', 168, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['victorias-secret-sonata-arctica', "Victoria's Secret", 'Sonata Arctica', 'D minor', 144, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['father-time-stratovarius', 'Father Time', 'Stratovarius', 'E minor', 148, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['will-the-sun-rise-stratovarius', 'Will the Sun Rise?', 'Stratovarius', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['i-dont-care-apocalyptica', "I Don't Care", 'Apocalyptica', 'D minor', 116, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['life-burns-apocalyptica', 'Life Burns!', 'Apocalyptica', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dance-damour-the-69-eyes', "Dance d'Amour", 'The 69 Eyes', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['perfect-skin-the-69-eyes', 'Perfect Skin', 'The 69 Eyes', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['blood-red-sandman-lordi', 'Blood Red Sandman', 'Lordi', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['devil-is-a-loser-lordi', 'Devil Is a Loser', 'Lordi', 'E minor', 156, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dreaming-wide-awake-poets-of-the-fall', 'Dreaming Wide Awake', 'Poets of the Fall', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['daze-poets-of-the-fall', 'Daze', 'Poets of the Fall', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['i-dont-dance-sunrise-avenue', "I Don't Dance", 'Sunrise Avenue', 'G major', 132, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['choose-for-me-sunrise-avenue', 'Choose for Me', 'Sunrise Avenue', 'D major', 120, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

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

export const EXPANSION63_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION63_PATTERNS[pattern];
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

export const EXPANSION63_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
