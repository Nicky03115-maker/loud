// Catalog definitions for the 100 songs added in the fifty-ninth library
// expansion (song batch 57). Spread across five lanes, ten bands and two songs
// each: 2000s UK indie and post-Britpop; 70s prog and art rock; melodic
// hardcore and post-hardcore 2000s to 2010s; surf rock and instrumental guitar;
// and Australian and New Zealand rock. 16 bands are new to the library and 34 bands add deeper cuts. Every song was checked against
// the full library by title and artist before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chart has
// 11 sections.

import { EXPANSION58_PATTERNS } from './song-expansion58-defs.js';

// Reuse all shared 11-section shapes from the previous expansion.
export const EXPANSION59_PATTERNS = EXPANSION58_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // 2000s UK indie and post-Britpop
  ['the-fallen-franz-ferdinand', 'The Fallen', 'Franz Ferdinand', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['eleanor-put-your-boots-on-franz-ferdinand', 'Eleanor Put Your Boots On', 'Franz Ferdinand', 'G major', 126, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['time-for-heroes-the-libertines', 'Time for Heroes', 'The Libertines', 'G major', 152, 3, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['what-katie-did-the-libertines', 'What Katie Did', 'The Libertines', 'A major', 138, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['everyday-i-love-you-less-and-less-kaiser-chiefs', 'Everyday I Love You Less and Less', 'Kaiser Chiefs', 'A major', 152, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['never-miss-a-beat-kaiser-chiefs', 'Never Miss a Beat', 'Kaiser Chiefs', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['l-s-f-lost-souls-forever-kasabian', 'L.S.F. (Lost Souls Forever)', 'Kasabian', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['days-are-forgotten-kasabian', 'Days Are Forgotten', 'Kasabian', 'D minor', 126, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['this-modern-love-bloc-party', 'This Modern Love', 'Bloc Party', 'C major', 152, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['like-eating-glass-bloc-party', 'Like Eating Glass', 'Bloc Party', 'E minor', 160, 3, 'Em3', 'REP80', 'STD_MIX', 'Em G D A'],
  ['an-end-has-a-start-editors', 'An End Has a Start', 'Editors', 'E minor', 140, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['smokers-outside-the-hospital-doors-editors', 'Smokers Outside the Hospital Doors', 'Editors', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['brianstorm-arctic-monkeys', 'Brianstorm', 'Arctic Monkeys', 'D minor', 164, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-view-from-the-afternoon-arctic-monkeys', 'The View from the Afternoon', 'Arctic Monkeys', 'G major', 156, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['why-does-it-always-rain-on-me-travis', 'Why Does It Always Rain on Me?', 'Travis', 'G major', 116, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['turn-travis', 'Turn', 'Travis', 'D major', 104, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['one-day-like-this-elbow', 'One Day Like This', 'Elbow', 'C major', 112, 2, 'C2', 'REP80', 'STD_OPEN', 'C Am F G'],
  ['grounds-for-divorce-elbow', 'Grounds for Divorce', 'Elbow', 'D minor', 124, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['valerie-the-zutons', 'Valerie', 'The Zutons', 'C major', 136, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['why-wont-you-give-me-your-love-the-zutons', "Why Won't You Give Me Your Love?", 'The Zutons', 'G major', 132, 2, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],

  // 70s prog and art rock
  ['yours-is-no-disgrace-yes', 'Yours Is No Disgrace', 'Yes', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['heart-of-the-sunrise-yes', 'Heart of the Sunrise', 'Yes', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-lamb-lies-down-on-broadway-genesis', 'The Lamb Lies Down on Broadway', 'Genesis', 'G major', 124, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['dancing-with-the-moonlit-knight-genesis', 'Dancing with the Moonlit Knight', 'Genesis', 'C major', 96, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['thick-as-a-brick-jethro-tull', 'Thick as a Brick', 'Jethro Tull', 'D major', 112, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['songs-from-the-wood-jethro-tull', 'Songs from the Wood', 'Jethro Tull', 'G major', 108, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['the-court-of-the-crimson-king-king-crimson', 'The Court of the Crimson King', 'King Crimson', 'A minor', 84, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['frame-by-frame-king-crimson', 'Frame by Frame', 'King Crimson', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['the-analog-kid-rush', 'The Analog Kid', 'Rush', 'E minor', 144, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['distant-early-warning-rush', 'Distant Early Warning', 'Rush', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['us-and-them-pink-floyd', 'Us and Them', 'Pink Floyd', 'D major', 76, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['on-the-turning-away-pink-floyd', 'On the Turning Away', 'Pink Floyd', 'G major', 92, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['breakfast-in-america-supertramp', 'Breakfast in America', 'Supertramp', 'C major', 124, 3, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['goodbye-stranger-supertramp', 'Goodbye Stranger', 'Supertramp', 'A major', 116, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['turn-to-stone-electric-light-orchestra', 'Turn to Stone', 'Electric Light Orchestra', 'A major', 128, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['evil-woman-electric-light-orchestra', 'Evil Woman', 'Electric Light Orchestra', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['from-the-beginning-emerson-lake-and-palmer', 'From the Beginning', 'Emerson, Lake & Palmer', 'G major', 84, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['tarkus-emerson-lake-and-palmer', 'Tarkus', 'Emerson, Lake & Palmer', 'D minor', 108, 3, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['hocus-pocus-focus', 'Hocus Pocus', 'Focus', 'G major', 156, 3, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sylvia-focus', 'Sylvia', 'Focus', 'E minor', 128, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Melodic hardcore and post-hardcore 2000s to 2010s
  ['i-dont-wanna-be-an-asshole-anymore-the-menzingers', "I Don't Wanna Be an Asshole Anymore", 'The Menzingers', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['lookers-the-menzingers', 'Lookers', 'The Menzingers', 'A major', 148, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['numb-but-i-still-feel-it-title-fight', 'Numb, But I Still Feel It', 'Title Fight', 'E minor', 164, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['secret-society-title-fight', 'Secret Society', 'Title Fight', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-most-beautiful-bitter-fruit-la-dispute', 'The Most Beautiful Bitter Fruit', 'La Dispute', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['new-storms-for-older-lovers-la-dispute', 'New Storms for Older Lovers', 'La Dispute', 'D minor', 144, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['private-eye-alkaline-trio', 'Private Eye', 'Alkaline Trio', 'E minor', 156, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['this-could-be-love-alkaline-trio', 'This Could Be Love', 'Alkaline Trio', 'D minor', 172, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-violence-rise-against', 'The Violence', 'Rise Against', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['nowhere-generation-rise-against', 'Nowhere Generation', 'Rise Against', 'D major', 148, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['wayfarer-hot-water-music', 'Wayfarer', 'Hot Water Music', 'G major', 150, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['trusty-chords-hot-water-music', 'Trusty Chords', 'Hot Water Music', 'E minor', 156, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['infection-strike-anywhere', 'Infection', 'Strike Anywhere', 'D minor', 172, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['chorus-of-one-strike-anywhere', 'Chorus of One', 'Strike Anywhere', 'E minor', 168, 4, 'EmP3', 'REP80', 'STD_POWER', 'Em G D A'],
  ['the-rip-a-wilhelm-scream', 'The Rip', 'A Wilhelm Scream', 'E minor', 184, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['kill-the-switch-a-wilhelm-scream', 'Kill the Switch', 'A Wilhelm Scream', 'D minor', 176, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['palm-dreams-touche-amore', 'Palm Dreams', 'Touché Amoré', 'E minor', 160, 4, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['skyscraper-touche-amore', 'Skyscraper', 'Touché Amoré', 'D minor', 152, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dear-father-defeater', 'Dear Father', 'Defeater', 'D minor', 156, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['empty-glass-defeater', 'Empty Glass', 'Defeater', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],

  // Surf rock and instrumental guitar
  ['secret-agent-man-the-ventures', 'Secret Agent Man', 'The Ventures', 'E minor', 164, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['perfidia-the-ventures', 'Perfidia', 'The Ventures', 'C major', 112, 2, 'C1', 'REP80', 'STD_MIX', 'C G Am F'],
  ['frightened-city-the-shadows', 'Frightened City', 'The Shadows', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['wonderful-land-the-shadows', 'Wonderful Land', 'The Shadows', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['jack-the-ripper-link-wray', 'Jack the Ripper', 'Link Wray', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-swag-link-wray', 'The Swag', 'Link Wray', 'G major', 124, 2, 'G3', 'REP80', 'STD_MIX', 'G D Em C'],
  ['forty-miles-of-bad-road-duane-eddy', 'Forty Miles of Bad Road', 'Duane Eddy', 'A minor', 144, 3, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['because-theyre-young-duane-eddy', "Because They're Young", 'Duane Eddy', 'D major', 120, 2, 'D2', 'REP80', 'STD_OPEN', 'D A G'],
  ['point-panic-the-surfaris', 'Point Panic', 'The Surfaris', 'D minor', 156, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['scatter-shield-the-surfaris', 'Scatter Shield', 'The Surfaris', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['surf-city-jan-and-dean', 'Surf City', 'Jan and Dean', 'C major', 152, 3, 'C2', 'REP80', 'STD_MIX', 'C Am F G'],
  ['dead-mans-curve-jan-and-dean', "Dead Man's Curve", 'Jan and Dean', 'G major', 136, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['pipeline-the-chantays', 'Pipeline', 'The Chantays', 'E minor', 148, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['monsoon-the-chantays', 'Monsoon', 'The Chantays', 'D minor', 144, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['telstar-the-tornados', 'Telstar', 'The Tornados', 'A minor', 136, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['robot-the-tornados', 'Robot', 'The Tornados', 'E minor', 132, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['surf-beat-dick-dale', 'Surf Beat', 'Dick Dale', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['the-wedge-dick-dale', 'The Wedge', 'Dick Dale', 'D minor', 160, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['surfin-u-s-a-the-beach-boys', "Surfin' U.S.A.", 'The Beach Boys', 'A major', 160, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['fun-fun-fun-the-beach-boys', 'Fun, Fun, Fun', 'The Beach Boys', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],

  // Australian and New Zealand rock
  ['need-you-tonight-inxs', 'Need You Tonight', 'INXS', 'E minor', 108, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dont-change-inxs', "Don't Change", 'INXS', 'D major', 116, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['the-dead-heart-midnight-oil', 'The Dead Heart', 'Midnight Oil', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['forgotten-years-midnight-oil', 'Forgotten Years', 'Midnight Oil', 'D major', 132, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['lost-and-running-powderfinger', 'Lost and Running', 'Powderfinger', 'G major', 140, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['on-my-mind-powderfinger', 'On My Mind', 'Powderfinger', 'D major', 136, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['straight-lines-silverchair', 'Straight Lines', 'Silverchair', 'E minor', 132, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-greatest-view-silverchair', 'The Greatest View', 'Silverchair', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['west-end-riot-the-living-end', 'West End Riot', 'The Living End', 'E minor', 168, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['second-solution-the-living-end', 'Second Solution', 'The Living End', 'D major', 156, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['white-unicorn-wolfmother', 'White Unicorn', 'Wolfmother', 'D minor', 148, 4, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['minds-eye-wolfmother', "Mind's Eye", 'Wolfmother', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['let-it-happen-tame-impala', 'Let It Happen', 'Tame Impala', 'G major', 124, 3, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['borderline-tame-impala', 'Borderline', 'Tame Impala', 'D minor', 104, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dont-dream-its-over-crowded-house', "Don't Dream It's Over", 'Crowded House', 'G major', 104, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['weather-with-you-crowded-house', 'Weather with You', 'Crowded House', 'A major', 120, 2, 'A2', 'REP80', 'STD_MIX', 'A D E A'],
  ['pleasure-and-pain-divinyls', 'Pleasure and Pain', 'Divinyls', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['boys-in-town-divinyls', 'Boys in Town', 'Divinyls', 'D major', 144, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['moneytalks-ac-dc', 'Moneytalks', 'AC/DC', 'E major', 124, 3, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['twos-up-ac-dc', "Two's Up", 'AC/DC', 'A major', 136, 3, 'A2', 'REP80', 'STD_MIX', 'A D E A'],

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

export const EXPANSION59_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION59_PATTERNS[pattern];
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

export const EXPANSION59_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
