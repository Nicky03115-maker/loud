// Catalog definitions for the 100 songs added in the thirty-eighth library
// expansion (song batch 36). Spread across five lanes, ten bands and two songs
// each: power pop; funk and jam bands; 70s heavy and proto-metal; sleaze and
// melodic hard rock; and doom and gothic metal. 43 bands are new
// to the library, including Big Star, Badfinger, The Raspberries, The Knack, Matthew Sweet, The Smithereens, Squeeze, Fountains of Wayne, Gov't Mule, Widespread Panic, Phish, Dave Matthews Band, Lettuce, Vulfpeck, The Meters, Parliament-Funkadelic, Earth, Wind & Fire, Blue Cheer, Iron Butterfly, Sir Lord Baltimore, Captain Beyond, Mountain, Ten Years After, Humble Pie, The James Gang, Canned Heat, Leaf Hound, Bang Tango, Nelson, Saigon Kick, Steelheart, Damn Yankees, The Wildhearts, Candlemass, Cathedral, My Dying Bride, Paradise Lost, Katatonia, Anathema, Pallbearer, YOB, Trouble, Saint Vitus.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION37_PATTERNS } from './song-expansion37-defs.js';

// Same 11-section progression shapes as the previous expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION38_PATTERNS = EXPANSION37_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Power pop
  ['september-gurls-big-star', 'September Gurls', 'Big Star', 'A major', 124, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['thirteen-big-star', 'Thirteen', 'Big Star', 'G major', 108, 2, 'G2', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['no-matter-what-badfinger', 'No Matter What', 'Badfinger', 'A major', 130, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['day-after-day-badfinger', 'Day After Day', 'Badfinger', 'A major', 116, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['go-all-the-way-the-raspberries', 'Go All the Way', 'The Raspberries', 'E major', 124, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['overnight-sensation-hit-record-the-raspberries', 'Overnight Sensation (Hit Record)', 'The Raspberries', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['my-sharona-the-knack', 'My Sharona', 'The Knack', 'A minor', 148, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['good-girls-dont-the-knack', "Good Girls Don't", 'The Knack', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['girlfriend-matthew-sweet', 'Girlfriend', 'Matthew Sweet', 'E major', 134, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['sick-of-myself-matthew-sweet', 'Sick of Myself', 'Matthew Sweet', 'G major', 128, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['blood-and-roses-the-smithereens', 'Blood and Roses', 'The Smithereens', 'A minor', 132, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['a-girl-like-you-the-smithereens', 'A Girl Like You', 'The Smithereens', 'G major', 128, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['cool-for-cats-squeeze', 'Cool for Cats', 'Squeeze', 'E major', 144, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['up-the-junction-squeeze', 'Up the Junction', 'Squeeze', 'C major', 120, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['stacys-mom-fountains-of-wayne', "Stacy's Mom", 'Fountains of Wayne', 'E major', 128, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['radiation-vibe-fountains-of-wayne', 'Radiation Vibe', 'Fountains of Wayne', 'A major', 124, 2, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['tonight-its-you-cheap-trick', "Tonight It's You", 'Cheap Trick', 'A major', 132, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['shes-tight-cheap-trick', "She's Tight", 'Cheap Trick', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['the-world-has-turned-and-left-me-here-weezer', 'The World Has Turned and Left Me Here', 'Weezer', 'G major', 116, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['perfect-situation-weezer', 'Perfect Situation', 'Weezer', 'E major', 96, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],

  // Funk and jam bands
  ['thorazine-shuffle-govt-mule', 'Thorazine Shuffle', "Gov't Mule", 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['beautifully-broken-govt-mule', 'Beautifully Broken', "Gov't Mule", 'D major', 110, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['pigeons-widespread-panic', 'Pigeons', 'Widespread Panic', 'G major', 132, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['aint-life-grand-widespread-panic', "Ain't Life Grand", 'Widespread Panic', 'A major', 120, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['down-with-disease-phish', 'Down with Disease', 'Phish', 'G major', 132, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['back-on-the-train-phish', 'Back on the Train', 'Phish', 'A major', 124, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['what-would-you-say-dave-matthews-band', 'What Would You Say', 'Dave Matthews Band', 'A major', 108, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['crash-into-me-dave-matthews-band', 'Crash into Me', 'Dave Matthews Band', 'D major', 112, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G A'],
  ['squadlive-lettuce', 'Squadlive', 'Lettuce', 'D minor', 108, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['madison-square-lettuce', 'Madison Square', 'Lettuce', 'E minor', 102, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dean-town-vulfpeck', 'Dean Town', 'Vulfpeck', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wait-for-the-moment-vulfpeck', 'Wait for the Moment', 'Vulfpeck', 'D major', 92, 2, 'D1', 'REP80', 'STD_MIX', 'D A G A'],
  ['cissy-strut-the-meters', 'Cissy Strut', 'The Meters', 'C minor', 92, 3, 'Cm1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['look-ka-py-py-the-meters', 'Look-Ka Py Py', 'The Meters', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['give-up-the-funk-parliament-funkadelic', 'Give Up the Funk (Tear the Roof off the Sucker)', 'Parliament-Funkadelic', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['one-nation-under-a-groove-parliament-funkadelic', 'One Nation Under a Groove', 'Parliament-Funkadelic', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['shining-star-earth-wind-and-fire', 'Shining Star', 'Earth, Wind & Fire', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['september-earth-wind-and-fire', 'September', 'Earth, Wind & Fire', 'A major', 126, 2, 'A2', 'REP80', 'STD_MIX', 'A E D A'],
  ['jimmy-olsens-blues-spin-doctors', "Jimmy Olsen's Blues", 'Spin Doctors', 'A major', 122, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['what-time-is-it-spin-doctors', 'What Time Is It?', 'Spin Doctors', 'G major', 128, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],

  // 70s heavy and proto-metal
  ['doctor-please-blue-cheer', 'Doctor Please', 'Blue Cheer', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['parchment-farm-blue-cheer', 'Parchment Farm', 'Blue Cheer', 'E major', 144, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['in-a-gadda-da-vida-iron-butterfly', 'In-a-Gadda-da-Vida', 'Iron Butterfly', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['soul-experience-iron-butterfly', 'Soul Experience', 'Iron Butterfly', 'A minor', 110, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['kingdom-come-sir-lord-baltimore', 'Kingdom Come', 'Sir Lord Baltimore', 'A minor', 128, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  ['lady-of-fire-sir-lord-baltimore', 'Lady of Fire', 'Sir Lord Baltimore', 'E minor', 132, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['sufficiently-breathless-captain-beyond', 'Sufficiently Breathless', 'Captain Beyond', 'A minor', 102, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['dancing-madly-backwards-captain-beyond', 'Dancing Madly Backwards (On a Sea of Air)', 'Captain Beyond', 'E minor', 116, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mississippi-queen-mountain', 'Mississippi Queen', 'Mountain', 'A minor', 132, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['nantucket-sleighride-mountain', 'Nantucket Sleighride', 'Mountain', 'E minor', 88, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['im-going-home-ten-years-after', "I'm Going Home", 'Ten Years After', 'E major', 140, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['love-like-a-man-ten-years-after', 'Love Like a Man', 'Ten Years After', 'A major', 112, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['30-days-in-the-hole-humble-pie', '30 Days in the Hole', 'Humble Pie', 'A major', 120, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['i-dont-need-no-doctor-humble-pie', "I Don't Need No Doctor", 'Humble Pie', 'E major', 148, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['funk-49-the-james-gang', 'Funk #49', 'The James Gang', 'A minor', 112, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['walk-away-the-james-gang', 'Walk Away', 'The James Gang', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['on-the-road-again-canned-heat', 'On the Road Again', 'Canned Heat', 'E minor', 96, 2, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['going-up-the-country-canned-heat', 'Going Up the Country', 'Canned Heat', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['freelance-fiend-leaf-hound', 'Freelance Fiend', 'Leaf Hound', 'E minor', 120, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['stray-leaf-hound', 'Stray', 'Leaf Hound', 'A minor', 128, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],

  // Sleaze and melodic hard rock
  ['sex-action-la-guns', 'Sex Action', 'L.A. Guns', 'E minor', 148, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['electric-gypsy-la-guns', 'Electric Gypsy', 'L.A. Guns', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['babylon-faster-pussycat', 'Babylon', 'Faster Pussycat', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['poison-ivy-faster-pussycat', 'Poison Ivy', 'Faster Pussycat', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['someone-like-you-bang-tango', 'Someone Like You', 'Bang Tango', 'A major', 136, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['love-injection-bang-tango', 'Love Injection', 'Bang Tango', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['sportn-a-woody-dangerous-toys', "Sport'n a Woody", 'Dangerous Toys', 'E minor', 140, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['bones-in-the-gutter-dangerous-toys', 'Bones in the Gutter', 'Dangerous Toys', 'A minor', 132, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['when-will-it-rain-jackyl', 'When Will It Rain', 'Jackyl', 'D major', 124, 3, 'D2', 'REP80', 'STD_MIX', 'D A G A'],
  ['dirty-little-mind-jackyl', 'Dirty Little Mind', 'Jackyl', 'E minor', 136, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['cant-live-without-your-love-and-affection-nelson', "(Can't Live Without Your) Love and Affection", 'Nelson', 'G major', 126, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['after-the-rain-nelson', 'After the Rain', 'Nelson', 'A major', 132, 3, 'A1', 'REP80', 'STD_MIX', 'A E D A'],
  ['love-is-on-the-way-saigon-kick', 'Love Is on the Way', 'Saigon Kick', 'G major', 124, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-lizard-saigon-kick', 'The Lizard', 'Saigon Kick', 'D minor', 132, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['ill-never-let-you-go-steelheart', "I'll Never Let You Go", 'Steelheart', 'A minor', 112, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['shes-gone-steelheart', "She's Gone", 'Steelheart', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['high-enough-damn-yankees', 'High Enough', 'Damn Yankees', 'G major', 124, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['coming-of-age-damn-yankees', 'Coming of Age', 'Damn Yankees', 'E major', 132, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['caffeine-bomb-the-wildhearts', 'Caffeine Bomb', 'The Wildhearts', 'E major', 160, 4, 'E1', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['sick-of-being-sick-the-wildhearts', 'Sick of Being Sick', 'The Wildhearts', 'A major', 168, 4, 'A2', 'REP88', 'STD_MIX', 'A E D A'],

  // Doom and gothic metal
  ['solitude-candlemass', 'Solitude', 'Candlemass', 'E minor', 70, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bewitched-candlemass', 'Bewitched', 'Candlemass', 'D minor', 84, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['midnight-mountain-cathedral', 'Midnight Mountain', 'Cathedral', 'D minor', 116, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['ebony-tears-cathedral', 'Ebony Tears', 'Cathedral', 'E minor', 80, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-dreadful-hours-my-dying-bride', 'The Dreadful Hours', 'My Dying Bride', 'D minor', 64, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-cry-of-mankind-my-dying-bride', 'The Cry of Mankind', 'My Dying Bride', 'E minor', 66, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['gothic-paradise-lost', 'Gothic', 'Paradise Lost', 'D minor', 72, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['embers-fire-paradise-lost', 'Embers Fire', 'Paradise Lost', 'E minor', 84, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['my-twin-katatonia', 'My Twin', 'Katatonia', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-longest-year-katatonia', 'The Longest Year', 'Katatonia', 'E minor', 96, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['fragile-dreams-anathema', 'Fragile Dreams', 'Anathema', 'A minor', 96, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['untouchable-part-1-anathema', 'Untouchable, Part 1', 'Anathema', 'D minor', 84, 2, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['foreigner-pallbearer', 'Foreigner', 'Pallbearer', 'D minor', 84, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-legend-pallbearer', 'The Legend', 'Pallbearer', 'E minor', 72, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['our-raw-heart-yob', 'Our Raw Heart', 'YOB', 'E minor', 76, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-screen-yob', 'The Screen', 'YOB', 'D minor', 68, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-tempter-trouble', 'The Tempter', 'Trouble', 'E minor', 116, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['psalm-9-trouble', 'Psalm 9', 'Trouble', 'D minor', 132, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['born-too-late-saint-vitus', 'Born Too Late', 'Saint Vitus', 'D minor', 104, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['dying-inside-saint-vitus', 'Dying Inside', 'Saint Vitus', 'E minor', 100, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],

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

export const EXPANSION38_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION38_PATTERNS[pattern];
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

export const EXPANSION38_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
