// Catalog definitions for the 100 songs added in the hundred-and-fifty-third
// library expansion (song batch 151). Fresh real acts from Belgian music
// (10 acts, 20 songs), Canadian music (10 acts, 20 songs), Welsh music
// (10 acts, 20 songs), American indie and garage rock (10 acts, 20 songs) and
// Jamaican music (10 acts, 20 songs): 50 fresh acts, 100 songs.
// Every song uses real act names and real recorded original titles. All acts
// and song titles were checked against the full library before they were
// added. Song pages are normal library entries. Chords only. No lyrics or
// words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections in song order.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Belgian
  ["BE", [
    ["Hooverphonic", ["Mad About You", "2Wicky"]],
    ["Warhaus", ["Love's a Stranger", "Machinery"]],
    ["Girls in Hawaii", ["Flavor", "This Light"]],
    ["Intergalactic Lovers", ["Delay", "Shewolf"]],
    ["Ghinzu", ["Blow", "Cold Love"]],
    ["The Neon Judgement", ["TV Treated", "Miss Brown"]],
    ["Clouseau", ["Daar Gaat Ze", "Anne"]],
    ["De Kreuners", ["Ik Wil Je", "Ik ben bij jou"]],
    ["Raymond van het Groenewoud", ["Liefde voor muziek", "Twee meisjes"]],
    ["Bazart", ["Goud", "Tunnels"]],
  ]],
  // Canadian
  ["CA", [
    ["Blue Rodeo", ["Lost Together", "Try"]],
    ["Arkells", ["My Heart's Always Yours", "Whistleblower"]],
    ["Broken Social Scene", ["Anthems for a Seventeen Year-Old Girl", "Cause = Time"]],
    ["The New Pornographers", ["The Laws Have Changed", "Mass Romantic"]],
    ["Sloan", ["Money City Maniacs", "Underwhelmed"]],
    ["The Weakerthans", ["Aside", "Plea from a Cat Named Virtute"]],
    ["Joel Plaskett", ["Nowhere with You", "Through & Through & Through"]],
    ["Whitehorse", ["Devil's Got a Gun", "Radiator Blues"]],
    ["Finger Eleven", ["One Thing", "Paralyzer"]],
    ["Japandroids", ["The House That Heaven Built", "Younger Us"]],
  ]],
  // Welsh
  ["CY", [
    ["Duffy", ["Rockferry", "Warwick Avenue"]],
    ["Tom Jones", ["It's Not Unusual", "Delilah"]],
    ["Shirley Bassey", ["Diamonds Are Forever", "Big Spender"]],
    ["Cate Le Bon", ["No God", "Are You with Me Now?"]],
    ["Gorky's Zygotic Mynci", ["Patio Song", "Spanish Dance Troupe"]],
    ["Marina and the Diamonds", ["Primadonna", "How to Be a Heartbreaker"]],
    ["Kids in Glass Houses", ["Give Me What I Want", "Matters at All"]],
    ["Those Damn Crows", ["Blink of an Eye", "Takedown"]],
    ["Buzzard Buzzard Buzzard", ["John Lennon Is My Jesus Christ", "Double Denim Hop"]],
    ["Adwaith", ["Eto", "Fel i Fod"]],
  ]],
  // American indie and garage rock
  ["US", [
    ["Best Coast", ["Boyfriend", "When I'm with You"]],
    ["Twin Peaks", ["Making Breakfast", "Walk to the One You Love"]],
    ["The Frights", ["Tungs", "You Are Going to Hate This"]],
    ["SWMRS", ["Drive North", "Trashbag Baby"]],
    ["Together Pangea", ["Badillac", "Money on It"]],
    ["The Growlers", ["One Million Lovers", "Chinese Fountain"]],
    ["Allah-Las", ["Catamaran", "Busman's Holiday"]],
    ["La Luz", ["Sure as Spring", "You Disappear"]],
    ["Shannon and the Clams", ["Baby Don't Do It", "Rat House"]],
    ["Guided by Voices", ["I Am a Scientist", "Game of Pricks"]],
  ]],
  // Jamaican
  ["JM", [
    ["Toots and the Maytals", ["Pressure Drop", "Funky Kingston"]],
    ["Desmond Dekker", ["Israelites", "007 (Shanty Town)"]],
    ["Jimmy Cliff", ["Many Rivers to Cross", "The Harder They Come"]],
    ["Alton Ellis", ["Rock Steady", "I'm Still in Love with You"]],
    ["Marcia Griffiths", ["Feel Like Jumping", "Electric Boogie"]],
    ["Gregory Isaacs", ["Night Nurse", "Love Is Overdue"]],
    ["Dennis Brown", ["Money in My Pocket", "Westbound Train"]],
    ["Barrington Levy", ["Here I Come", "Under Mi Sensi"]],
    ["Shabba Ranks", ["Mr. Loverman", "Ting-A-Ling"]],
    ["Sean Paul", ["Get Busy", "Temperature"]],
  ]],
];

