// Catalog definitions for the 100 songs added in the ninety-third library
// expansion (song batch 91). Spread across five lanes: Sri Lankan and
// Bangladeshi rock (20 songs, 10 bands); Mongolian and Central Asian rock
// (20 songs, 10 bands); Colombian and Venezuelan rock (20 songs, 10 bands);
// Basque and Galician rock (20 songs, 10 bands); and Cambodian and Laotian
// rock (20 songs, 10 bands). All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Sri Lankan and Bangladeshi rock. Open chords and big rock power chords.
const SLB_PATTERNS = {
  SLB_EM: EXPANSION83_PATTERNS.JP_EM,
  SLB_AM: EXPANSION83_PATTERNS.JP_AM,
  SLB_G: EXPANSION83_PATTERNS.JP_G,
  SLB_D: EXPANSION83_PATTERNS.NWV_D,
  SLB_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SLB_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SLB_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  SLB_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SLB_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Mongolian and Central Asian rock. Driving riffs and wide open chords.
const MCA_PATTERNS = {
  MCA_EM: EXPANSION83_PATTERNS.JP_EM,
  MCA_AM: EXPANSION83_PATTERNS.JP_AM,
  MCA_G: EXPANSION83_PATTERNS.JP_G,
  MCA_D: EXPANSION83_PATTERNS.NWV_D,
  MCA_DM: EXPANSION83_PATTERNS.JP_ALT2,
  MCA_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  MCA_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  MCA_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  MCA_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Colombian and Venezuelan rock. Bright open chords and sharp power chords.
const COV_PATTERNS = {
  COV_EM: EXPANSION83_PATTERNS.JP_EM,
  COV_AM: EXPANSION83_PATTERNS.JP_AM,
  COV_G: EXPANSION83_PATTERNS.JP_G,
  COV_D: EXPANSION83_PATTERNS.NWV_D,
  COV_DM: EXPANSION83_PATTERNS.JP_ALT2,
  COV_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  COV_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  COV_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  COV_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Basque and Galician rock. Fast punk riffs and ringing open chords.
const BGE_PATTERNS = {
  BGE_EM: EXPANSION83_PATTERNS.JP_EM,
  BGE_AM: EXPANSION83_PATTERNS.JP_AM,
  BGE_G: EXPANSION83_PATTERNS.JP_G,
  BGE_D: EXPANSION83_PATTERNS.NWV_D,
  BGE_DM: EXPANSION83_PATTERNS.JP_ALT2,
  BGE_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  BGE_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  BGE_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  BGE_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Cambodian and Laotian rock. Warm open chords and heavy power chords.
const CAL_PATTERNS = {
  CAL_EM: EXPANSION83_PATTERNS.JP_EM,
  CAL_AM: EXPANSION83_PATTERNS.JP_AM,
  CAL_G: EXPANSION83_PATTERNS.JP_G,
  CAL_D: EXPANSION83_PATTERNS.NWV_D,
  CAL_DM: EXPANSION83_PATTERNS.JP_ALT2,
  CAL_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  CAL_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  CAL_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  CAL_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION93_PATTERNS = {
  ...SLB_PATTERNS,
  ...MCA_PATTERNS,
  ...COV_PATTERNS,
  ...BGE_PATTERNS,
  ...CAL_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Sri Lankan and Bangladeshi rock
  ['andura-stigmata', 'Andura', 'Stigmata', 'E minor', 152, 4, 'SLB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['march-of-the-saints-stigmata', 'March of the Saints', 'Stigmata', 'D minor', 160, 4, 'SLB_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['hit-the-floor-wagon-park', 'Hit the Floor', 'Wagon Park', 'E minor', 138, 3, 'SLB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['stoned-wagon-park', 'Stoned', 'Wagon Park', 'D major', 124, 3, 'SLB_D', 'REP80', 'STD_MIX', 'D A G'],
  ['open-up-the-gates-paranoid-earthling', 'Open Up the Gates', 'Paranoid Earthling', 'A minor', 146, 3, 'SLB_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ["rock-n-roll-is-my-anarchy-paranoid-earthling", "Rock n' Roll Is My Anarchy", 'Paranoid Earthling', 'E minor', 158, 4, 'SLB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['invocation-thriloka', 'Invocation', 'Thriloka', 'D minor', 108, 3, 'SLB_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['prashasthi-thriloka', 'Prashasthi', 'Thriloka', 'E minor', 116, 3, 'SLB_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['paha-sara-obe-adare-centigradz', 'Paha Sara Obe Adare', 'Centigradz', 'G major', 100, 2, 'SLB_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['oba-mata-himivedo-centigradz', 'Oba Mata Himivedo', 'Centigradz', 'D major', 108, 2, 'SLB_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['oniket-prantor-artcell', 'Oniket Prantor', 'Artcell', 'E minor', 132, 3, 'SLB_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['ei-bidaye-artcell', 'Ei Bidaye', 'Artcell', 'D minor', 120, 3, 'SLB_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['obak-bhalobasha-warfaze', 'Obak Bhalobasha', 'Warfaze', 'E minor', 118, 3, 'SLB_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['boshe-achhi-eka-warfaze', 'Boshe Achhi Eka', 'Warfaze', 'D minor', 112, 3, 'SLB_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['kobita-nagar-baul', 'Kobita', 'Nagar Baul', 'E minor', 126, 3, 'SLB_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['taray-taray-rotiye-debo-nagar-baul', 'Taray Taray Rotiye Debo', 'Nagar Baul', 'G major', 118, 3, 'SLB_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['ei-obelay-shironamhin', 'Ei Obelay', 'Shironamhin', 'D minor', 104, 2, 'SLB_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['bondho-janala-shironamhin', 'Bondho Janala', 'Shironamhin', 'E minor', 112, 3, 'SLB_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cholo-bodle-jai-lrb', 'Cholo Bodle Jai', 'LRB', 'G major', 108, 3, 'SLB_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['adda-lrb', 'Adda', 'LRB', 'E minor', 122, 3, 'SLB_EM', 'REP80', 'STD_MIX', 'Em C G D'],

  // Mongolian and Central Asian rock
  ['yuve-yuve-yu-the-hu', 'Yuve Yuve Yu', 'The HU', 'E minor', 118, 3, 'MCA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['wolf-totem-the-hu', 'Wolf Totem', 'The HU', 'D minor', 132, 4, 'MCA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['cavalry-in-thousands-tengger-cavalry', 'Cavalry in Thousands', 'Tengger Cavalry', 'D minor', 164, 4, 'MCA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['the-wolf-ritual-tengger-cavalry', 'The Wolf Ritual', 'Tengger Cavalry', 'E minor', 152, 3, 'MCA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['ekh-oron-hurd', 'Ekh Oron', 'Hurd', 'E minor', 124, 3, 'MCA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['butsaaj-nekhekhgui-khair-hurd', 'Butsaaj Nekhekhgui Khair', 'Hurd', 'D minor', 118, 3, 'MCA_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['mother-mongolia-altan-urag', 'Mother Mongolia', 'Altan Urag', 'D minor', 96, 3, 'MCA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['blue-mark-altan-urag', 'Blue Mark', 'Altan Urag', 'E minor', 104, 3, 'MCA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['az-jargaltai-tugsdug-nisvanis', 'Az Jargaltai Tugsdug', 'Nisvanis', 'A minor', 138, 3, 'MCA_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['ulaan-kheruulch-nisvanis', 'Ulaan Kheruulch', 'Nisvanis', 'E minor', 144, 4, 'MCA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['the-bride-and-the-bachelor-magnolian', 'The Bride & The Bachelor', 'Magnolian', 'G major', 98, 2, 'MCA_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['famous-men-magnolian', 'Famous Men', 'Magnolian', 'D major', 104, 2, 'MCA_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['suuliin-uyanga-the-lemons', 'Suuliin Uyanga', 'The Lemons', 'E minor', 130, 3, 'MCA_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['hairtai-the-lemons', 'Hairtai', 'The Lemons', 'D major', 136, 3, 'MCA_D', 'REP90', 'STD_MIX', 'D A G'],
  ['qash-kezen', 'QASH', 'Kezeń', 'D minor', 150, 4, 'MCA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['tasqyn-kezen', 'TASQYN', 'Kezeń', 'E minor', 158, 4, 'MCA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['adai-ulytau', 'Adai', 'Ulytau', 'E minor', 132, 3, 'MCA_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['jumyr-kylysh-ulytau', 'Jumyr-Kylysh', 'Ulytau', 'D minor', 140, 3, 'MCA_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['scent-of-your-blood-kashgar', 'Scent of Your Blood', 'Kashgar', 'D minor', 146, 4, 'MCA_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['half-a-devil-kashgar', 'Half a Devil', 'Kashgar', 'E minor', 138, 3, 'MCA_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Colombian and Venezuelan rock
  ['nada-sigue-igual-sentimiento-muerto', 'Nada Sigue Igual', 'Sentimiento Muerto', 'E minor', 156, 3, 'COV_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['manos-frias-sentimiento-muerto', 'Manos Frías', 'Sentimiento Muerto', 'D minor', 148, 3, 'COV_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['la-camisa-negra-juanes', 'La Camisa Negra', 'Juanes', 'E minor', 96, 2, 'COV_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['a-dios-le-pido-juanes', 'A Dios le Pido', 'Juanes', 'G major', 104, 2, 'COV_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['ay-que-dolor-la-derecha', 'Ay, Qué Dolor', 'La Derecha', 'G major', 132, 3, 'COV_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['paraiso-congelado-la-derecha', 'Paraíso Congelado', 'La Derecha', 'D major', 126, 3, 'COV_D', 'REP90', 'STD_MIX', 'D A G'],
  ['vive-tu-vida-la-pestilencia', 'Vive Tu Vida', 'La Pestilencia', 'E minor', 168, 4, 'COV_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['sonar-despierto-la-pestilencia', 'Soñar Despierto', 'La Pestilencia', 'D minor', 160, 4, 'COV_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['vestido-de-cristal-kraken', 'Vestido de Cristal', 'Kraken', 'D minor', 140, 3, 'COV_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['lenguaje-de-mi-piel-kraken', 'Lenguaje de Mi Piel', 'Kraken', 'E minor', 134, 3, 'COV_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['solo-ekhymosis', 'Solo', 'Ekhymosis', 'D minor', 124, 3, 'COV_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['la-tierra-ekhymosis', 'La Tierra', 'Ekhymosis', 'E minor', 118, 3, 'COV_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['veronica-caramelos-de-cianuro', 'Verónica', 'Caramelos de Cianuro', 'E minor', 136, 3, 'COV_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['el-ultimo-polvo-caramelos-de-cianuro', 'El Último Polvo', 'Caramelos de Cianuro', 'D major', 142, 3, 'COV_D', 'REP90', 'STD_MIX', 'D A G'],
  ['high-rawayana', 'High', 'Rawayana', 'G major', 102, 2, 'COV_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['sin-ti-rawayana', 'Sin Ti', 'Rawayana', 'A minor', 98, 2, 'COV_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['carpe-diem-viniloversus', 'Carpe Diem', 'Viniloversus', 'D major', 128, 3, 'COV_D', 'REP90', 'STD_MIX', 'D A G'],
  ['dos-secretos-viniloversus', 'Dos Secretos', 'Viniloversus', 'E minor', 132, 3, 'COV_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['radio-capital-la-vida-boheme', 'Radio Capital', 'La Vida Bohème', 'D minor', 150, 4, 'COV_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['manos-arriba-la-vida-boheme', 'Manos Arriba', 'La Vida Bohème', 'E minor', 158, 4, 'COV_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Basque and Galician rock
  ['denak-ez-du-balio-berri-txarrak', 'Denak Ez Du Balio', 'Berri Txarrak', 'E minor', 148, 4, 'BGE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['jaio-musika-hil-berri-txarrak', 'Jaio.Musika.Hil', 'Berri Txarrak', 'D minor', 156, 4, 'BGE_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['musturrek-sartunde-gatibu', 'Musturrek Sartunde', 'Gatibu', 'G major', 138, 3, 'BGE_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['gogoratzen-zaitut-gatibu', 'Gogoratzen Zaitut', 'Gatibu', 'D major', 132, 3, 'BGE_D', 'REP90', 'STD_MIX', 'D A G'],
  ['ilargia-ken-zazpi', 'Ilargia', 'Ken Zazpi', 'E minor', 108, 2, 'BGE_EM', 'REP80', 'STD_OPEN', 'Em C G D'],
  ['zenbat-min-ken-zazpi', 'Zenbat Min', 'Ken Zazpi', 'D minor', 114, 2, 'BGE_DM', 'REP80', 'STD_OPEN', 'Dm F C G'],
  ['negua-joan-da-ta-zea-mays', 'Negua Joan Da Ta', 'Zea Mays', 'D major', 144, 3, 'BGE_D', 'REP90', 'STD_MIX', 'D A G'],
  ['gorputz-pentsamendu-huts-zea-mays', 'Gorputz Pentsamendu Huts', 'Zea Mays', 'E minor', 150, 4, 'BGE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['ilegala-willis-drummond', 'Ilegala', 'Willis Drummond', 'E minor', 162, 4, 'BGE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['a-ala-b-willis-drummond', 'A Ala B', 'Willis Drummond', 'D minor', 154, 3, 'BGE_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['sarri-sarri-kortatu', 'Sarri, Sarri', 'Kortatu', 'E minor', 176, 3, 'BGE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['nicaragua-sandinista-kortatu', 'Nicaragua Sandinista', 'Kortatu', 'D minor', 168, 3, 'BGE_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['ese-dia-piensa-en-mi-los-suaves', 'Ese Día Piensa en Mí', 'Los Suaves', 'D minor', 120, 3, 'BGE_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['malas-noticias-los-suaves', 'Malas Noticias', 'Los Suaves', 'E minor', 128, 3, 'BGE_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['fai-un-sol-de-carallo-os-resentidos', 'Fai un Sol de Carallo', 'Os Resentidos', 'G major', 140, 3, 'BGE_G', 'REP90', 'STD_MIX', 'G D Em C'],
  ['sector-naval-os-resentidos', 'Sector Naval', 'Os Resentidos', 'E minor', 134, 3, 'BGE_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['fuxan-os-ventos-fuxan-os-ventos', 'Fuxan os Ventos', 'Fuxan os Ventos', 'G major', 92, 2, 'BGE_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['o-lelo-fuxan-os-ventos', 'O Lelo', 'Fuxan os Ventos', 'D major', 100, 2, 'BGE_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['eh-txo-hertzainak', 'Eh Txo!', 'Hertzainak', 'A minor', 172, 3, 'BGE_POWER_AM', 'REP90', 'STD_POWER', 'Am F C G'],
  ['eutsi-gogor-hertzainak', 'Eutsi Gogor', 'Hertzainak', 'E minor', 164, 3, 'BGE_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],

  // Cambodian and Laotian rock
  ['sni-bong-dengue-fever', 'Sni Bong', 'Dengue Fever', 'E minor', 122, 3, 'CAL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['tiger-phone-card-dengue-fever', 'Tiger Phone Card', 'Dengue Fever', 'D minor', 112, 3, 'CAL_DM', 'REP90', 'STD_MIX', 'Dm F C G'],
  ['addicted-to-cigarettes-kampot-playboys', 'Addicted to Cigarettes', 'Kampot Playboys', 'E minor', 116, 3, 'CAL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['riverflow-kampot-playboys', 'Riverflow', 'Kampot Playboys', 'A minor', 104, 2, 'CAL_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['oss-nekroma', 'Oss', 'Nekroma', 'D minor', 144, 4, 'CAL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['krankenwagen-nekroma', 'Krankenwagen', 'Nekroma', 'E minor', 136, 4, 'CAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['dream-in-hell-doch-chkae', 'Dream in Hell', 'Doch Chkae', 'D minor', 172, 4, 'CAL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G'],
  ['tortured-doch-chkae', 'Tortured', 'Doch Chkae', 'E minor', 180, 4, 'CAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['je-te-quitterai-baksey-cham-krong', 'Je Te Quitterai', 'Baksey Cham Krong', 'G major', 128, 2, 'CAL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['adios-maman-cherie-baksey-cham-krong', 'Adios Maman Chérie', 'Baksey Cham Krong', 'D major', 120, 2, 'CAL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['warn-cells', 'Warn', 'Cells', 'E minor', 126, 3, 'CAL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['leuk-leuk-cells', 'Leuk Leuk', 'Cells', 'D major', 134, 3, 'CAL_D', 'REP90', 'STD_MIX', 'D A G'],
  ['nangfa-blackflame', 'Nangfa', 'Blackflame', 'A minor', 118, 3, 'CAL_AM', 'REP90', 'STD_MIX', 'Am F C G'],
  ['konkito-blackflame', 'Konkito', 'Blackflame', 'E minor', 110, 3, 'CAL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['she-makes-me-wanna-die-jindie', 'She Makes Me Wanna Die', 'Jindie', 'A minor', 100, 2, 'CAL_AM', 'REP80', 'STD_OPEN', 'Am F C G'],
  ['down-we-go-jindie', 'Down We Go', 'Jindie', 'E minor', 108, 3, 'CAL_EM', 'REP90', 'STD_MIX', 'Em C G D'],
  ['wonderland-kyozawei', 'Wonderland', 'Kyozawei', 'G major', 96, 2, 'CAL_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ["if-you-re-feeling-blue-kyozawei", "If You're Feeling Blue", 'Kyozawei', 'D major', 88, 2, 'CAL_D', 'REP80', 'STD_OPEN', 'D A G'],
  ['heavy-lao-the-sapphire', 'Heavy Lao', 'The Sapphire', 'E minor', 156, 4, 'CAL_POWER_EM', 'REP90', 'STD_POWER', 'Em C G D'],
  ['the-sapphire-the-sapphire', 'The Sapphire', 'The Sapphire', 'D minor', 148, 4, 'CAL_POWER_DM', 'REP90', 'STD_POWER', 'Dm F C G']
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

export const EXPANSION93_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION93_PATTERNS[pattern];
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

export const EXPANSION93_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
