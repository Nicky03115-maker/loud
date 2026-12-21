// Catalog definitions for the 100 songs added in the hundred-and-thirty-ninth
// library expansion (song batch 137). Spread across five lanes:
// Turkish rock (20 songs, 10 bands); Greek rock (20 songs, 10 bands);
// Serbian rock (20 songs, 10 bands); Slovenian rock (20 songs, 10 bands);
// and Bosnian and Herzegovinian rock (20 songs, 10 bands). All 50 acts are new
// to the library. Every act and song title was checked against the full library
// before it was added. Song pages are normal library entries. Chords only. No
// lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Every chord is already in the chord library with an Easy
// fingering. Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

const BAND_LANES = [
  // Turkish rock
  ["TR", [
    ["3 Hürel", ["Ve Ölüm", "Madalyonun Ters Yüzü"]],
    ["MFÖ", ["Ele Güne Karşı", "Buselik Makamına"]],
    ["Kurban", ["Yobaz", "Nafile"]],
    ["Athena", ["Holigan", "Kafama Göre"]],
    ["Yüksek Sadakat", ["Belki Üstümüzden Bir Kuş Geçer", "Kafile"]],
    ["Bulutsuzluk Özlemi", ["Sözlerimi Geri Alamam", "Tepedeki Çimenlik"]],
    ["Hardal", ["Bir Yağmur Masalı", "Nasıl? Ne Zaman?"]],
    ["Çilekeş", ["Kendimden Geriye", "Siyah"]],
    ["Adamlar", ["Koca Yaşlı Şişko Dünya", "Rüyalarda Buruşmuşum"]],
    ["Mavi Sakal", ["İki Yol", "Kan Kokusu"]],
  ]],
  // Greek rock
  ["GR", [
    ["Nightstalker", ["Dead Rock Commandos", "Children of the Sun"]],
    ["Panx Romana", ["Diakopes sta khaki", "Kratos Kleiston"]],
    ["Ypogeia Revmata", ["M' aresei na mi leo polla", "Andreikela"]],
    ["Xylina Spathia", ["Liomeno pagoto", "O vasilias tis skonis"]],
    ["Naxatras", ["Sun Is Burning", "Waves"]],
    ["Acid Mammoth", ["Jack the Riffer", "Under Acid Hoof"]],
    ["Diafana Krina", ["Meres Argias", "Egine i apoleia synitheia mas"]],
    ["Universe217", ["Undone", "Counting Hours"]],
    ["Puta Volcano", ["Dune", "Bird"]],
    ["Magic De Spell", ["Poor Johnny's Lonely Blues", "Sweating All Over"]],
  ]],
  // Serbian rock
  ["RS", [
    ["Šarlo Akrobata", ["Ona se budi", "Niko kao ja"]],
    ["Disciplina Kičme", ["Nemoj", "Dečija pesma"]],
    ["Pekinška Patka", ["Bolje da nosim kratku kosu", "Bila je tako lijepa"]],
    ["Smak", ["Crna dama", "Ulazak u harem"]],
    ["YU Grupa", ["Crni leptir", "Čudna šuma"]],
    ["Galija", ["Avanturista", "Letnja pesma"]],
    ["Piloti", ["Ne veruj u idole", "Nina"]],
    ["Block Out", ["Sanjaj me", "Kiša"]],
    ["Goblini", ["Cipjonka", "Za Lorenu"]],
    ["Obojeni Program", ["Da li smo naučili živeti u kapsuli", "Svi mi nekom trebamo"]],
  ]],
  // Slovenian rock
  ["SI", [
    ["Pankrti", ["Lublana je bulana", "Totalna revolucija"]],
    ["Niet", ["Lep dan za smrt", "Depresija"]],
    ["Buldožer", ["Novo vrijeme", "Žene i muškarci"]],
    ["Lačni Franz", ["Praslovan", "Ne mi dihat za ovratnik"]],
    ["Šank Rock", ["Pridite na žur", "Moj nočni blues"]],
    ["Tožibabe", ["Dežuje", "Ti"]],
    ["Hellcats", ["Mačke pekla", "Vladar noči"]],
    ["Res Nullius", ["Rojen l. 72", "Zdravo je biti divji"]],
    ["MRFY", ["Klic", "Umru zate"]],
    ["Koala Voice", ["Ker tu je vse tako lepo", "Vukovi"]],
  ]],
  // Bosnian and Herzegovinian rock
  ["BA", [
    ["Bezbeli Apstraklije", ["Rekla kazala", "Fukara"]],
    ["Bolero", ["Galebovi", "Dajana"]],
    ["Generacija bez kompasa", ["Kad poželiš", "Rulja"]],
    ["Divan", ["Kad padne noć", "Zbog mojih suza"]],
    ["Protest", ["Hit mjeseca", "Boško Buha"]],
    ["Punkart", ["Ja sam prevaren", "Meni je dosta"]],
    ["Regina", ["Spavaj", "Ne pitaj me"]],
    ["Urban Instinkt", ["Ustani i kreni", "Daj joj keš"]],
    ["Ženevski dekret", ["Zapadno od pakla", "Grad bez svjetlosti"]],
    ["Bombarder", ["Glasnik smrti", "Speed Metal Manijak"]],
  ]],
];

// Each lane has fresh acts. Every act has two fresh songs.
// Turkish, Greek, Serbian, Slovenian and Bosnian and Herzegovinian rock.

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

export const EXPANSION139_PATTERNS = {
  ...LANE_PATTERNS.TR,
  ...LANE_PATTERNS.GR,
  ...LANE_PATTERNS.RS,
  ...LANE_PATTERNS.SI,
  ...LANE_PATTERNS.BA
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
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const ROWS = [];
BAND_LANES.forEach(([code, bands]) => {
  bands.forEach(([artist, entries], bandIndex) => {
    const pair = PATTERN_KINDS[bandIndex % PATTERN_KINDS.length];
    entries.forEach((entry, titleIndex) => {
      const [title, customSlug] = Array.isArray(entry) ? entry : [entry, ''];
      const kind = pair[titleIndex];
      const info = SONG_INFO[kind];
      const slug = customSlug || slugify(title);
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

export const EXPANSION139_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION139_PATTERNS[pattern];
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

export const EXPANSION139_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
