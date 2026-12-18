// Catalog definitions for the 100 songs added in the fiftieth library
// expansion (song batch 48). Spread across five lanes, ten bands and two songs
// each: indie rock women and Canadian indie; new wave and synth-pop; metalcore
// 2005-2010; nu metal deeper cuts and B-sides; and French rock. 31 bands are new
// to the library and 19 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION49_PATTERNS } from './song-expansion49-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION50_PATTERNS = EXPANSION49_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Indie rock women and Canadian indie
  ['the-wire-haim', 'The Wire', 'Haim', 'A major', 116, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['want-you-back-haim', 'Want You Back', 'Haim', 'C major', 112, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['not-strong-enough-boygenius', 'Not Strong Enough', 'boygenius', 'D major', 124, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['true-blue-boygenius', 'True Blue', 'boygenius', 'A major', 112, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['motion-sickness-phoebe-bridgers', 'Motion Sickness', 'Phoebe Bridgers', 'D major', 110, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['kyoto-phoebe-bridgers', 'Kyoto', 'Phoebe Bridgers', 'D major', 144, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['nobody-mitski', 'Nobody', 'Mitski', 'E minor', 126, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['washing-machine-heart-mitski', 'Washing Machine Heart', 'Mitski', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['archie-marry-me-alvvays', 'Archie, Marry Me', 'Alvvays', 'E major', 130, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['dreams-tonite-alvvays', 'Dreams Tonite', 'Alvvays', 'C major', 106, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['help-im-alive-metric', "Help I'm Alive", 'Metric', 'E minor', 112, 3, 'Em3', 'REP80', 'STD_MIX', 'Em C G D'],
  ['synthetica-metric', 'Synthetica', 'Metric', 'A minor', 124, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['rose-colored-boy-paramore', 'Rose-Colored Boy', 'Paramore', 'E major', 120, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['told-you-so-paramore', 'Told You So', 'Paramore', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['when-youre-gone-the-cranberries', "When You're Gone", 'The Cranberries', 'D major', 128, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['ridiculous-thoughts-the-cranberries', 'Ridiculous Thoughts', 'The Cranberries', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['queer-garbage', 'Queer', 'Garbage', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['you-look-so-fine-garbage', 'You Look So Fine', 'Garbage', 'E minor', 104, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['awful-hole', 'Awful', 'Hole', 'C major', 140, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['northern-star-hole', 'Northern Star', 'Hole', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // New wave and synth-pop
  ['brass-in-pocket-the-pretenders', 'Brass in Pocket', 'The Pretenders', 'A major', 92, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['back-on-the-chain-gang-the-pretenders', 'Back on the Chain Gang', 'The Pretenders', 'D major', 114, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['whip-it-devo', 'Whip It', 'Devo', 'E minor', 140, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['girl-u-want-devo', 'Girl U Want', 'Devo', 'A minor', 146, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['road-to-nowhere-talking-heads', 'Road to Nowhere', 'Talking Heads', 'G major', 108, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['and-she-was-talking-heads', 'And She Was', 'Talking Heads', 'E major', 122, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['love-shack-the-b-52s', 'Love Shack', "The B-52's", 'C major', 134, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['rock-lobster-the-b-52s', 'Rock Lobster', "The B-52's", 'D major', 158, 2, 'D2', 'REP80', 'STD_MIX', 'D A G D'],
  ['cars-gary-numan', 'Cars', 'Gary Numan', 'E minor', 128, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['we-are-glass-gary-numan', 'We Are Glass', 'Gary Numan', 'E minor', 120, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['enola-gay-orchestral-manoeuvres-in-the-dark', 'Enola Gay', 'Orchestral Manoeuvres in the Dark', 'E minor', 132, 2, 'Em3', 'REP80', 'STD_MIX', 'Em C G D'],
  ['if-you-leave-orchestral-manoeuvres-in-the-dark', 'If You Leave', 'Orchestral Manoeuvres in the Dark', 'C major', 96, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['dont-you-want-me-the-human-league', "Don't You Want Me", 'The Human League', 'A minor', 118, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['love-action-i-believe-in-love-the-human-league', 'Love Action (I Believe in Love)', 'The Human League', 'G major', 132, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['rapture-blondie', 'Rapture', 'Blondie', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-tide-is-high-blondie', 'The Tide Is High', 'Blondie', 'A major', 112, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['good-times-roll-the-cars', 'Good Times Roll', 'The Cars', 'E major', 118, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['my-best-friends-girl-the-cars', "My Best Friend's Girl", 'The Cars', 'A major', 124, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['more-than-this-roxy-music', 'More Than This', 'Roxy Music', 'E major', 102, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['avalon-roxy-music', 'Avalon', 'Roxy Music', 'A major', 112, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],

  // Metalcore 2005-2010
  ['when-darkness-falls-killswitch-engage', 'When Darkness Falls', 'Killswitch Engage', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-element-of-one-killswitch-engage', 'The Element of One', 'Killswitch Engage', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['forsaken-as-i-lay-dying', 'Forsaken', 'As I Lay Dying', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['meaning-in-tragedy-as-i-lay-dying', 'Meaning in Tragedy', 'As I Lay Dying', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['this-calling-all-that-remains', 'This Calling', 'All That Remains', 'D minor', 172, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-air-that-i-breathe-all-that-remains', 'The Air That I Breathe', 'All That Remains', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-great-dividers-unearth', 'The Great Dividers', 'Unearth', 'E minor', 166, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['grave-of-opportunity-unearth', 'Grave of Opportunity', 'Unearth', 'D minor', 170, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['meddler-august-burns-red', 'Meddler', 'August Burns Red', 'D minor', 176, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['marianas-trench-august-burns-red', 'Marianas Trench', 'August Burns Red', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['danger-wildman-the-devil-wears-prada', 'Danger: Wildman', 'The Devil Wears Prada', 'E minor', 160, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['assistant-to-the-regional-manager-the-devil-wears-prada', 'Assistant to the Regional Manager', 'The Devil Wears Prada', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['devastator-for-today', 'Devastator', 'For Today', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['flesh-and-blood-for-today', 'Flesh and Blood', 'For Today', 'D minor', 164, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['teach-the-chariot', 'Teach', 'The Chariot', 'E minor', 156, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['david-de-la-hoz-the-chariot', 'David De La Hoz', 'The Chariot', 'D minor', 164, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['son-of-the-morning-oh-sleeper', 'Son of the Morning', 'Oh, Sleeper', 'D minor', 170, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-finisher-oh-sleeper', 'The Finisher', 'Oh, Sleeper', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['tear-down-the-walls-war-of-ages', 'Tear Down the Walls', 'War of Ages', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['all-consuming-fire-war-of-ages', 'All Consuming Fire', 'War of Ages', 'D minor', 156, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Nu metal deeper cuts and B-sides
  ['dirthouse-static-x', 'Dirthouse', 'Static-X', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['destroyer-static-x', 'Destroyer', 'Static-X', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['smothered-spineshank', 'Smothered', 'Spineshank', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-height-of-callousness-spineshank', 'The Height of Callousness', 'Spineshank', 'E minor', 148, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['ether-nothingface', 'Ether', 'Nothingface', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['beneath-nothingface', 'Beneath', 'Nothingface', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bwomp-mushroomhead', 'Bwomp', 'Mushroomhead', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['kill-tomorrow-mushroomhead', 'Kill Tomorrow', 'Mushroomhead', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dorothy-motograter', 'Dorothy', 'Motograter', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['image-motograter', 'Image', 'Motograter', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['insane-cold', 'Insane', 'Cold', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['black-sunday-cold', 'Black Sunday', 'Cold', 'D minor', 126, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['just-so-you-know-american-head-charge', 'Just So You Know', 'American Head Charge', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['a-violent-reaction-american-head-charge', 'A Violent Reaction', 'American Head Charge', 'E minor', 150, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['mannequin-twisted-method', 'Mannequin', 'Twisted Method', 'E minor', 142, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-inside-twisted-method', 'The Inside', 'Twisted Method', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['peace-officer-factory-81', 'Peace Officer', 'Factory 81', 'D minor', 144, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['belligerent-factory-81', 'Belligerent', 'Factory 81', 'E minor', 152, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['feed-ultraspank', 'Feed', 'Ultraspank', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['crust-ultraspank', 'Crust', 'Ultraspank', 'E minor', 146, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // French rock
  ['le-vent-nous-portera-noir-desir', 'Le vent nous portera', 'Noir Désir', 'E minor', 118, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lhomme-presse-noir-desir', "L'Homme pressé", 'Noir Désir', 'A minor', 132, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['jtemmene-au-vent-louise-attaque', "J't'emmène au vent", 'Louise Attaque', 'G major', 154, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['la-brise-louise-attaque', 'La Brise', 'Louise Attaque', 'C major', 140, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['lambe-an-dro-matmatah', 'Lambé An Dro', 'Matmatah', 'E minor', 150, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['la-fille-du-chat-noir-matmatah', 'La Fille du chat noir', 'Matmatah', 'D minor', 138, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['un-autre-monde-telephone', 'Un autre monde', 'Téléphone', 'D major', 130, 2, 'D1', 'REP80', 'STD_MIX', 'D A G D'],
  ['new-york-avec-toi-telephone', 'New York avec toi', 'Téléphone', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fatalite-trust', 'Fatalité', 'Trust', 'E minor', 138, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['le-mitard-trust', 'Le mitard', 'Trust', 'D minor', 132, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['laventurier-indochine', "L'Aventurier", 'Indochine', 'E minor', 150, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['trois-nuits-par-semaine-indochine', 'Trois nuits par semaine', 'Indochine', 'D minor', 128, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['les-iles-au-tresor-les-wampas', 'Les Îles au trésor', 'Les Wampas', 'G major', 156, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['rimini-les-wampas', 'Rimini', 'Les Wampas', 'E minor', 148, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['porcherie-berurier-noir', 'Porcherie', 'Bérurier Noir', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['salut-a-toi-berurier-noir', 'Salut à toi', 'Bérurier Noir', 'D minor', 172, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['mala-vida-mano-negra', 'Mala vida', 'Mano Negra', 'E minor', 148, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['king-kong-five-mano-negra', 'King Kong Five', 'Mano Negra', 'A minor', 140, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['furia-mass-hysteria', 'Furia', 'Mass Hysteria', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['zone-rouge-mass-hysteria', 'Zone rouge', 'Mass Hysteria', 'D minor', 156, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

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

export const EXPANSION50_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION50_PATTERNS[pattern];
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

export const EXPANSION50_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
