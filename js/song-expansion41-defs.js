// Catalog definitions for the 100 songs added in the forty-first library
// expansion (song batch 39). Spread across five lanes, ten bands and two songs
// each: blues and early rock and roll legends; 2000s-2010s pop rock radio;
// 90s indie and alternative rock; emo and post-hardcore; and Japanese rock and
// metal. 49 bands are new to the library, including
// Albert King, Freddie King, T-Bone Walker, Robert Johnson, Elmore James, Lightnin' Hopkins, Willie Dixon, Fats Domino, Carl Perkins, The Fray, Snow Patrol, Keane, Coldplay, Train, The Script, OneRepublic, X Ambassadors, AWOLNATION, Walk the Moon, The Breeders, Belly, Throwing Muses, Babes in Toyland, The Lemonheads, Superchunk, Archers of Loaf, Modest Mouse, Tad, Green River, At the Drive-In, Glassjaw, Finch, Chiodos, Alexisonfire, Senses Fail, From First to Last, Dance Gavin Dance, La Dispute, Touché Amoré, X Japan, B'z, L'Arc-en-Ciel, Dir en grey, Luna Sea, the GazettE, ONE OK ROCK, Babymetal, Crossfaith, SiM.
// Every song was checked against the full library by title and artist before it
// was added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chart has 11 sections.

import { EXPANSION40_PATTERNS } from './song-expansion40-defs.js';

