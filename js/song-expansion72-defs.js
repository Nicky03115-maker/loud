// Catalog definitions for the 100 songs added in the seventy-second library
// expansion (song batch 70). Spread across five lanes: Norwegian rock and
// metal (20 songs, 10 bands); 2010s emo revival and indie emo (20 songs, 10
// bands); Argentine and Chilean rock (20 songs, 10 bands); NWOBHM and 1980s
// British heavy metal (20 songs, 10 bands); and 2010s-2020s country and
// country rock (20 songs, 10 bands). All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION71_PATTERNS } from './song-expansion71-defs.js';

// Norwegian rock and metal. Open rock chords and heavy power riffs.
const NOR_PATTERNS = {
  NOR_E: {
    i: 'E B C#m A',
    v: 'E B C#m A',
    p: 'C#m A B B',
    c: 'E B C#m A',
    b: 'A C#m B E',
    so: 'E B C#m A',
    o: 'E B E E'
  },
  NOR_A: {
    i: 'A E F#m D',
    v: 'A E F#m D',
    p: 'D E F#m E',
    c: 'A E D E',
    b: 'F#m D A E',
    so: 'A E F#m D',
    o: 'A E A A'
  },
  NOR_D: {
    i: 'D A Bm G',
    v: 'D A Bm G',
    p: 'G A Bm Bm',
    c: 'D A G A',
    b: 'Bm G D A',
    so: 'D A Bm G',
    o: 'D A D D'
  },
  NOR_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  NOR_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  NOR_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  NOR_DM: {
    i: 'Dm Bb F C',
    v: 'Dm Bb F C',
    p: 'Bb C Dm Dm',
    c: 'Dm F C Bb',
    b: 'Bb F C Dm',
    so: 'Dm Bb F C',
    o: 'Dm C Dm Dm'
  },
  NOR_POWER_EM: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  NOR_POWER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  }
};

// 2010s emo revival and indie emo. Bright open chords and tight minor turns.
const EMO_PATTERNS = {
  EMO_E: {
    i: 'E B C#m A',
    v: 'E B C#m A',
    p: 'C#m A B B',
    c: 'E B C#m A',
    b: 'A C#m B E',
    so: 'E B C#m A',
    o: 'E B E E'
  },
  EMO_A: {
    i: 'A E F#m D',
    v: 'A E F#m D',
    p: 'D E F#m E',
    c: 'A E D E',
    b: 'F#m D A E',
    so: 'A E F#m D',
    o: 'A E A A'
  },
  EMO_D: {
    i: 'D A Bm G',
    v: 'D A Bm G',
    p: 'G A Bm Bm',
    c: 'D A G A',
    b: 'Bm G D A',
    so: 'D A Bm G',
    o: 'D A D D'
  },
  EMO_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  EMO_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  EMO_C: {
    i: 'C G Am F',
    v: 'C G Am F',
    p: 'Dm Am F G',
    c: 'C G Am F',
    b: 'Am F C G',
    so: 'C G Am F',
    o: 'C G F C'
  },
  EMO_BM: {
    i: 'Bm G D A',
    v: 'Bm G D A',
    p: 'G A Bm Bm',
    c: 'D A Bm G',
    b: 'G D A Bm',
    so: 'Bm G D A',
    o: 'Bm A Bm Bm'
  }
};

// Argentine and Chilean rock. Open acoustic shapes and bright rock changes.
const ARG_PATTERNS = {
  ARG_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D C Em',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  ARG_D: {
    i: 'D A Bm G',
    v: 'D A Bm G',
    p: 'G A Bm Bm',
    c: 'D A G A',
    b: 'Bm G D A',
    so: 'D A Bm G',
    o: 'D A D D'
  },
  ARG_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  },
  ARG_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  },
  ARG_DM: {
    i: 'Dm Bb F C',
    v: 'Dm Bb F C',
    p: 'Bb C Dm Dm',
    c: 'Dm F C Bb',
    b: 'Bb F C Dm',
    so: 'Dm Bb F C',
    o: 'Dm C Dm Dm'
  }
};

