// Catalog definitions for the 100 songs added in the forty-seventh library
// expansion (song batch 45). Spread across five lanes, ten bands and two songs
// each: 60s British beat and blues boom; 2000s alt-metal and post-grunge radio
// deeper cuts; technical death metal; synthwave and video game metal; and riot
// grrrl and women-led punk and indie. 39 bands are new to the library and 11
// bands add deeper cuts. Every song was checked against the full library by
// title and artist before it was added. Song pages are normal library entries.
// Chords only. No lyrics or words. All songs use standard-tuning shapes so they
// work on an acoustic guitar. Every chart has 11 sections.

import { EXPANSION46_PATTERNS } from './song-expansion46-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION47_PATTERNS = EXPANSION46_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // 60s British beat and blues boom
  ['im-into-something-good-hermans-hermits', "I'm into Something Good", "Herman's Hermits", 'G major', 124, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mrs-brown-youve-got-a-lovely-daughter-hermans-hermits', "Mrs. Brown You've Got a Lovely Daughter", "Herman's Hermits", 'C major', 118, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['how-do-you-do-it-gerry-and-the-pacemakers', 'How Do You Do It?', 'Gerry and the Pacemakers', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['ferry-cross-the-mersey-gerry-and-the-pacemakers', 'Ferry Cross the Mersey', 'Gerry and the Pacemakers', 'G major', 104, 1, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['glad-all-over-the-dave-clark-five', 'Glad All Over', 'The Dave Clark Five', 'G major', 148, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bits-and-pieces-the-dave-clark-five', 'Bits and Pieces', 'The Dave Clark Five', 'D major', 156, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['bus-stop-the-hollies', 'Bus Stop', 'The Hollies', 'G major', 124, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['he-aint-heavy-hes-my-brother-the-hollies', "He Ain't Heavy, He's My Brother", 'The Hollies', 'C major', 76, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['do-wah-diddy-diddy-manfred-mann', 'Do Wah Diddy Diddy', 'Manfred Mann', 'D major', 128, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['mighty-quinn-manfred-mann', 'Mighty Quinn', 'Manfred Mann', 'G major', 136, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['blackberry-way-the-move', 'Blackberry Way', 'The Move', 'D major', 112, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['flowers-in-the-rain-the-move', 'Flowers in the Rain', 'The Move', 'C major', 100, 2, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['rosalyn-the-pretty-things', 'Rosalyn', 'The Pretty Things', 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['midnight-to-six-man-the-pretty-things', 'Midnight to Six Man', 'The Pretty Things', 'D minor', 148, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['gloria-them', 'Gloria', 'Them', 'E minor', 134, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['here-comes-the-night-them', 'Here Comes the Night', 'Them', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['all-your-love-john-mayall', 'All Your Love', 'John Mayall', 'A minor', 112, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['room-to-move-john-mayall', 'Room to Move', 'John Mayall', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['for-your-love-the-yardbirds', 'For Your Love', 'The Yardbirds', 'A minor', 148, 2, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['over-under-sideways-down-the-yardbirds', 'Over Under Sideways Down', 'The Yardbirds', 'E major', 144, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // 2000s alt-metal and post-grunge radio deeper cuts
  ['not-gonna-die-skillet', 'Not Gonna Die', 'Skillet', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sick-of-it-skillet', 'Sick of It', 'Skillet', 'D minor', 140, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['get-out-alive-three-days-grace', 'Get Out Alive', 'Three Days Grace', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-mountain-three-days-grace', 'The Mountain', 'Three Days Grace', 'D minor', 120, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['tonight-seether', 'Tonight', 'Seether', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dangerous-seether', 'Dangerous', 'Seether', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dear-agony-breaking-benjamin', 'Dear Agony', 'Breaking Benjamin', 'D minor', 110, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ashes-of-eden-breaking-benjamin', 'Ashes of Eden', 'Breaking Benjamin', 'E minor', 104, 2, 'Em1', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['hollywood-whore-papa-roach', 'Hollywood Whore', 'Papa Roach', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['born-for-greatness-papa-roach', 'Born for Greatness', 'Papa Roach', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sound-off-trapt', 'Sound Off', 'Trapt', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['whos-going-home-with-you-tonight-trapt', "Who's Going Home with You Tonight?", 'Trapt', 'D minor', 138, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['rx-medicate-theory-of-a-deadman', 'Rx (Medicate)', 'Theory of a Deadman', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['not-meant-to-be-theory-of-a-deadman', 'Not Meant to Be', 'Theory of a Deadman', 'D major', 96, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['it-has-begun-starset', 'It Has Begun', 'Starset', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['trials-starset', 'Trials', 'Starset', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['champagne-cavo', 'Champagne', 'Cavo', 'G major', 136, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['let-it-go-cavo', 'Let It Go', 'Cavo', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['bottom-of-a-bottle-smile-empty-soul', 'Bottom of a Bottle', 'Smile Empty Soul', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['silhouettes-smile-empty-soul', 'Silhouettes', 'Smile Empty Soul', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Technical death metal
  ['relentless-mutation-archspire', 'Relentless Mutation', 'Archspire', 'E minor', 200, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['involuntary-doppelganger-archspire', 'Involuntary Doppelgänger', 'Archspire', 'D minor', 208, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['senseless-massacre-rings-of-saturn', 'Senseless Massacre', 'Rings of Saturn', 'D minor', 200, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['dingir-rings-of-saturn', 'Dingir', 'Rings of Saturn', 'E minor', 188, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['omnipresent-perception-beyond-creation', 'Omnipresent Perception', 'Beyond Creation', 'E minor', 180, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['earthborn-evolution-beyond-creation', 'Earthborn Evolution', 'Beyond Creation', 'D minor', 176, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['portal-origin', 'Portal', 'Origin', 'D minor', 190, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-aftermath-origin', 'The Aftermath', 'Origin', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['homicidal-retribution-dying-fetus', 'Homicidal Retribution', 'Dying Fetus', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['from-womb-to-waste-dying-fetus', 'From Womb to Waste', 'Dying Fetus', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['bring-back-the-plague-cattle-decapitation', 'Bring Back the Plague', 'Cattle Decapitation', 'E minor', 184, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['manufactured-extinct-cattle-decapitation', 'Manufactured Extinct', 'Cattle Decapitation', 'D minor', 180, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['retrogore-aborted', 'Retrogore', 'Aborted', 'D minor', 188, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-origin-of-disease-aborted', 'The Origin of Disease', 'Aborted', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-sentry-gorod', 'The Sentry', 'Gorod', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['bekhtens-curse-gorod', "Bekhten's Curse", 'Gorod', 'D minor', 172, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['an-automata-the-faceless', 'An Automata', 'The Faceless', 'D minor', 164, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-eidolon-reality-the-faceless', 'The Eidolon Reality', 'The Faceless', 'E minor', 170, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['stabwound-necrophagist', 'Stabwound', 'Necrophagist', 'E minor', 196, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['epitaph-necrophagist', 'Epitaph', 'Necrophagist', 'D minor', 188, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Synthwave and video game metal
  ['humans-are-such-easy-prey-perturbator', 'Humans Are Such Easy Prey', 'Perturbator', 'D minor', 116, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['death-squad-perturbator', 'Death Squad', 'Perturbator', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['turbo-killer-carpenter-brut', 'Turbo Killer', 'Carpenter Brut', 'D minor', 132, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['le-perv-carpenter-brut', 'Le Perv', 'Carpenter Brut', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['diabolic-dance-with-the-dead', 'Diabolic', 'Dance with the Dead', 'E minor', 138, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['robeast-dance-with-the-dead', 'Robeast', 'Dance with the Dead', 'D minor', 144, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['tech-noir-gunship', 'Tech Noir', 'GUNSHIP', 'D minor', 108, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['fly-for-your-life-gunship', 'Fly for Your Life', 'GUNSHIP', 'E minor', 114, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sunset-the-midnight', 'Sunset', 'The Midnight', 'D major', 104, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['vampires-the-midnight', 'Vampires', 'The Midnight', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['nightcall-kavinsky', 'Nightcall', 'Kavinsky', 'D minor', 92, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['odd-look-kavinsky', 'Odd Look', 'Kavinsky', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['turbo-grafx-power-glove', 'Turbo Grafx', 'Power Glove', 'E minor', 150, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['maximum-potential-power-glove', 'Maximum Potential', 'Power Glove', 'D minor', 144, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['direct-memory-access-master-boot-record', 'Direct Memory Access', 'Master Boot Record', 'E minor', 164, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['interrupt-request-master-boot-record', 'Interrupt Request', 'Master Boot Record', 'D minor', 168, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['through-the-looking-glass-machinae-supremacy', 'Through the Looking Glass', 'Machinae Supremacy', 'E minor', 152, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['laser-speed-force-machinae-supremacy', 'Laser Speed Force', 'Machinae Supremacy', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['in-the-face-of-evil-magic-sword', 'In the Face of Evil', 'Magic Sword', 'D minor', 128, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['colossus-magic-sword', 'Colossus', 'Magic Sword', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Riot grrrl and women-led punk and indie
  ['rebel-girl-bikini-kill', 'Rebel Girl', 'Bikini Kill', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['double-dare-ya-bikini-kill', 'Double Dare Ya', 'Bikini Kill', 'D minor', 166, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dig-me-out-sleater-kinney', 'Dig Me Out', 'Sleater-Kinney', 'G major', 148, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['youre-no-rock-n-roll-fun-sleater-kinney', "You're No Rock n' Roll Fun", 'Sleater-Kinney', 'D major', 156, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['cool-schmool-bratmobile', 'Cool Schmool', 'Bratmobile', 'E minor', 152, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['girl-germs-bratmobile', 'Girl Germs', 'Bratmobile', 'D major', 162, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['axemen-heavens-to-betsy', 'Axemen', 'Heavens to Betsy', 'D minor', 140, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['my-red-self-heavens-to-betsy', 'My Red Self', 'Heavens to Betsy', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['second-skin-the-gits', 'Second Skin', 'The Gits', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['absynthe-the-gits', 'Absynthe', 'The Gits', 'G major', 152, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['hip-like-junk-7-year-bitch', 'Hip Like Junk', '7 Year Bitch', 'D minor', 148, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-scratch-7-year-bitch', 'The Scratch', '7 Year Bitch', 'E minor', 156, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['who-invited-you-the-donnas', 'Who Invited You', 'The Donnas', 'A major', 148, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['too-bad-about-your-girl-the-donnas', 'Too Bad About Your Girl', 'The Donnas', 'E major', 156, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['beat-your-heart-out-the-distillers', 'Beat Your Heart Out', 'The Distillers', 'E minor', 168, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-hunger-the-distillers', 'The Hunger', 'The Distillers', 'D minor', 160, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['empty-head-screaming-females', 'Empty Head', 'Screaming Females', 'D minor', 136, 4, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['escape-screaming-females', 'Escape', 'Screaming Females', 'E minor', 144, 4, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cool-soccer-mommy', 'Cool', 'Soccer Mommy', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['circle-the-drain-soccer-mommy', 'Circle the Drain', 'Soccer Mommy', 'D major', 112, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],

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

export const EXPANSION47_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION47_PATTERNS[pattern];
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

export const EXPANSION47_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