// Keep all shared 11-section shapes and add six simple blues and rock-and-roll
// shapes in E, A, G, D, A minor and E minor that use open chords where possible.
export const EXPANSION41_PATTERNS = {
  ...EXPANSION40_PATTERNS,
  BluesE: { i: 'E A B7 E', v: 'E A B7 A', p: 'E A E A', c: 'B7 A E E', b: 'A A E E', so: 'E A B7 E', o: 'E A E E' },
  BluesA: { i: 'A D E A', v: 'A D E D', p: 'A D A D', c: 'E D A A', b: 'D D A A', so: 'A D E A', o: 'A D A A' },
  BluesG: { i: 'G C D G', v: 'G C D C', p: 'G C G C', c: 'D C G G', b: 'C C G G', so: 'G C D G', o: 'G C G G' },
  BluesD: { i: 'D G A D', v: 'D G A G', p: 'D G D G', c: 'A G D D', b: 'G G D D', so: 'D G A D', o: 'D G D D' },
  BluesAm: { i: 'Am Dm Am Am', v: 'Am Dm Am Am', p: 'Dm Dm Am Am', c: 'E E Am Am', b: 'Dm Am E E', so: 'Am Dm Am Am', o: 'Am Dm Am Am' },
  BluesEm: { i: 'Em Am B7 Em', v: 'Em Am B7 Em', p: 'Am Am Em Em', c: 'B7 B7 Em Em', b: 'Am Em B7 B7', so: 'Em Am B7 Em', o: 'Em Am Em Em' },
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Blues and early rock and roll legends
  ['born-under-a-bad-sign-albert-king', 'Born Under a Bad Sign', 'Albert King', 'A minor', 104, 2, 'BluesAm', 'REP80', 'STD_OPEN', 'Am Dm E'],
  ['crosscut-saw-albert-king', 'Crosscut Saw', 'Albert King', 'E major', 112, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7'],
  ['hide-away-freddie-king', 'Hide Away', 'Freddie King', 'E major', 120, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7'],
  ['going-down-freddie-king', 'Going Down', 'Freddie King', 'E major', 116, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7'],
  ['call-it-stormy-monday-t-bone-walker', 'Call It Stormy Monday', 'T-Bone Walker', 'G major', 80, 1, 'BluesG', 'REP80', 'STD_OPEN', 'G C D'],
  ['t-bone-shuffle-t-bone-walker', 'T-Bone Shuffle', 'T-Bone Walker', 'A major', 104, 2, 'BluesA', 'REP80', 'STD_OPEN', 'A D E'],
  ['cross-road-blues-robert-johnson', 'Cross Road Blues', 'Robert Johnson', 'E major', 96, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7'],
  ['sweet-home-chicago-robert-johnson', 'Sweet Home Chicago', 'Robert Johnson', 'A major', 112, 2, 'BluesA', 'REP80', 'STD_OPEN', 'A D E'],
  ['dust-my-broom-elmore-james', 'Dust My Broom', 'Elmore James', 'D major', 108, 2, 'BluesD', 'REP80', 'STD_OPEN', 'D G A'],
  ['the-sky-is-crying-elmore-james', 'The Sky Is Crying', 'Elmore James', 'E major', 72, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7'],
  ['mojo-hand-lightnin-hopkins', 'Mojo Hand', "Lightnin' Hopkins", 'E major', 88, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7'],
  ['shotgun-blues-lightnin-hopkins', 'Shotgun Blues', "Lightnin' Hopkins", 'A major', 92, 2, 'BluesA', 'REP80', 'STD_OPEN', 'A D E'],
  ['i-just-want-to-make-love-to-you-willie-dixon', 'I Just Want to Make Love to You', 'Willie Dixon', 'A major', 100, 2, 'BluesA', 'REP80', 'STD_OPEN', 'A D E'],
  ['my-babe-willie-dixon', 'My Babe', 'Willie Dixon', 'G major', 110, 2, 'BluesG', 'REP80', 'STD_OPEN', 'G C D'],
  ['blueberry-hill-fats-domino', 'Blueberry Hill', 'Fats Domino', 'G major', 86, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['aint-that-a-shame-fats-domino', "Ain't That a Shame", 'Fats Domino', 'A major', 124, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['blue-suede-shoes-carl-perkins', 'Blue Suede Shoes', 'Carl Perkins', 'A major', 148, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['honey-dont-carl-perkins', "Honey Don't", 'Carl Perkins', 'E major', 152, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7'],
  ['before-you-accuse-me-bo-diddley', 'Before You Accuse Me', 'Bo Diddley', 'E major', 128, 2, 'BluesE', 'REP80', 'STD_OPEN', 'E A B7'],
  ['road-runner-bo-diddley', 'Road Runner', 'Bo Diddley', 'E major', 136, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7'],

  // 2000s-2010s pop rock radio
  ['over-my-head-cable-car-the-fray', 'Over My Head (Cable Car)', 'The Fray', 'D major', 120, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['how-to-save-a-life-the-fray', 'How to Save a Life', 'The Fray', 'D major', 120, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['chasing-cars-snow-patrol', 'Chasing Cars', 'Snow Patrol', 'A major', 104, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['chocolate-snow-patrol', 'Chocolate', 'Snow Patrol', 'D major', 132, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['somewhere-only-we-know-keane', 'Somewhere Only We Know', 'Keane', 'A major', 87, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['everybodys-changing-keane', "Everybody's Changing", 'Keane', 'G major', 116, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['yellow-coldplay', 'Yellow', 'Coldplay', 'G major', 88, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['fix-you-coldplay', 'Fix You', 'Coldplay', 'C major', 138, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['drops-of-jupiter-tell-me-train', 'Drops of Jupiter (Tell Me)', 'Train', 'D major', 100, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['hey-soul-sister-train', 'Hey, Soul Sister', 'Train', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-man-who-cant-be-moved-the-script', "The Man Who Can't Be Moved", 'The Script', 'C major', 100, 2, 'C1', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['breakeven-the-script', 'Breakeven', 'The Script', 'D major', 94, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['stop-and-stare-onerepublic', 'Stop and Stare', 'OneRepublic', 'D major', 126, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['counting-stars-onerepublic', 'Counting Stars', 'OneRepublic', 'D major', 122, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['renegades-x-ambassadors', 'Renegades', 'X Ambassadors', 'E minor', 100, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['unsteady-x-ambassadors', 'Unsteady', 'X Ambassadors', 'A minor', 116, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['sail-awolnation', 'Sail', 'AWOLNATION', 'A minor', 128, 3, 'Am2', 'REP80', 'STD_MIX', 'Am F C G'],
  ['not-your-fault-awolnation', 'Not Your Fault', 'AWOLNATION', 'D minor', 126, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['shut-up-and-dance-walk-the-moon', 'Shut Up and Dance', 'Walk the Moon', 'G major', 128, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['anna-sun-walk-the-moon', 'Anna Sun', 'Walk the Moon', 'D major', 140, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],

  // 90s indie and alternative rock
  ['cannonball-the-breeders', 'Cannonball', 'The Breeders', 'D major', 116, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['divine-hammer-the-breeders', 'Divine Hammer', 'The Breeders', 'G major', 124, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['feed-the-tree-belly', 'Feed the Tree', 'Belly', 'A major', 124, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['gepetto-belly', 'Gepetto', 'Belly', 'D major', 130, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['not-too-soon-throwing-muses', 'Not Too Soon', 'Throwing Muses', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bright-yellow-gun-throwing-muses', 'Bright Yellow Gun', 'Throwing Muses', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bruise-violet-babes-in-toyland', 'Bruise Violet', 'Babes in Toyland', 'D minor', 140, 3, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['sweet-69-babes-in-toyland', "Sweet '69", 'Babes in Toyland', 'A minor', 160, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['into-your-arms-the-lemonheads', 'Into Your Arms', 'The Lemonheads', 'G major', 126, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['its-a-shame-about-ray-the-lemonheads', "It's a Shame About Ray", 'The Lemonheads', 'D major', 148, 2, 'D1', 'REP80', 'STD_OPEN', 'D A G'],
  ['driveway-to-driveway-superchunk', 'Driveway to Driveway', 'Superchunk', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['throwing-things-superchunk', 'Throwing Things', 'Superchunk', 'G major', 160, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['web-in-front-archers-of-loaf', 'Web in Front', 'Archers of Loaf', 'E minor', 150, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['harnessed-in-slums-archers-of-loaf', 'Harnessed in Slums', 'Archers of Loaf', 'D major', 156, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['float-on-modest-mouse', 'Float On', 'Modest Mouse', 'A major', 116, 2, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['dashboard-modest-mouse', 'Dashboard', 'Modest Mouse', 'G major', 136, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['wood-goblins-tad', 'Wood Goblins', 'Tad', 'E minor', 144, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['jinx-tad', 'Jinx', 'Tad', 'A minor', 152, 3, 'AmP', 'REP80', 'STD_POWER', 'Am F C G'],
  ['swallow-my-pride-green-river', 'Swallow My Pride', 'Green River', 'G major', 132, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['come-on-down-green-river', 'Come On Down', 'Green River', 'E minor', 148, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],

  // Emo and post-hardcore
  ['one-armed-scissor-at-the-drive-in', 'One Armed Scissor', 'At the Drive-In', 'D minor', 130, 4, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['invalid-litter-dept-at-the-drive-in', 'Invalid Litter Dept.', 'At the Drive-In', 'E minor', 140, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['siberian-kiss-glassjaw', 'Siberian Kiss', 'Glassjaw', 'D minor', 144, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['ape-dos-mil-glassjaw', 'Ape Dos Mil', 'Glassjaw', 'E minor', 126, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['what-it-is-to-burn-finch', 'What It Is to Burn', 'Finch', 'E minor', 156, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['letters-to-you-finch', 'Letters to You', 'Finch', 'D major', 138, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['baby-you-wouldnt-last-a-minute-on-the-creek-chiodos', "Baby, You Wouldn't Last a Minute on the Creek", 'Chiodos', 'D minor', 168, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['all-nereids-beware-chiodos', 'All Nereids Beware', 'Chiodos', 'A minor', 160, 4, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],
  ['the-northern-alexisonfire', 'The Northern', 'Alexisonfire', 'E minor', 150, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['this-could-be-anywhere-in-the-world-alexisonfire', 'This Could Be Anywhere in the World', 'Alexisonfire', 'D minor', 152, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['buried-a-lie-senses-fail', 'Buried a Lie', 'Senses Fail', 'A minor', 150, 3, 'AmP', 'REP80', 'STD_POWER', 'Am F C G'],
  ['cant-be-saved-senses-fail', "Can't Be Saved", 'Senses Fail', 'E minor', 164, 4, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['note-to-self-from-first-to-last', 'Note to Self', 'From First to Last', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-latest-plague-from-first-to-last', 'The Latest Plague', 'From First to Last', 'D minor', 172, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['we-own-the-night-dance-gavin-dance', 'We Own the Night', 'Dance Gavin Dance', 'E minor', 138, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['chucky-vs-the-giant-tortoise-dance-gavin-dance', 'Chucky vs. The Giant Tortoise', 'Dance Gavin Dance', 'D minor', 142, 4, 'DmP', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['king-park-la-dispute', 'King Park', 'La Dispute', 'E minor', 112, 3, 'EmP', 'REP80', 'STD_POWER', 'Em G D A'],
  ['such-small-hands-la-dispute', 'Such Small Hands', 'La Dispute', 'D minor', 92, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['home-away-from-here-touche-amore', 'Home Away from Here', 'Touché Amoré', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['flowers-and-you-touche-amore', 'Flowers and You', 'Touché Amoré', 'A minor', 148, 3, 'AmP2', 'REP80', 'STD_POWER', 'Am F C G'],

  // Japanese rock and metal
  ['kurenai-x-japan', 'Kurenai', 'X Japan', 'E minor', 156, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['endless-rain-x-japan', 'Endless Rain', 'X Japan', 'A minor', 78, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['ultra-soul-bz', 'Ultra Soul', "B'z", 'E major', 160, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7'],
  ['love-phantom-bz', 'Love Phantom', "B'z", 'D minor', 124, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['honey-larc-en-ciel', 'Honey', "L'Arc-en-Ciel", 'A major', 152, 3, 'A1', 'REP80', 'STD_MIX', 'A D E'],
  ['ready-steady-go-larc-en-ciel', 'Ready Steady Go', "L'Arc-en-Ciel", 'E minor', 152, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-final-dir-en-grey', 'The Final', 'Dir en grey', 'D minor', 104, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['obscure-dir-en-grey', 'Obscure', 'Dir en grey', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['rosier-luna-sea', 'Rosier', 'Luna Sea', 'D major', 128, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['i-for-you-luna-sea', 'I for You', 'Luna Sea', 'G major', 96, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['filth-in-the-beauty-the-gazette', 'Filth in the Beauty', 'the GazettE', 'D minor', 168, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['shiver-the-gazette', 'Shiver', 'the GazettE', 'E minor', 150, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-beginning-one-ok-rock', 'The Beginning', 'ONE OK ROCK', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['wherever-you-are-one-ok-rock', 'Wherever You Are', 'ONE OK ROCK', 'G major', 98, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['gimme-chocolate-babymetal', 'Gimme Chocolate!!', 'Babymetal', 'D minor', 178, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['karate-babymetal', 'Karate', 'Babymetal', 'E minor', 186, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['monolith-crossfaith', 'Monolith', 'Crossfaith', 'D minor', 150, 4, 'DmP3', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['omen-crossfaith', 'Omen', 'Crossfaith', 'E minor', 168, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-rumbling-sim', 'The Rumbling', 'SiM', 'E minor', 180, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['gunshot-sim', 'Gunshot', 'SiM', 'D minor', 164, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],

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

export const EXPANSION41_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION41_PATTERNS[pattern];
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

export const EXPANSION41_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
