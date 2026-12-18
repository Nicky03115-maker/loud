// Catalog definitions for the 100 songs added in the thirty-sixth library
// expansion (song batch 34). Spread across five lanes, ten bands and two songs
// each: thrash and melodic death metal deeper cuts; modern rock radio from the
// 2010s and 2020s; 2000s and 2010s pop punk and scene; rock and roll roots and
// surf guitar; and 80s rock radio. Forty bands are new to the library, including
// Tankard, Heathen, Forbidden, Soilwork, Dark Tranquillity, Måneskin, Kaleo,
// The Blue Stones, Cleopatrick, We the Kings, Cute Is What We Aim For, The
// Academy Is..., Cobra Starship, Little Richard, Bo Diddley, Buddy Holly,
// Link Wray, Dick Dale, Billy Idol, Joan Jett & the Blackhearts, Huey Lewis
// and the News, Bryan Adams, John Mellencamp, Bonnie Tyler and Cutting Crew.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Original tunings are stated in the matching chart note. Every chart
// has 11 sections.

import { EXPANSION35_PATTERNS } from './song-expansion35-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION36_PATTERNS = EXPANSION35_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Thrash and melodic death metal deeper cuts
  ['rust-in-peace-polaris-megadeth', 'Rust in Peace... Polaris', 'Megadeth', 'E minor', 158, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['set-the-world-afire-megadeth', 'Set the World Afire', 'Megadeth', 'E minor', 176, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['necrophobic-slayer', 'Necrophobic', 'Slayer', 'E minor', 216, 4, 'EmP3', 'REP88', 'EB_POWER', 'Em G D A'],
  ['ghosts-of-war-slayer', 'Ghosts of War', 'Slayer', 'E minor', 164, 4, 'EmP2', 'REP88', 'EB_POWER', 'Em G D A'],
  ['first-strike-is-deadly-testament', 'First Strike Is Deadly', 'Testament', 'E minor', 170, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['do-or-die-testament', 'Do or Die', 'Testament', 'E minor', 168, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['extreme-aggression-kreator', 'Extreme Aggression', 'Kreator', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['coma-of-souls-kreator', 'Coma of Souls', 'Kreator', 'E minor', 170, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['leprosy-death', 'Leprosy', 'Death', 'D minor', 148, 4, 'DmP2', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['spirit-crusher-death', 'Spirit Crusher', 'Death', 'D minor', 150, 4, 'DmP3', 'REP88', 'DSTANDARD_POWER', 'Dm F C G'],
  ['zombie-attack-tankard', 'Zombie Attack', 'Tankard', 'E minor', 186, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['chemical-invasion-tankard', 'Chemical Invasion', 'Tankard', 'A minor', 175, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['breaking-the-silence-heathen', 'Breaking the Silence', 'Heathen', 'E minor', 166, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['arrows-of-agony-heathen', 'Arrows of Agony', 'Heathen', 'D minor', 152, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['chalice-of-blood-forbidden', 'Chalice of Blood', 'Forbidden', 'E minor', 178, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['twisted-into-form-forbidden', 'Twisted into Form', 'Forbidden', 'A minor', 164, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  ['stabbing-the-drama-soilwork', 'Stabbing the Drama', 'Soilwork', 'D minor', 158, 4, 'DmP2', 'REP88', 'ORIG_LOW_POWER', 'Dm F C G'],
  ['rejection-role-soilwork', 'Rejection Role', 'Soilwork', 'E minor', 164, 4, 'EmP2', 'REP80', 'DROP_C_POWER', 'Em G D A'],
  ['lost-to-apathy-dark-tranquillity', 'Lost to Apathy', 'Dark Tranquillity', 'D minor', 146, 4, 'DmP2', 'REP80', 'DSTANDARD_POWER', 'Dm F C G'],
  ["misery-s-crown-dark-tranquillity", "Misery's Crown", 'Dark Tranquillity', 'E minor', 136, 4, 'EmP2', 'REP80', 'ORIG_LOW_POWER', 'Em G D A'],

  // Modern rock radio 2010s and 2020s
  ['edge-of-darkness-greta-van-fleet', 'Edge of Darkness', 'Greta Van Fleet', 'A minor', 126, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['lover-leaver-taker-believer-greta-van-fleet', 'Lover, Leaver (Taker, Believer)', 'Greta Van Fleet', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['kiss-this-the-struts', 'Kiss This', 'The Struts', 'G major', 148, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['primadonna-like-me-the-struts', 'Primadonna Like Me', 'The Struts', 'A major', 134, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['i-wanna-be-your-slave-maneskin', 'I Wanna Be Your Slave', 'Måneskin', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['zitti-e-buoni-maneskin', 'Zitti e buoni', 'Måneskin', 'D minor', 126, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['way-down-we-go-kaleo', 'Way Down We Go', 'Kaleo', 'B minor', 88, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['break-my-baby-kaleo', 'Break My Baby', 'Kaleo', 'D minor', 92, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['off-the-ground-the-record-company', 'Off the Ground', 'The Record Company', 'E minor', 112, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['rita-mae-young-the-record-company', 'Rita Mae Young', 'The Record Company', 'A major', 122, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['fire-barns-courtney', 'Fire', 'Barns Courtney', 'A minor', 118, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['glitter-and-gold-barns-courtney', 'Glitter & Gold', 'Barns Courtney', 'E minor', 128, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['legendary-welshly-arms', 'Legendary', 'Welshly Arms', 'E minor', 122, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['sanctuary-welshly-arms', 'Sanctuary', 'Welshly Arms', 'D minor', 126, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['black-holes-solid-ground-the-blue-stones', 'Black Holes (Solid Ground)', 'The Blue Stones', 'D minor', 144, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ["shakin-off-the-rust-the-blue-stones", "Shakin' Off the Rust", 'The Blue Stones', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['hometown-cleopatrick', 'Hometown', 'Cleopatrick', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['zuck-cleopatrick', 'ZUCK', 'Cleopatrick', 'D minor', 154, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['sweet-mountain-river-monster-truck', 'Sweet Mountain River', 'Monster Truck', 'G major', 118, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ["don-t-tell-me-how-to-live-monster-truck", "Don't Tell Me How to Live", 'Monster Truck', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

  // 2000s and 2010s pop punk and scene
  ["damned-if-i-do-ya-damned-if-i-don-t-all-time-low", "Damned If I Do Ya (Damned If I Don't)", 'All Time Low', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['six-feet-under-the-stars-all-time-low', 'Six Feet Under the Stars', 'All Time Low', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['check-yes-juliet-we-the-kings', 'Check Yes Juliet', 'We the Kings', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['say-you-like-me-we-the-kings', 'Say You Like Me', 'We the Kings', 'E major', 142, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-great-escape-boys-like-girls', 'The Great Escape', 'Boys Like Girls', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['love-drunk-boys-like-girls', 'Love Drunk', 'Boys Like Girls', 'A major', 150, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['whoa-oh-me-vs-everyone-forever-the-sickest-kids', 'Whoa Oh! (Me vs. Everyone)', 'Forever the Sickest Kids', 'A major', 160, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ["she-s-a-lady-forever-the-sickest-kids", "She's a Lady", 'Forever the Sickest Kids', 'D major', 146, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['the-curse-of-curves-cute-is-what-we-aim-for', 'The Curse of Curves', 'Cute Is What We Aim For', 'E minor', 160, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ["there-s-a-class-for-this-cute-is-what-we-aim-for", "There's a Class for This", 'Cute Is What We Aim For', 'G major', 154, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['honestly-cartel', 'Honestly', 'Cartel', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['say-anything-else-cartel', 'Say Anything (Else)', 'Cartel', 'D major', 146, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['slow-down-the-academy-is', 'Slow Down', 'The Academy Is...', 'D major', 150, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ["we-ve-got-a-big-mess-on-our-hands-the-academy-is", "We've Got a Big Mess on Our Hands", 'The Academy Is...', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['good-girls-go-bad-cobra-starship', 'Good Girls Go Bad', 'Cobra Starship', 'D minor', 120, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hot-mess-cobra-starship', 'Hot Mess', 'Cobra Starship', 'A minor', 132, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['shake-it-metro-station', 'Shake It', 'Metro Station', 'C major', 150, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['seventeen-forever-metro-station', 'Seventeen Forever', 'Metro Station', 'G major', 135, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['homecoming-hey-monday', 'Homecoming', 'Hey Monday', 'D major', 172, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['candles-hey-monday', 'Candles', 'Hey Monday', 'G major', 120, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],

  // Rock and roll roots and surf guitar
  ['johnny-b-goode-chuck-berry', 'Johnny B. Goode', 'Chuck Berry', 'Bb major', 168, 2, 'Bb1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['roll-over-beethoven-chuck-berry', 'Roll Over Beethoven', 'Chuck Berry', 'D major', 162, 2, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['tutti-frutti-little-richard', 'Tutti Frutti', 'Little Richard', 'A major', 160, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['long-tall-sally-little-richard', 'Long Tall Sally', 'Little Richard', 'G major', 172, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bo-diddley-bo-diddley', 'Bo Diddley', 'Bo Diddley', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['i-m-a-man-bo-diddley', "I'm a Man", 'Bo Diddley', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ["that-ll-be-the-day-buddy-holly", "That'll Be the Day", 'Buddy Holly', 'A major', 150, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['peggy-sue-buddy-holly', 'Peggy Sue', 'Buddy Holly', 'A major', 132, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['be-bop-a-lula-gene-vincent', 'Be-Bop-a-Lula', 'Gene Vincent', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['lotta-lovin-gene-vincent', "Lotta Lovin'", 'Gene Vincent', 'G major', 150, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['summertime-blues-eddie-cochran', 'Summertime Blues', 'Eddie Cochran', 'E major', 156, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ["c-mon-everybody-eddie-cochran", "C'mon Everybody", 'Eddie Cochran', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['rumble-link-wray', 'Rumble', 'Link Wray', 'E minor', 105, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['raw-hide-link-wray', 'Raw-Hide', 'Link Wray', 'A minor', 140, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['misirlou-dick-dale', 'Misirlou', 'Dick Dale', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ["let-s-go-trippin-dick-dale", "Let's Go Trippin'", 'Dick Dale', 'E major', 150, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['rebel-rouser-duane-eddy', "Rebel-'Rouser", 'Duane Eddy', 'A minor', 136, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['peter-gunn-duane-eddy', 'Peter Gunn', 'Duane Eddy', 'E minor', 126, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ["walk-don-t-run-the-ventures", "Walk, Don't Run", 'The Ventures', 'A minor', 160, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['hawaii-five-o-the-ventures', 'Hawaii Five-O', 'The Ventures', 'E minor', 164, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // 80s rock radio
  ['rebel-yell-billy-idol', 'Rebel Yell', 'Billy Idol', 'B minor', 166, 3, 'BmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['white-wedding-billy-idol', 'White Wedding', 'Billy Idol', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['do-you-wanna-touch-me-oh-yeah-joan-jett-and-the-blackhearts', 'Do You Wanna Touch Me (Oh Yeah)', 'Joan Jett & the Blackhearts', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['light-of-day-joan-jett-and-the-blackhearts', 'Light of Day', 'Joan Jett & the Blackhearts', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['heartbreaker-pat-benatar', 'Heartbreaker', 'Pat Benatar', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['all-fired-up-pat-benatar', 'All Fired Up', 'Pat Benatar', 'E major', 150, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-power-of-love-huey-lewis-and-the-news', 'The Power of Love', 'Huey Lewis and the News', 'C major', 120, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['hip-to-be-square-huey-lewis-and-the-news', 'Hip to Be Square', 'Huey Lewis and the News', 'A major', 140, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['summer-of-69-bryan-adams', "Summer of '69", 'Bryan Adams', 'D major', 139, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['cuts-like-a-knife-bryan-adams', 'Cuts Like a Knife', 'Bryan Adams', 'C major', 126, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['jack-and-diane-john-mellencamp', 'Jack & Diane', 'John Mellencamp', 'A major', 106, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['pink-houses-john-mellencamp', 'Pink Houses', 'John Mellencamp', 'C major', 115, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['total-eclipse-of-the-heart-bonnie-tyler', 'Total Eclipse of the Heart', 'Bonnie Tyler', 'A major', 66, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['holding-out-for-a-hero-bonnie-tyler', 'Holding Out for a Hero', 'Bonnie Tyler', 'D minor', 150, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['two-tickets-to-paradise-eddie-money', 'Two Tickets to Paradise', 'Eddie Money', 'A major', 128, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['take-me-home-tonight-eddie-money', 'Take Me Home Tonight', 'Eddie Money', 'A major', 136, 3, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['your-love-the-outfield', 'Your Love', 'The Outfield', 'A major', 130, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ["say-it-isn-t-so-the-outfield", "Say It Isn't So", 'The Outfield', 'G major', 124, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['i-just-died-in-your-arms-cutting-crew', '(I Just) Died in Your Arms', 'Cutting Crew', 'A minor', 120, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ["i-ve-been-in-love-before-cutting-crew", "I've Been in Love Before", 'Cutting Crew', 'C major', 110, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F']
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

export const EXPANSION36_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION36_PATTERNS[pattern];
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

export const EXPANSION36_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
