// Catalog definitions for the 100 songs added in the sixty-seventh library
// expansion (song batch 65). Spread across five lanes, ten bands and two songs
// each: Chinese, Taiwanese and Korean rock; ska punk and 2-tone; modern blues
// rock; 2010s to 2020s hardcore and post-hardcore; and psychobilly and
// rockabilly. 41 bands are new to the library and 9 bands add deeper cuts. Every song was checked against
// the full library by artist and title before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION66_PATTERNS } from './song-expansion66-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION67_PATTERNS = EXPANSION66_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Chinese, Taiwanese and Korean rock
  ['a-dream-return-to-tang-dynasty-tang-dynasty', 'A Dream Return to Tang Dynasty', 'Tang Dynasty', 'D minor', 118, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['internationale-tang-dynasty', 'Internationale', 'Tang Dynasty', 'E minor', 126, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['shameful-black-panther', 'Shameful', 'Black Panther', 'E minor', 126, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['dont-break-my-heart-black-panther', "Don't Break My Heart", 'Black Panther', 'G major', 108, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['nothing-to-my-name-cui-jian', 'Nothing to My Name', 'Cui Jian', 'A minor', 112, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['greenhouse-girl-cui-jian', 'Greenhouse Girl', 'Cui Jian', 'E minor', 118, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['black-dream-dou-wei', 'Black Dream', 'Dou Wei', 'D minor', 96, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-higher-being-dou-wei', 'The Higher Being', 'Dou Wei', 'E minor', 104, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-brightest-star-in-the-night-sky-escape-plan', 'The Brightest Star in the Night Sky', 'Escape Plan', 'G major', 92, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ten-thousand-times-of-sadness-escape-plan', 'Ten Thousand Times of Sadness', 'Escape Plan', 'D major', 98, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['do-you-want-to-dance-new-pants', 'Do You Want to Dance?', 'New Pants', 'A major', 128, 2, 'A1', 'REP80', 'STD_OPEN', 'A D E A'],
  ['people-without-ideals-are-not-sad-new-pants', 'People Without Ideals Are Not Sad', 'New Pants', 'C major', 132, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['stubborn-mayday', 'Stubborn', 'Mayday', 'A major', 136, 3, 'A2', 'REP88', 'STD_MIX', 'A D E A'],
  ['suddenly-i-miss-you-mayday', 'Suddenly I Miss You', 'Mayday', 'G major', 78, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['norwegian-forest-wu-bai-and-china-blue', 'Norwegian Forest', 'Wu Bai and China Blue', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['last-dance-wu-bai-and-china-blue', 'Last Dance', 'Wu Bai and China Blue', 'E minor', 128, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['twenty-five-twenty-one-jaurim', 'Twenty-five, Twenty-one', 'Jaurim', 'E minor', 126, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hahaha-song-jaurim', 'Hahaha Song', 'Jaurim', 'G major', 140, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['mirror-guckkasten', 'Mirror', 'Guckkasten', 'D minor', 144, 4, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['faust-guckkasten', 'Faust', 'Guckkasten', 'E minor', 136, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],

  // Ska punk and 2-tone
  ['steady-riot-big-d-and-the-kids-table', 'Steady Riot', 'Big D and the Kids Table', 'A major', 168, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['shining-on-big-d-and-the-kids-table', 'Shining On', 'Big D and the Kids Table', 'G major', 156, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['high-fives-suburban-legends', 'High Fives', 'Suburban Legends', 'C major', 172, 3, 'C2', 'REP80', 'STD_MIX', 'C G Am F'],
  ['bright-spring-morning-suburban-legends', 'Bright Spring Morning', 'Suburban Legends', 'G major', 140, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['dance-wid-me-hepcat', "Dance Wid' Me", 'Hepcat', 'D major', 132, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['skavez-hepcat', 'Skavez', 'Hepcat', 'A minor', 140, 2, 'Am1', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['dont-let-the-bastards-grind-you-down-the-toasters', "Don't Let the Bastards Grind You Down", 'The Toasters', 'E minor', 150, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fire-in-my-soul-the-toasters', 'Fire in My Soul', 'The Toasters', 'G major', 162, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['three-minute-hero-the-selecter', 'Three Minute Hero', 'The Selecter', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['missing-words-the-selecter', 'Missing Words', 'The Selecter', 'A minor', 144, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['lip-up-fatty-bad-manners', 'Lip Up Fatty', 'Bad Manners', 'G major', 142, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['special-brew-bad-manners', 'Special Brew', 'Bad Manners', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['mirror-in-the-bathroom-the-beat', 'Mirror in the Bathroom', 'The Beat', 'A minor', 148, 3, 'Am3', 'REP80', 'STD_MIX', 'Am F C G'],
  ['hands-off-shes-mine-the-beat', "Hands Off...She's Mine", 'The Beat', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['she-got-arrested-the-interrupters', 'She Got Arrested', 'The Interrupters', 'D major', 166, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['babylon-the-interrupters', 'Babylon', 'The Interrupters', 'E minor', 152, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['stuff-that-i-like-bomb-the-music-industry', 'Stuff That I Like', 'Bomb the Music Industry!', 'A major', 180, 4, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['it-shits-bomb-the-music-industry', 'It Shits!!!', 'Bomb the Music Industry!', 'G major', 184, 4, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['do-nothing-the-specials', 'Do Nothing', 'The Specials', 'D major', 148, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['stereotypes-the-specials', 'Stereotypes', 'The Specials', 'A minor', 154, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],

  // Modern blues rock
  ['rock-me-right-susan-tedeschi', 'Rock Me Right', 'Susan Tedeschi', 'E major', 104, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['it-hurt-so-bad-susan-tedeschi', 'It Hurt So Bad', 'Susan Tedeschi', 'G major', 92, 2, 'BluesG', 'REP80', 'STD_OPEN', 'G C D G'],
  ['midnight-in-harlem-tedeschi-trucks-band', 'Midnight in Harlem', 'Tedeschi Trucks Band', 'G major', 84, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['learn-how-to-love-tedeschi-trucks-band', 'Learn How to Love', 'Tedeschi Trucks Band', 'D major', 116, 3, 'BluesD', 'REP80', 'STD_MIX', 'D A G D'],
  ['paris-ooh-la-la-grace-potter', 'Paris (Ooh La La)', 'Grace Potter', 'A major', 130, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['stars-grace-potter', 'Stars', 'Grace Potter', 'E minor', 96, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['violent-shiver-benjamin-booker', 'Violent Shiver', 'Benjamin Booker', 'E minor', 132, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['always-waiting-benjamin-booker', 'Always Waiting', 'Benjamin Booker', 'D major', 100, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['working-poor-fantastic-negrito', 'Working Poor', 'Fantastic Negrito', 'E minor', 112, 3, 'BluesEm', 'REP80', 'STD_MIX', 'Em G D A'],
  ['about-a-bird-fantastic-negrito', 'About a Bird', 'Fantastic Negrito', 'A minor', 104, 3, 'BluesAm', 'REP80', 'STD_MIX', 'Am F C G'],
  ['gravity-john-mayer', 'Gravity', 'John Mayer', 'G major', 78, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['slow-dancing-in-a-burning-room-john-mayer', 'Slow Dancing in a Burning Room', 'John Mayer', 'A minor', 88, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['shine-a-little-light-the-black-keys', 'Shine a Little Light', 'The Black Keys', 'E minor', 98, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lo-hi-the-black-keys', 'Lo/Hi', 'The Black Keys', 'D major', 104, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['different-shades-of-blue-joe-bonamassa', 'Different Shades of Blue', 'Joe Bonamassa', 'G major', 88, 3, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['oh-beautiful-joe-bonamassa', 'Oh Beautiful!', 'Joe Bonamassa', 'A major', 112, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['slow-ride-kenny-wayne-shepherd', 'Slow Ride', 'Kenny Wayne Shepherd', 'E minor', 104, 3, 'BluesEm', 'REP80', 'STD_MIX', 'Em G D A'],
  ['long-gone-kenny-wayne-shepherd', '(Long) Gone', 'Kenny Wayne Shepherd', 'D major', 124, 3, 'BluesD', 'REP80', 'STD_MIX', 'D A G D'],
  ['bad-spell-larkin-poe', 'Bad Spell', 'Larkin Poe', 'E minor', 112, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['southern-comfort-larkin-poe', 'Southern Comfort', 'Larkin Poe', 'G major', 98, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],

  // 2010s to 2020s hardcore and post-hardcore
  ['straight-from-da-tribe-of-tha-moon-zulu', 'Straight From Da Tribe Of Tha Moon', 'Zulu', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['fakin-tha-funk-you-get-did-zulu', "Fakin' Tha Funk (You Get Did)", 'Zulu', 'A minor', 156, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['grubby-drug-church', 'Grubby', 'Drug Church', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['avoidarama-drug-church', 'Avoidarama', 'Drug Church', 'D minor', 164, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['your-one-way-street-anxious', 'Your One Way Street', 'Anxious', 'A major', 156, 3, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['in-april-anxious', 'In April', 'Anxious', 'G major', 168, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['51st-state-koyo', '51st State', 'Koyo', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lifes-a-pill-koyo', "Life's a Pill", 'Koyo', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['seamless-higher-power', 'Seamless', 'Higher Power', 'E minor', 172, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['shedding-skin-higher-power', 'Shedding Skin', 'Higher Power', 'D minor', 160, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['act-appalled-circa-survive', 'Act Appalled', 'Circa Survive', 'A minor', 148, 4, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['holding-someones-hair-back-circa-survive', "Holding Someone's Hair Back", 'Circa Survive', 'E minor', 156, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['the-real-narrow-head', 'The Real', 'Narrow Head', 'E minor', 124, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['moments-of-clarity-narrow-head', 'Moments of Clarity', 'Narrow Head', 'G major', 112, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['baldpate-driver-fleshwater', 'Baldpate Driver', 'Fleshwater', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['kiss-the-ladder-fleshwater', 'Kiss The Ladder', 'Fleshwater', 'E minor', 142, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['lifeless-on-the-ground-pain-of-truth', 'Lifeless On The Ground', 'Pain of Truth', 'E minor', 176, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['in-your-heart-pain-of-truth', 'In Your Heart', 'Pain of Truth', 'A minor', 164, 4, 'AmP', 'REP80', 'STD_POWER', 'Am F C G'],
  ['hatekeeper-end-it', 'Hatekeeper', 'End It', 'D minor', 180, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-comeback-end-it', 'The Comeback', 'End It', 'E minor', 170, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // Psychobilly and rockabilly
  ['ice-rock-batmobile', 'Ice Rock', 'Batmobile', 'E minor', 156, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['gorilla-beat-batmobile', 'Gorilla Beat', 'Batmobile', 'D major', 164, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['king-rat-guana-batz', 'King Rat', 'Guana Batz', 'E minor', 170, 3, 'BluesEm', 'REP80', 'STD_MIX', 'Em G D A'],
  ['nightmare-fantasy-guana-batz', 'Nightmare Fantasy', 'Guana Batz', 'A minor', 160, 3, 'BluesAm', 'REP80', 'STD_MIX', 'Am F C G'],
  ['marie-marie-the-blasters', 'Marie Marie', 'The Blasters', 'G major', 148, 2, 'BluesG', 'REP80', 'STD_OPEN', 'G C D G'],
  ['american-music-the-blasters', 'American Music', 'The Blasters', 'D major', 156, 2, 'BluesD', 'REP80', 'STD_OPEN', 'D A G D'],
  ['make-a-circuit-with-me-the-polecats', 'Make a Circuit with Me', 'The Polecats', 'E major', 164, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['rockabilly-guy-the-polecats', 'Rockabilly Guy', 'The Polecats', 'A major', 172, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['why-dont-you-just-rock-restless', "Why Don't You... Just Rock", 'Restless', 'E minor', 168, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['long-black-shiny-car-restless', 'Long Black Shiny Car', 'Restless', 'D major', 152, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['pervy-in-the-park-demented-are-go', 'Pervy in the Park', 'Demented Are Go', 'D minor', 176, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['holy-hack-jack-demented-are-go', 'Holy Hack Jack', 'Demented Are Go', 'E minor', 182, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-knife-feels-like-justice-brian-setzer', 'The Knife Feels Like Justice', 'Brian Setzer', 'E major', 132, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['boulevard-of-broken-dreams-brian-setzer', 'Boulevard of Broken Dreams', 'Brian Setzer', 'G major', 126, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['built-for-speed-stray-cats', 'Built for Speed', 'Stray Cats', 'A major', 164, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['rumble-in-brighton-stray-cats', 'Rumble in Brighton', 'Stray Cats', 'E minor', 166, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['garbageman-the-cramps', 'Garbageman', 'The Cramps', 'E minor', 152, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['i-was-a-teenage-werewolf-the-cramps', 'I Was a Teenage Werewolf', 'The Cramps', 'D minor', 146, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['insane-the-meteors', 'Insane', 'The Meteors', 'E minor', 178, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wreckin-crew-the-meteors', "Wreckin' Crew", 'The Meteors', 'A minor', 170, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],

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

export const EXPANSION67_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION67_PATTERNS[pattern];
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

export const EXPANSION67_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