// NWOBHM and 1980s British heavy metal. Driving open-chord riffs and power chords.
const NW_PATTERNS = {
  NW_E: {
    i: 'E D A E',
    v: 'E D A B',
    p: 'A B E E',
    c: 'E D A B',
    b: 'A G E E',
    so: 'E D A E',
    o: 'E E D E'
  },
  NW_EM: {
    i: 'Em D C B7',
    v: 'Em D C B7',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'D C G Em',
    so: 'Em D C B7',
    o: 'Em D Em Em'
  },
  NW_D: {
    i: 'D C G D',
    v: 'D C G A',
    p: 'G A D D',
    c: 'D C G A',
    b: 'G F C D',
    so: 'D C G D',
    o: 'D D C D'
  },
  NW_AM: {
    i: 'Am G F E',
    v: 'Am G F E',
    p: 'F G Am Am',
    c: 'Am C G D',
    b: 'Dm Am F E',
    so: 'Am G F E',
    o: 'Am E Am Am'
  }
};

// 2010s-2020s country and country rock. Clean open chords with simple strums.
const CTY_PATTERNS = {
  CTY_G: {
    i: 'G C G D',
    v: 'G C G D',
    p: 'C D G Em',
    c: 'G C D G',
    b: 'Em C G D',
    so: 'G C G D',
    o: 'G C D G'
  },
  CTY_D: {
    i: 'D G D A',
    v: 'D G D A',
    p: 'G A D Bm',
    c: 'D G A D',
    b: 'Bm G D A',
    so: 'D G D A',
    o: 'D G A D'
  },
  CTY_A: {
    i: 'A D A E',
    v: 'A D A E',
    p: 'D E A F#m',
    c: 'A D E A',
    b: 'F#m D A E',
    so: 'A D A E',
    o: 'A D E A'
  },
  CTY_C: {
    i: 'C F C G',
    v: 'C F C G',
    p: 'F G C Am',
    c: 'C F G C',
    b: 'Am F C G',
    so: 'C F C G',
    o: 'C F G C'
  },
  CTY_E: {
    i: 'E A E B',
    v: 'E A E B',
    p: 'A B E C#m',
    c: 'E A B E',
    b: 'C#m A E B',
    so: 'E A E B',
    o: 'E A B E'
  },
  CTY_EM: {
    i: 'Em C G D',
    v: 'Em C G D',
    p: 'C D Em Em',
    c: 'Em G D C',
    b: 'C G D Em',
    so: 'Em C G D',
    o: 'Em D Em Em'
  }
};

