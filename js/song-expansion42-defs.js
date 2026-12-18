// Catalog definitions for the 100 songs added in the forty-second library
// expansion (song batch 40). Spread across five lanes, ten bands and two songs
// each: death metal; 2020s hardcore new wave; Nordic rock and metal; goth rock
// and darkwave; and blues rock, classic and modern. All 50 bands are new to the
// library.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION41_PATTERNS } from './song-expansion41-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION42_PATTERNS = EXPANSION41_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Death metal
  ['chapel-of-ghouls-morbid-angel', 'Chapel of Ghouls', 'Morbid Angel', 'E minor', 186, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['immortal-rites-morbid-angel', 'Immortal Rites', 'Morbid Angel', 'E minor', 192, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['hammer-smashed-face-cannibal-corpse', 'Hammer Smashed Face', 'Cannibal Corpse', 'D minor', 174, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['devoured-by-vermin-cannibal-corpse', 'Devoured by Vermin', 'Cannibal Corpse', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['slowly-we-rot-obituary', 'Slowly We Rot', 'Obituary', 'D minor', 104, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['chopped-in-half-obituary', 'Chopped in Half', 'Obituary', 'E minor', 132, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dead-by-dawn-deicide', 'Dead by Dawn', 'Deicide', 'E minor', 152, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['once-upon-the-cross-deicide', 'Once Upon the Cross', 'Deicide', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['pierced-from-within-suffocation', 'Pierced from Within', 'Suffocation', 'D minor', 136, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['infecting-the-crypts-suffocation', 'Infecting the Crypts', 'Suffocation', 'E minor', 158, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['into-everlasting-fire-immolation', 'Into Everlasting Fire', 'Immolation', 'D minor', 132, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['here-in-after-immolation', 'Here in After', 'Immolation', 'E minor', 124, 4, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['left-hand-path-entombed', 'Left Hand Path', 'Entombed', 'E minor', 146, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wolverine-blues-entombed', 'Wolverine Blues', 'Entombed', 'A minor', 144, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['override-of-the-overture-dismember', 'Override of the Overture', 'Dismember', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['skin-her-alive-dismember', 'Skin Her Alive', 'Dismember', 'D minor', 162, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-killchain-bolt-thrower', 'The Killchain', 'Bolt Thrower', 'E minor', 148, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['war-master-bolt-thrower', 'War Master', 'Bolt Thrower', 'D minor', 138, 4, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['scum-napalm-death', 'Scum', 'Napalm Death', 'E minor', 204, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['suffer-the-children-napalm-death', 'Suffer the Children', 'Napalm Death', 'D minor', 120, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

  // 2020s hardcore new wave
  ['doomtech-vein-fm', 'Doomtech', 'Vein.fm', 'D minor', 140, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['rebirth-protocol-vein-fm', 'Rebirth Protocol', 'Vein.fm', 'E minor', 150, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['self-inflicted-gulch', 'Self-Inflicted', 'Gulch', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['flesh-pursuit-gulch', 'Flesh Pursuit', 'Gulch', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['trading-my-life-sunami', 'Trading My Life', 'Sunami', 'D minor', 152, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['stay-damned-sunami', 'Stay Damned', 'Sunami', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['army-of-one-drain', 'Army of One', 'Drain', 'E minor', 164, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['california-cursed-drain', 'California Cursed', 'Drain', 'D minor', 172, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['not-that-nice-speed', 'Not That Nice', 'Speed', 'E minor', 176, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['one-blood-speed', 'One Blood', 'Speed', 'A minor', 168, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['leap-years-one-step-closer', 'Leap Years', 'One Step Closer', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['i-wanna-know-one-step-closer', 'I Wanna Know', 'One Step Closer', 'G major', 144, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['heart-to-heart-fiddlehead', 'Heart to Heart', 'Fiddlehead', 'E minor', 138, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lay-low-fiddlehead', 'Lay Low', 'Fiddlehead', 'D major', 142, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['camp-orchestra-show-me-the-body', 'Camp Orchestra', 'Show Me the Body', 'D minor', 126, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['arson-show-me-the-body', 'Arson', 'Show Me the Body', 'E minor', 134, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['enemies-in-red-dying-wish', 'Enemies in Red', 'Dying Wish', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['cowards-feed-cowards-bleed-dying-wish', 'Cowards Feed, Cowards Bleed', 'Dying Wish', 'E minor', 174, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['self-destruct-kublai-khan-tx', 'Self-Destruct', 'Kublai Khan TX', 'D minor', 160, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-hammer-kublai-khan-tx', 'The Hammer', 'Kublai Khan TX', 'E minor', 150, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Nordic rock and metal
  ['the-zookeepers-boy-mew', "The Zookeeper's Boy", 'Mew', 'A major', 148, 3, 'A1', 'REP80', 'STD_MIX', 'A E D'],
  ['comforting-sounds-mew', 'Comforting Sounds', 'Mew', 'D major', 92, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['sverige-kent', 'Sverige', 'Kent', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['utan-dina-andetag-kent', 'Utan dina andetag', 'Kent', 'D major', 108, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['hollywood-hills-sunrise-avenue', 'Hollywood Hills', 'Sunrise Avenue', 'C major', 128, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['fairytale-gone-bad-sunrise-avenue', 'Fairytale Gone Bad', 'Sunrise Avenue', 'D major', 136, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['carnival-of-rust-poets-of-the-fall', 'Carnival of Rust', 'Poets of the Fall', 'A minor', 124, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['late-goodbye-poets-of-the-fall', 'Late Goodbye', 'Poets of the Fall', 'E minor', 116, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['lost-boys-the-69-eyes', 'Lost Boys', 'The 69 Eyes', 'E minor', 128, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['brandon-lee-the-69-eyes', 'Brandon Lee', 'The 69 Eyes', 'D minor', 124, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['no-one-there-sentenced', 'No One There', 'Sentenced', 'A minor', 116, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ever-frost-sentenced', 'Ever-Frost', 'Sentenced', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['black-winter-day-amorphis', 'Black Winter Day', 'Amorphis', 'D minor', 144, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['silver-bride-amorphis', 'Silver Bride', 'Amorphis', 'E minor', 104, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['path-apocalyptica', 'Path', 'Apocalyptica', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bittersweet-apocalyptica', 'Bittersweet', 'Apocalyptica', 'D minor', 120, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['in-the-shadows-the-rasmus', 'In the Shadows', 'The Rasmus', 'D minor', 122, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['liquid-the-rasmus', 'Liquid', 'The Rasmus', 'E minor', 138, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hard-rock-hallelujah-lordi', 'Hard Rock Hallelujah', 'Lordi', 'E major', 136, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7'],
  ['would-you-love-a-monsterman-lordi', 'Would You Love a Monsterman?', 'Lordi', 'D minor', 146, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Goth rock and darkwave
  ['moonchild-fields-of-the-nephilim', 'Moonchild', 'Fields of the Nephilim', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-watchman-fields-of-the-nephilim', 'The Watchman', 'Fields of the Nephilim', 'D minor', 130, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['severina-the-mission', 'Severina', 'The Mission', 'E minor', 132, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['butterfly-on-a-wheel-the-mission', 'Butterfly on a Wheel', 'The Mission', 'D major', 128, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['a-day-clan-of-xymox', 'A Day', 'Clan of Xymox', 'D minor', 128, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['medusa-clan-of-xymox', 'Medusa', 'Clan of Xymox', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['now-im-feeling-zombified-alien-sex-fiend', "Now I'm Feeling Zombified", 'Alien Sex Fiend', 'E minor', 142, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dead-and-buried-alien-sex-fiend', 'Dead and Buried', 'Alien Sex Fiend', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['romeos-distress-christian-death', "Romeo's Distress", 'Christian Death', 'A minor', 148, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['deathwish-christian-death', 'Deathwish', 'Christian Death', 'D minor', 140, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['your-best-nightmare-london-after-midnight', 'Your Best Nightmare', 'London After Midnight', 'D minor', 132, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sacrifice-london-after-midnight', 'Sacrifice', 'London After Midnight', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['tear-you-apart-she-wants-revenge', 'Tear You Apart', 'She Wants Revenge', 'D minor', 122, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['these-things-she-wants-revenge', 'These Things', 'She Wants Revenge', 'E minor', 128, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['obstacle-1-interpol', 'Obstacle 1', 'Interpol', 'E minor', 134, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['slow-hands-interpol', 'Slow Hands', 'Interpol', 'D minor', 128, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['munich-editors', 'Munich', 'Editors', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['papillon-editors', 'Papillon', 'Editors', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['sudno-molchat-doma', 'Sudno', 'Molchat Doma', 'D minor', 130, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['kletka-molchat-doma', 'Kletka', 'Molchat Doma', 'E minor', 124, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Blues rock, classic and modern
  ['rock-and-roll-hoochie-koo-johnny-winter', 'Rock and Roll, Hoochie Koo', 'Johnny Winter', 'A major', 132, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['still-alive-and-well-johnny-winter', 'Still Alive and Well', 'Johnny Winter', 'E major', 128, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7'],
  ['tuff-enuff-the-fabulous-thunderbirds', 'Tuff Enuff', 'The Fabulous Thunderbirds', 'E major', 136, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7'],
  ['wrap-it-up-the-fabulous-thunderbirds', 'Wrap It Up', 'The Fabulous Thunderbirds', 'G major', 124, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D'],
  ['boom-bapa-boom-jimmie-vaughan', 'Boom Bapa Boom', 'Jimmie Vaughan', 'E major', 126, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7'],
  ['six-strings-down-jimmie-vaughan', 'Six Strings Down', 'Jimmie Vaughan', 'A minor', 84, 1, 'BluesAm', 'REP80', 'STD_OPEN', 'Am Dm E'],
  ['lie-to-me-jonny-lang', 'Lie to Me', 'Jonny Lang', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wander-this-world-jonny-lang', 'Wander This World', 'Jonny Lang', 'D major', 98, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['a-quitter-never-wins-tinsley-ellis', 'A Quitter Never Wins', 'Tinsley Ellis', 'A minor', 100, 2, 'BluesAm', 'REP80', 'STD_OPEN', 'Am Dm E'],
  ['hell-or-high-water-tinsley-ellis', 'Hell or High Water', 'Tinsley Ellis', 'E major', 124, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7'],
  ['the-reason-im-gone-walter-trout', "The Reason I'm Gone", 'Walter Trout', 'D minor', 104, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['were-all-in-this-together-walter-trout', "We're All in This Together", 'Walter Trout', 'G major', 118, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D'],
  ['twisted-ambition-samantha-fish', 'Twisted Ambition', 'Samantha Fish', 'E minor', 120, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['better-be-lonely-samantha-fish', 'Better Be Lonely', 'Samantha Fish', 'E minor', 118, 2, 'BluesEm', 'REP80', 'STD_OPEN', 'Em Am B7'],
  ['fresh-out-christone-kingfish-ingram', 'Fresh Out', 'Christone "Kingfish" Ingram', 'A minor', 96, 2, 'BluesAm', 'REP80', 'STD_OPEN', 'Am Dm E'],
  ['empty-promises-christone-kingfish-ingram', 'Empty Promises', 'Christone "Kingfish" Ingram', 'E minor', 102, 2, 'BluesEm', 'REP80', 'STD_OPEN', 'Em Am B7'],
  ['the-well-marcus-king', 'The Well', 'Marcus King', 'A minor', 104, 2, 'BluesAm', 'REP80', 'STD_OPEN', 'Am Dm E'],
  ['wildflowers-and-wine-marcus-king', 'Wildflowers & Wine', 'Marcus King', 'G major', 90, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['pretty-little-lie-blackberry-smoke', 'Pretty Little Lie', 'Blackberry Smoke', 'G major', 132, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['waiting-for-the-thunder-blackberry-smoke', 'Waiting for the Thunder', 'Blackberry Smoke', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION42_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION42_PATTERNS[pattern];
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

export const EXPANSION42_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