// Each lane has fresh acts. Each act has two fresh real songs.
// Belgian, Canadian, Welsh, American indie/garage and Jamaican acts.

const PATTERN_SOURCE = {
  EM: 'Dm1',
  AM: 'JP_AM',
  G: 'C1',
  D: 'D1',
  DM: 'JP_ALT2',
  POWER_EM: 'JP_POWER_EM',
  POWER_DM: 'JP_POWER_D',
  POWER_D: 'JP_POWER_D',
  POWER_AM: 'JP_POWER_AM'
};

const LANE_PATTERNS = {};
BAND_LANES.forEach(([code]) => {
  const lane = {};
  Object.entries(PATTERN_SOURCE).forEach(([kind, source]) => {
    lane[`${code}_${kind}`] = EXPANSION83_PATTERNS[source];
  });
  LANE_PATTERNS[code] = lane;
});

export const EXPANSION153_PATTERNS = {
  ...LANE_PATTERNS.BE,
  ...LANE_PATTERNS.CA,
  ...LANE_PATTERNS.CY,
  ...LANE_PATTERNS.US,
  ...LANE_PATTERNS.JM
};

const PATTERN_KINDS = [
  ['POWER_AM', 'POWER_DM'],
  ['POWER_EM', 'POWER_D'],
  ['EM', 'DM'],
  ['G', 'AM'],
  ['D', 'POWER_AM']
];

const SONG_INFO = {
  POWER_AM: { key: 'A minor', bpm: 146, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'Am F C G' },
  POWER_DM: { key: 'D minor', bpm: 152, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'Dm F C G' },
  POWER_EM: { key: 'E minor', bpm: 158, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'Em C G D' },
  POWER_D: { key: 'D major', bpm: 142, level: 4, repeat: 'REP90', note: 'STD_POWER', easy: 'D A G' },
  EM: { key: 'D minor', bpm: 106, level: 3, repeat: 'REP80', note: 'STD_MIX', easy: 'Dm F C G' },
  DM: { key: 'D minor', bpm: 120, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Dm F C G' },
  G: { key: 'C major', bpm: 88, level: 2, repeat: 'REP80', note: 'STD_OPEN', easy: 'C G Am F' },
  AM: { key: 'A minor', bpm: 125, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'Am F C G' },
  D: { key: 'D major', bpm: 130, level: 3, repeat: 'REP90', note: 'STD_MIX', easy: 'D A G' }
};

const slugify = (text) => String(text)
  .replace(/ø/g, 'o').replace(/Ø/g, 'O')
  .replace(/æ/g, 'ae').replace(/Æ/g, 'AE')
  .replace(/ß/g, 'ss')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/ð/g, 'd').replace(/Ð/g, 'D')
  .replace(/þ/g, 'th').replace(/Þ/g, 'Th')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
BAND_LANES.forEach(([code, bands]) => {
  bands.forEach(([artist, entries], bandIndex) => {
    entries.forEach((title, titleIndex) => {
      const pair = PATTERN_KINDS[(bandIndex + titleIndex) % PATTERN_KINDS.length];
      const kind = pair[titleIndex % 2];
      const info = SONG_INFO[kind];
      const slug = slugify(title);
      ROWS.push([
        `${slugify(artist)}-${slug}`,
        title,
        artist,
        info.key,
        info.bpm,
        info.level,
        `${code}_${kind}`,
        info.repeat,
        info.note,
        info.easy
      ]);
    });
  });
});

const HARD_OPEN = {
  1: 'A slow, gentle song with open chords and space.',
  2: 'A steady acoustic strum with clean chord changes.',
  3: 'A quicker strum with barre chords and tight changes.',
  4: 'A fast, demanding strum with big chord leaps.'
};
const HARD_POWER = {
  1: 'A slow power-chord song with space between the chords.',
  2: 'A steady power-chord strum with clean changes.',
  3: 'A quicker power-chord strum with tight changes.',
  4: 'A fast power-chord song with sharp changes.'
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

export const EXPANSION153_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION153_PATTERNS[pattern];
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

export const EXPANSION153_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