export const EXPANSION72_PATTERNS = {
  ...EXPANSION71_PATTERNS,
  ...NOR_PATTERNS,
  ...EMO_PATTERNS,
  ...ARG_PATTERNS,
  ...NW_PATTERNS,
  ...CTY_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Norwegian rock and metal
  ['sann-ere-bare-jokke-and-valentinerne', "Sånn er'e bare", 'Jokke & Valentinerne', 'G major', 148, 3, 'NOR_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['her-kommer-vinteren-jokke-and-valentinerne', 'Her kommer vinteren', 'Jokke & Valentinerne', 'D major', 132, 2, 'NOR_D', 'REP80', 'STD_MIX', 'D A G'],
  ['splitter-pine-dumdum-boys', 'Splitter pine', 'DumDum Boys', 'E major', 138, 3, 'NOR_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['englefjes-dumdum-boys', 'Englefjes', 'DumDum Boys', 'D major', 126, 3, 'NOR_D', 'REP80', 'STD_MIX', 'D A G'],
  ['vortex-surfer-motorpsycho', 'Vortex Surfer', 'Motorpsycho', 'E minor', 132, 4, 'NOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['the-golden-core-motorpsycho', 'The Golden Core', 'Motorpsycho', 'D major', 118, 3, 'NOR_D', 'REP80', 'STD_MIX', 'D A G'],
  ['back-to-dungaree-high-turbonegro', 'Back to Dungaree High', 'Turbonegro', 'E major', 148, 3, 'NOR_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['get-it-on-turbonegro', 'Get It On', 'Turbonegro', 'A major', 144, 3, 'NOR_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['riding-the-tiger-gluecifer', 'Riding the Tiger', 'Gluecifer', 'E major', 152, 4, 'NOR_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['automatic-thrill-gluecifer', 'Automatic Thrill', 'Gluecifer', 'D major', 156, 4, 'NOR_D', 'REP88', 'STD_MIX', 'D A G'],
  ['majesty-madrugada', 'Majesty', 'Madrugada', 'E minor', 104, 3, 'NOR_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['honey-bee-madrugada', 'Honey Bee', 'Madrugada', 'D minor', 108, 3, 'NOR_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['maestro-kaizers-orchestra', 'Maestro', 'Kaizers Orchestra', 'E minor', 132, 3, 'NOR_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['ompa-til-du-dor-kaizers-orchestra', 'Ompa til du dør', 'Kaizers Orchestra', 'A minor', 138, 3, 'NOR_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['mjod-kvelertak', 'Mjød', 'Kvelertak', 'E minor', 168, 4, 'NOR_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['blodtorst-kvelertak', 'Blodtørst', 'Kvelertak', 'D minor', 172, 4, 'NOR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['vare-dyr-honningbarna', 'Våre dyr', 'Honningbarna', 'E minor', 176, 4, 'NOR_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['klapp-jakt-honningbarna', 'Klapp jakt', 'Honningbarna', 'D minor', 168, 3, 'NOR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['nattestid-ser-porten-vid-taake', 'Nattestid Ser Porten Vid', 'Taake', 'E minor', 168, 4, 'NOR_POWER_EM', 'REP88', 'STD_POWER', 'Em G D A'],
  ['nordbundet-taake', 'Nordbundet', 'Taake', 'D minor', 176, 4, 'NOR_POWER_D', 'REP88', 'STD_POWER', 'Dm F C G'],

  // 2010s emo revival and indie emo
  ['constant-headache-joyce-manor', 'Constant Headache', 'Joyce Manor', 'E major', 148, 3, 'EMO_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['catalina-fight-song-joyce-manor', 'Catalina Fight Song', 'Joyce Manor', 'A major', 156, 3, 'EMO_A', 'REP88', 'STD_MIX', 'A E D E'],
  ['covet-basement', 'Covet', 'Basement', 'D major', 132, 3, 'EMO_D', 'REP88', 'STD_MIX', 'D A G'],
  ['promise-everything-basement', 'Promise Everything', 'Basement', 'E major', 144, 3, 'EMO_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['tiny-raindrop-balance-and-composure', 'Tiny Raindrop', 'Balance and Composure', 'G major', 112, 3, 'EMO_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['quake-balance-and-composure', 'Quake', 'Balance and Composure', 'E minor', 140, 3, 'EMO_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['rory-foxing', 'Rory', 'Foxing', 'D major', 126, 3, 'EMO_D', 'REP80', 'STD_MIX', 'D A G'],
  ['grand-paradise-foxing', 'Grand Paradise', 'Foxing', 'E minor', 118, 4, 'EMO_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['an-introduction-to-the-album-the-hotelier', 'An Introduction to the Album', 'The Hotelier', 'G major', 128, 3, 'EMO_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['your-deep-rest-the-hotelier', 'Your Deep Rest', 'The Hotelier', 'D major', 140, 3, 'EMO_D', 'REP88', 'STD_MIX', 'D A G'],
  ['deck-wine-marietta', 'Deck Wine', 'Marietta', 'E major', 142, 3, 'EMO_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['god-bless-eric-taylor-marietta', 'God Bless Eric Taylor', 'Marietta', 'A major', 150, 3, 'EMO_A', 'REP80', 'STD_MIX', 'A E D E'],
  ['like-blood-from-a-stone-old-gray', 'Like Blood from a Stone', 'Old Gray', 'E minor', 132, 3, 'EMO_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['i-still-think-about-who-i-was-last-summer-old-gray', 'I Still Think About Who I Was Last Summer', 'Old Gray', 'D major', 138, 3, 'EMO_D', 'REP80', 'STD_MIX', 'D A G'],
  ['the-view-oso-oso', 'The View', 'Oso Oso', 'G major', 136, 3, 'EMO_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['basking-in-the-glow-oso-oso', 'Basking in the Glow', 'Oso Oso', 'C major', 124, 3, 'EMO_C', 'REP80', 'STD_MIX', 'C G Am F'],
  ['dirty-cigarettes-beach-slang', 'Dirty Cigarettes', 'Beach Slang', 'E major', 148, 3, 'EMO_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['future-mixtape-for-the-art-kids-beach-slang', 'Future Mixtape for the Art Kids', 'Beach Slang', 'D major', 152, 3, 'EMO_D', 'REP88', 'STD_MIX', 'D A G'],
  ['cutting-my-fingers-off-turnover', 'Cutting My Fingers Off', 'Turnover', 'B minor', 120, 3, 'EMO_BM', 'REP80', 'STD_MIX', 'D A G'],
  ['dizzy-on-the-comedown-turnover', 'Dizzy on the Comedown', 'Turnover', 'G major', 128, 3, 'EMO_G', 'REP80', 'STD_MIX', 'G D Em C'],

  // Argentine and Chilean rock
  ['rasguna-las-piedras-sui-generis', 'Rasguña las piedras', 'Sui Generis', 'G major', 112, 2, 'ARG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['cancion-para-mi-muerte-sui-generis', 'Canción para mi muerte', 'Sui Generis', 'A minor', 104, 2, 'ARG_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['demoliendo-hoteles-charly-garcia', 'Demoliendo hoteles', 'Charly García', 'D major', 138, 3, 'ARG_D', 'REP88', 'STD_MIX', 'D A G'],
  ['nos-siguen-pegando-abajo-charly-garcia', 'Nos siguen pegando abajo', 'Charly García', 'A minor', 144, 3, 'ARG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['el-amor-despues-del-amor-fito-paez', 'El amor después del amor', 'Fito Páez', 'G major', 122, 3, 'ARG_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['11-y-6-fito-paez', '11 y 6', 'Fito Páez', 'D major', 116, 2, 'ARG_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['que-ves-divididos', '¿Qué ves?', 'Divididos', 'E minor', 148, 4, 'ARG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['spaghetti-del-rock-divididos', 'Spaghetti del rock', 'Divididos', 'A minor', 156, 4, 'ARG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['la-balada-del-diablo-y-la-muerte-la-renga', 'La balada del diablo y la muerte', 'La Renga', 'E minor', 138, 3, 'ARG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['el-rey-de-la-triste-felicidad-la-renga', 'El rey de la triste felicidad', 'La Renga', 'D major', 142, 3, 'ARG_D', 'REP88', 'STD_MIX', 'D A G'],
  ['el-farolito-los-piojos', 'El farolito', 'Los Piojos', 'E minor', 132, 3, 'ARG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['marado-los-piojos', 'Maradó', 'Los Piojos', 'A minor', 138, 3, 'ARG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['todos-juntos-los-jaivas', 'Todos juntos', 'Los Jaivas', 'G major', 108, 2, 'ARG_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['la-poderosa-muerte-los-jaivas', 'La poderosa muerte', 'Los Jaivas', 'A minor', 96, 3, 'ARG_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['dejate-caer-los-tres', 'Déjate caer', 'Los Tres', 'D major', 124, 3, 'ARG_D', 'REP88', 'STD_MIX', 'D A G'],
  ['la-torre-de-babel-los-tres', 'La torre de Babel', 'Los Tres', 'E minor', 134, 3, 'ARG_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['mientele-los-bunkers', 'Miéntele', 'Los Bunkers', 'G major', 142, 3, 'ARG_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['llueve-sobre-la-ciudad-los-bunkers', 'Llueve sobre la ciudad', 'Los Bunkers', 'A minor', 128, 3, 'ARG_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['tu-falta-de-querer-mon-laferte', 'Tu falta de querer', 'Mon Laferte', 'D minor', 116, 3, 'ARG_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['amor-completo-mon-laferte', 'Amor completo', 'Mon Laferte', 'G major', 124, 3, 'ARG_G', 'REP80', 'STD_MIX', 'G D Em C'],

  // NWOBHM and 1980s British heavy metal
  ['give-em-hell-witchfynde', "Give 'Em Hell", 'Witchfynde', 'E minor', 128, 3, 'NW_EM', 'REP88', 'STD_MIX', 'Em G D A'],
  ['leave-no-trace-witchfynde', 'Leave No Trace', 'Witchfynde', 'D major', 136, 3, 'NW_D', 'REP88', 'STD_MIX', 'D A G'],
  ['night-of-the-blade-tokyo-blade', 'Night of the Blade', 'Tokyo Blade', 'E minor', 148, 4, 'NW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['if-heaven-is-hell-tokyo-blade', 'If Heaven Is Hell', 'Tokyo Blade', 'A minor', 140, 4, 'NW_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['trial-by-fire-satan', 'Trial by Fire', 'Satan', 'E major', 152, 4, 'NW_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['kiss-of-death-satan', 'Kiss of Death', 'Satan', 'D major', 144, 4, 'NW_D', 'REP88', 'STD_MIX', 'D A G'],
  ['night-of-the-demon-demon', 'Night of the Demon', 'Demon', 'E minor', 124, 3, 'NW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['dont-break-the-circle-demon', "Don't Break the Circle", 'Demon', 'E major', 132, 3, 'NW_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['stormchild-jaguar', 'Stormchild', 'Jaguar', 'E minor', 142, 4, 'NW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['aint-no-fool-jaguar', "Ain't No Fool", 'Jaguar', 'A major', 148, 3, 'NW_E', 'REP88', 'STD_MIX', 'A E D E'],
  ['im-no-fool-gaskin', "I'm No Fool", 'Gaskin', 'E major', 138, 3, 'NW_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['the-earth-moves-gaskin', 'The Earth Moves', 'Gaskin', 'D major', 142, 3, 'NW_D', 'REP88', 'STD_MIX', 'D A G'],
  ['midnight-chaser-white-spirit', 'Midnight Chaser', 'White Spirit', 'E minor', 136, 4, 'NW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['highlander-white-spirit', 'Highlander', 'White Spirit', 'A minor', 132, 4, 'NW_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['calling-for-you-persian-risk', 'Calling for You', 'Persian Risk', 'E minor', 138, 3, 'NW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['ridin-high-persian-risk', "Ridin' High", 'Persian Risk', 'E major', 146, 3, 'NW_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['killing-time-sweet-savage', 'Killing Time', 'Sweet Savage', 'D major', 150, 4, 'NW_D', 'REP88', 'STD_MIX', 'D A G'],
  ['the-raid-sweet-savage', 'The Raid', 'Sweet Savage', 'E minor', 156, 4, 'NW_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['deliver-us-from-evil-warlord', 'Deliver Us from Evil', 'Warlord', 'E minor', 116, 4, 'NW_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['child-of-the-damned-warlord', 'Child of the Damned', 'Warlord', 'A minor', 108, 4, 'NW_AM', 'REP80', 'STD_MIX', 'Am F C G'],

  // 2010s-2020s country and country rock
  ['country-girl-shake-it-for-me-luke-bryan', 'Country Girl (Shake It for Me)', 'Luke Bryan', 'D major', 136, 2, 'CTY_D', 'REP88', 'STD_OPEN', 'D G A D'],
  ['crash-my-party-luke-bryan', 'Crash My Party', 'Luke Bryan', 'G major', 128, 2, 'CTY_G', 'REP88', 'STD_OPEN', 'G C D G'],
  ['drunk-on-a-plane-dierks-bentley', 'Drunk on a Plane', 'Dierks Bentley', 'G major', 132, 3, 'CTY_G', 'REP88', 'STD_MIX', 'G C D Em'],
  ['somewhere-on-a-beach-dierks-bentley', 'Somewhere on a Beach', 'Dierks Bentley', 'D major', 140, 3, 'CTY_D', 'REP88', 'STD_MIX', 'D G A D'],
  ['my-church-maren-morris', 'My Church', 'Maren Morris', 'G major', 118, 2, 'CTY_G', 'REP80', 'STD_OPEN', 'G C D G'],
  ['the-bones-maren-morris', 'The Bones', 'Maren Morris', 'C major', 104, 3, 'CTY_C', 'REP80', 'STD_MIX', 'C F G Am'],
  ['good-as-you-kane-brown', 'Good as You', 'Kane Brown', 'G major', 128, 3, 'CTY_G', 'REP80', 'STD_MIX', 'G C D Em'],
  ['what-ifs-kane-brown', 'What Ifs', 'Kane Brown', 'C major', 132, 3, 'CTY_C', 'REP88', 'STD_MIX', 'C F G Am'],
  ['things-a-man-oughta-know-lainey-wilson', 'Things a Man Oughta Know', 'Lainey Wilson', 'D major', 136, 3, 'CTY_D', 'REP88', 'STD_MIX', 'D G A D'],
  ['heart-like-a-truck-lainey-wilson', 'Heart Like a Truck', 'Lainey Wilson', 'G major', 140, 3, 'CTY_G', 'REP88', 'STD_MIX', 'G C D Em'],
  ['on-my-way-to-you-cody-johnson', 'On My Way to You', 'Cody Johnson', 'G major', 126, 3, 'CTY_G', 'REP80', 'STD_MIX', 'G C D G'],
  ['til-you-cant-cody-johnson', "'Til You Can't", 'Cody Johnson', 'D major', 144, 3, 'CTY_D', 'REP88', 'STD_MIX', 'D G A D'],
  ['a-little-dive-bar-in-dahlonega-ashley-mcbryde', 'A Little Dive Bar in Dahlonega', 'Ashley McBryde', 'G major', 120, 3, 'CTY_G', 'REP80', 'STD_MIX', 'G C D Em'],
  ['one-night-standards-ashley-mcbryde', 'One Night Standards', 'Ashley McBryde', 'D major', 132, 3, 'CTY_D', 'REP88', 'STD_MIX', 'D G A D'],
  ['feathered-indians-tyler-childers', 'Feathered Indians', 'Tyler Childers', 'G major', 92, 3, 'CTY_G', 'REP80', 'STD_OPEN', 'G C D Em'],
  ['all-yourn-tyler-childers', "All Your'n", 'Tyler Childers', 'D major', 100, 3, 'CTY_D', 'REP80', 'STD_MIX', 'D G A D'],
  ['sleeping-on-the-blacktop-colter-wall', 'Sleeping on the Blacktop', 'Colter Wall', 'E minor', 84, 2, 'CTY_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['the-devil-wears-a-suit-and-tie-colter-wall', 'The Devil Wears a Suit and Tie', 'Colter Wall', 'E minor', 96, 2, 'CTY_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['gin-smoke-lies-turnpike-troubadours', 'Gin, Smoke, Lies', 'Turnpike Troubadours', 'G major', 116, 3, 'CTY_G', 'REP88', 'STD_MIX', 'G C D Em'],
  ['every-girl-turnpike-troubadours', 'Every Girl', 'Turnpike Troubadours', 'D major', 124, 3, 'CTY_D', 'REP88', 'STD_MIX', 'D G A D'],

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

export const EXPANSION72_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION72_PATTERNS[pattern];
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

export const EXPANSION72_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
