// Catalog definitions for the 100 songs added in the seventieth library
// expansion (song batch 68). Spread across five lanes: modern stoner rock and
// desert rock (20 songs, 10 bands); 2000s emo pop and scene rock (20 songs, 10
// bands); Turkish rock and Anatolian rock (20 songs, 10 bands); Christian rock
// and metal (20 songs, 10 bands); and Danish and Dutch rock (20 songs, 10
// bands). All 50 bands are new to the library. Every song was checked against
// the full library by artist and title before it was added. Song pages are
// normal library entries. Chords only. No lyrics or words. All songs use
// standard-tuning shapes so they work on an acoustic guitar. Every chord is
// already in the chord library with an Easy fingering. Every chart has 11
// sections.

import { EXPANSION69_PATTERNS } from './song-expansion69-defs.js';

// Modern stoner rock and desert rock. Heavy riff shapes and open modal riffs.
const STONER_PATTERNS = {
  STONER_E: {
    i: 'E5 E5 G5 E5',
    v: 'E5 E5 G5 E5',
    p: 'C5 D5 E5 E5',
    c: 'E5 G5 A5 C5',
    b: 'D5 C5 E5 E5',
    so: 'E5 G5 D5 A5',
    o: 'E5 E5 E5 E5'
  },
  STONER_D: {
    i: 'D5 D5 F5 D5',
    v: 'D5 D5 F5 D5',
    p: 'Bb5 C5 D5 D5',
    c: 'D5 F5 G5 Bb5',
    b: 'C5 Bb5 D5 D5',
    so: 'D5 F5 C5 G5',
    o: 'D5 D5 D5 D5'
  },
  DESERT_EM: {
    i: 'Em Em7 G D',
    v: 'Em Em7 C D',
    p: 'C D Em Em',
    c: 'Em G D A',
    b: 'C G D Em',
    so: 'Em G D A',
    o: 'Em Em7 Em Em'
  },
  DESERT_DM: {
    i: 'Dm F C G',
    v: 'Dm F Bb C',
    p: 'Bb C Dm Dm',
    c: 'Dm F C G',
    b: 'Bb F C Dm',
    so: 'Dm F C G',
    o: 'Dm C Dm Dm'
  },
  DESERT_GM: {
    i: 'G G F C',
    v: 'G G F C',
    p: 'C D G G',
    c: 'G F C G',
    b: 'Em C D G',
    so: 'G F C C',
    o: 'G G G G'
  }
};

// 2000s emo pop and scene rock. Bright open chords and minor-key drive.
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
  EMO_BM: {
    i: 'Bm G D A',
    v: 'Bm G D A',
    p: 'G A Bm Bm',
    c: 'D A Bm G',
    b: 'G D A Bm',
    so: 'Bm G D A',
    o: 'Bm A Bm Bm'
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
  EMO_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D Em C',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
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
  EMO_C: {
    i: 'C G Am F',
    v: 'C G Am F',
    p: 'Dm Am F G',
    c: 'C G Am F',
    b: 'Am F C G',
    so: 'C G Am F',
    o: 'C G F C'
  }
};

// Turkish rock and Anatolian rock. Dark minor and harmonic-minor loops.
const ANATOLIAN_PATTERNS = {
  ANATOLIAN_EM: {
    i: 'Em F G Em',
    v: 'Em F G Em',
    p: 'Am F G Em',
    c: 'Em F G D',
    b: 'F G Am Em',
    so: 'Em F G D',
    o: 'Em F Em Em'
  },
  ANATOLIAN_DM: {
    i: 'Dm C Bb A',
    v: 'Dm C Bb A',
    p: 'Gm Dm Bb C',
    c: 'Dm F C Bb',
    b: 'Bb C Dm A',
    so: 'Dm C Bb A',
    o: 'Dm C Dm Dm'
  },
  ANATOLIAN_AM: {
    i: 'Am G F E',
    v: 'Am G F E',
    p: 'Dm Am F E',
    c: 'Am F G E',
    b: 'F G Am Am',
    so: 'Am G F E',
    o: 'Am E Am Am'
  },
  ANATOLIAN_EM_HARM: {
    i: 'Em Am B7 Em',
    v: 'Em Am B7 Em',
    p: 'Am Dm Em B7',
    c: 'Em Am B7 Em',
    b: 'F G Am B7',
    so: 'Em Am B7 Em',
    o: 'Em B7 Em Em'
  },
  ANATOLIAN_EM_ROCK: {
    i: 'Em G D C',
    v: 'Em G D C',
    p: 'C D Em Em',
    c: 'Em C G D',
    b: 'C G D Em',
    so: 'Em G D C',
    o: 'Em D Em Em'
  }
};

// Danish and Dutch rock. Open rock shapes with a few minor-key turns.
const NORDIC_PATTERNS = {
  NORDIC_G: {
    i: 'G D Em C',
    v: 'G D Em C',
    p: 'C D Em Em',
    c: 'G D C Em',
    b: 'Em C G D',
    so: 'G D Em C',
    o: 'G D G G'
  },
  NORDIC_D: {
    i: 'D A G A',
    v: 'D A G A',
    p: 'Bm G D A',
    c: 'D A Bm G',
    b: 'G A Bm A',
    so: 'D A G A',
    o: 'D A D D'
  },
  NORDIC_EM: {
    i: 'Em G D C',
    v: 'Em G D C',
    p: 'C D Em Em',
    c: 'Em C G D',
    b: 'C G D Em',
    so: 'Em G D C',
    o: 'Em D Em Em'
  },
  NORDIC_AM: {
    i: 'Am F C G',
    v: 'Am F C G',
    p: 'Dm Am F G',
    c: 'Am F C G',
    b: 'F G Am Am',
    so: 'Am F C G',
    o: 'Am G Am Am'
  }
};

export const EXPANSION70_PATTERNS = {
  ...EXPANSION69_PATTERNS,
  ...STONER_PATTERNS,
  ...EMO_PATTERNS,
  ...ANATOLIAN_PATTERNS,
  ...NORDIC_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Modern stoner rock and desert rock
  ['hisingen-blues-graveyard', 'Hisingen Blues', 'Graveyard', 'E minor', 96, 3, 'DESERT_EM', 'REP80', 'STD_STONER', 'Em G D A'],
  ['aint-fit-to-live-here-graveyard', "Ain't Fit to Live Here", 'Graveyard', 'E minor', 132, 4, 'STONER_E', 'REP88', 'STD_POWER', 'Em G D A'],
  ['chylde-of-fire-witchcraft', 'Chylde of Fire', 'Witchcraft', 'E minor', 138, 3, 'DESERT_EM', 'REP80', 'STD_STONER', 'Em G D A'],
  ['queen-of-bees-witchcraft', 'Queen of Bees', 'Witchcraft', 'D minor', 112, 3, 'DESERT_DM', 'REP80', 'STD_STONER', 'Dm F C G'],
  ['doomsday-machine-kadavar', 'Doomsday Machine', 'Kadavar', 'D minor', 148, 4, 'STONER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['come-back-life-kadavar', 'Come Back Life', 'Kadavar', 'E minor', 132, 3, 'STONER_E', 'REP80', 'STD_POWER', 'Em G D A'],
  ['alabaster-all-them-witches', 'Alabaster', 'All Them Witches', 'D minor', 108, 3, 'DESERT_DM', 'REP80', 'STD_STONER', 'Dm F C G'],
  ['when-god-comes-back-all-them-witches', 'When God Comes Back', 'All Them Witches', 'E minor', 124, 4, 'STONER_E', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dead-roots-stirring-elder', 'Dead Roots Stirring', 'Elder', 'D minor', 92, 4, 'DESERT_DM', 'REP88', 'STD_STONER', 'Dm F C G'],
  ['the-falling-veil-elder', 'The Falling Veil', 'Elder', 'E minor', 110, 4, 'DESERT_EM', 'REP88', 'STD_STONER', 'Em G D A'],
  ['tempel-colour-haze', 'Tempel', 'Colour Haze', 'E minor', 104, 3, 'DESERT_EM', 'REP80', 'STD_STONER', 'Em G D A'],
  ['aquamaria-colour-haze', 'Aquamaria', 'Colour Haze', 'D minor', 96, 3, 'DESERT_DM', 'REP80', 'STD_STONER', 'Dm F C G'],
  ['woodland-rites-green-lung', 'Woodland Rites', 'Green Lung', 'E minor', 142, 4, 'STONER_E', 'REP88', 'STD_POWER', 'Em G D A'],
  ['let-the-devil-in-green-lung', 'Let the Devil In', 'Green Lung', 'D minor', 136, 4, 'STONER_D', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['ode-to-ganymede-lowrider', 'Ode to Ganymede', 'Lowrider', 'D minor', 118, 3, 'DESERT_DM', 'REP80', 'STD_STONER', 'Dm F C G'],
  ['pipe-rider-lowrider', 'Pipe Rider', 'Lowrider', 'E minor', 126, 3, 'DESERT_EM', 'REP80', 'STD_STONER', 'Em G D A'],
  ['horses-slomosa', 'Horses', 'Slomosa', 'E minor', 148, 3, 'STONER_E', 'REP88', 'STD_POWER', 'Em G D A'],
  ['there-is-nothing-new-under-the-sun-slomosa', 'There Is Nothing New Under the Sun', 'Slomosa', 'D minor', 138, 3, 'STONER_D', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['the-blue-garden-masters-of-reality', 'The Blue Garden', 'Masters of Reality', 'G major', 112, 2, 'DESERT_GM', 'REP80', 'STD_STONER', 'G D Em C'],
  ['she-got-me-when-she-got-her-dress-on-masters-of-reality', 'She Got Me (When She Got Her Dress On)', 'Masters of Reality', 'E minor', 106, 3, 'DESERT_EM', 'REP80', 'STD_MIX', 'Em G D A'],

  // 2000s emo pop and scene rock
  ['the-first-single-the-format', 'The First Single', 'The Format', 'C major', 148, 3, 'EMO_C', 'REP80', 'STD_MIX', 'C G Am F'],
  ['she-doesnt-get-it-the-format', "She Doesn't Get It", 'The Format', 'G major', 136, 3, 'EMO_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['say-this-sooner-the-almost', 'Say This Sooner', 'The Almost', 'E major', 154, 3, 'EMO_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['southern-weather-the-almost', 'Southern Weather', 'The Almost', 'G major', 140, 3, 'EMO_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['everything-i-ask-for-the-maine', 'Everything I Ask For', 'The Maine', 'A major', 160, 3, 'EMO_A', 'REP88', 'STD_MIX', 'A D E A'],
  ['right-girl-the-maine', 'Right Girl', 'The Maine', 'E major', 150, 3, 'EMO_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['welcome-to-savannah-breathe-carolina', 'Welcome to Savannah', 'Breathe Carolina', 'E minor', 144, 3, 'EMO_EM', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hello-fascination-breathe-carolina', 'Hello Fascination', 'Breathe Carolina', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['stick-stickly-attack-attack', 'Stick Stickly', 'Attack Attack!', 'D minor', 180, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['smokahontas-attack-attack', 'Smokahontas', 'Attack Attack!', 'E minor', 172, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['situations-escape-the-fate', 'Situations', 'Escape the Fate', 'E minor', 164, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['not-good-enough-for-truth-in-cliche-escape-the-fate', 'Not Good Enough for Truth in Cliche', 'Escape the Fate', 'D minor', 158, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['we-intertwined-the-hush-sound', 'We Intertwined', 'The Hush Sound', 'C major', 132, 2, 'EMO_C', 'REP80', 'STD_OPEN', 'C G Am F'],
  ['wine-red-the-hush-sound', 'Wine Red', 'The Hush Sound', 'G major', 136, 3, 'EMO_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['bounce-the-cab', 'Bounce', 'The Cab', 'D major', 150, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['one-of-those-nights-the-cab', 'One of THOSE Nights', 'The Cab', 'A major', 156, 3, 'EMO_A', 'REP88', 'STD_MIX', 'A D E A'],
  ['brat-pack-the-rocket-summer', 'Brat Pack', 'The Rocket Summer', 'E major', 156, 3, 'EMO_E', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['so-much-love-the-rocket-summer', 'So Much Love', 'The Rocket Summer', 'G major', 144, 3, 'EMO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['embers-and-envelopes-mae', 'Embers and Envelopes', 'Mae', 'D major', 138, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['suspension-mae', 'Suspension', 'Mae', 'C major', 144, 3, 'EMO_C', 'REP88', 'STD_MIX', 'C G Am F'],

  // Turkish rock and Anatolian rock
  ['daglar-daglar-baris-manco', 'Dağlar Dağlar', 'Barış Manço', 'D minor', 108, 2, 'ANATOLIAN_DM', 'REP80', 'STD_ANATOLIAN', 'Dm F C G'],
  ['gulpembe-baris-manco', 'Gülpembe', 'Barış Manço', 'A minor', 92, 2, 'ANATOLIAN_AM', 'REP80', 'STD_ANATOLIAN', 'Am F C G'],
  ['tamirci-ciragi-cem-karaca', 'Tamirci Çırağı', 'Cem Karaca', 'E minor', 126, 3, 'ANATOLIAN_EM', 'REP80', 'STD_ANATOLIAN', 'Em G D A'],
  ['islak-islak-cem-karaca', 'Islak Islak', 'Cem Karaca', 'D minor', 118, 3, 'ANATOLIAN_DM', 'REP80', 'STD_ANATOLIAN', 'Dm F C G'],
  ['ternek-mogollar', 'Ternek', 'Moğollar', 'E minor', 138, 3, 'ANATOLIAN_EM', 'REP88', 'STD_ANATOLIAN', 'Em G D A'],
  ['halicte-gunesin-batisi-mogollar', "Haliç'te Güneşin Batışı", 'Moğollar', 'D minor', 104, 2, 'ANATOLIAN_DM', 'REP80', 'STD_ANATOLIAN', 'Dm F C G'],
  ['fesuphanallah-erkin-koray', 'Fesuphanallah', 'Erkin Koray', 'E minor', 132, 3, 'ANATOLIAN_EM_HARM', 'REP80', 'STD_ANATOLIAN', 'Em G D A'],
  ['estarabim-erkin-koray', 'Estarabim', 'Erkin Koray', 'D minor', 124, 3, 'ANATOLIAN_DM', 'REP88', 'STD_ANATOLIAN', 'Dm F C G'],
  ['ince-ince-selda-bagcan', 'İnce İnce', 'Selda Bağcan', 'E minor', 120, 2, 'ANATOLIAN_EM', 'REP80', 'STD_ANATOLIAN', 'Em G D A'],
  ['yaz-gazeteci-yaz-selda-bagcan', 'Yaz Gazeteci Yaz', 'Selda Bağcan', 'A minor', 128, 3, 'ANATOLIAN_AM', 'REP80', 'STD_ANATOLIAN', 'Am F C G'],
  ['goca-dunya-altin-gun', 'Goca Dünya', 'Altın Gün', 'D minor', 112, 3, 'ANATOLIAN_DM', 'REP80', 'STD_ANATOLIAN', 'Dm F C G'],
  ['supurgesi-yoncadan-altin-gun', 'Süpürgesi Yoncadan', 'Altın Gün', 'A minor', 116, 3, 'ANATOLIAN_AM', 'REP80', 'STD_ANATOLIAN', 'Am F C G'],
  ['her-seyi-yak-duman', 'Her Şeyi Yak', 'Duman', 'E minor', 150, 4, 'ANATOLIAN_EM_ROCK', 'REP88', 'STD_MIX', 'Em G D A'],
  ['senden-daha-guzel-duman', 'Senden Daha Güzel', 'Duman', 'D major', 140, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['bir-derdim-var-mor-ve-otesi', 'Bir Derdim Var', 'Mor ve Ötesi', 'E minor', 136, 3, 'ANATOLIAN_EM_ROCK', 'REP80', 'STD_MIX', 'Em G D A'],
  ['cambaz-mor-ve-otesi', 'Cambaz', 'Mor ve Ötesi', 'D minor', 142, 4, 'ANATOLIAN_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['cevapsiz-sorular-manga', 'Cevapsız Sorular', 'maNga', 'E minor', 152, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dunyanin-sonuna-dogmusum-manga', 'Dünyanın Sonuna Doğmuşum', 'maNga', 'D minor', 160, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['sigara-sebnem-ferah', 'Sigara', 'Şebnem Ferah', 'E minor', 124, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bu-ask-fazla-sana-sebnem-ferah', 'Bu Aşk Fazla Sana', 'Şebnem Ferah', 'D minor', 132, 3, 'ANATOLIAN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Christian rock and metal
  ['jesus-freak-dc-talk', 'Jesus Freak', 'DC Talk', 'E minor', 126, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['in-the-light-dc-talk', 'In the Light', 'DC Talk', 'G major', 96, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['crazy-times-jars-of-clay', 'Crazy Times', 'Jars of Clay', 'D major', 112, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['love-song-for-a-savior-jars-of-clay', 'Love Song for a Savior', 'Jars of Clay', 'G major', 84, 2, 'G1', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['he-reigns-newsboys', 'He Reigns', 'Newsboys', 'G major', 104, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['gods-not-dead-newsboys', "God's Not Dead", 'Newsboys', 'E minor', 132, 3, 'EmP2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['meant-to-live-switchfoot', 'Meant to Live', 'Switchfoot', 'E minor', 152, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dare-you-to-move-switchfoot', 'Dare You to Move', 'Switchfoot', 'D major', 128, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['be-my-escape-relient-k', 'Be My Escape', 'Relient K', 'E major', 168, 4, 'EMO_E', 'REP88', 'STD_MIX', 'E A B7 E'],
  ['who-i-am-hates-who-ive-been-relient-k', "Who I Am Hates Who I've Been", 'Relient K', 'D major', 160, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['my-heartstrings-come-undone-demon-hunter', 'My Heartstrings Come Undone', 'Demon Hunter', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['collapsing-demon-hunter', 'Collapsing', 'Demon Hunter', 'E minor', 148, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['dead-man-wolves-at-the-gate', 'Dead Man', 'Wolves at the Gate', 'D minor', 158, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-bird-and-the-snake-wolves-at-the-gate', 'The Bird and the Snake', 'Wolves at the Gate', 'E minor', 152, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['panopticon-silent-planet', 'Panopticon', 'Silent Planet', 'E minor', 162, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['native-blood-silent-planet', 'Native Blood', 'Silent Planet', 'D minor', 156, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['undeceived-extol', 'Undeceived', 'Extol', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['inferno-extol', 'Inferno', 'Extol', 'E minor', 180, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['beautiful-love-the-afters', 'Beautiful Love', 'The Afters', 'G major', 116, 2, 'EMO_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['every-good-thing-the-afters', 'Every Good Thing', 'The Afters', 'D major', 112, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],

  // Danish and Dutch rock
  ['kvinde-min-gasolin', 'Kvinde min', "Gasolin'", 'G major', 128, 2, 'NORDIC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['rabalderstraede-gasolin', 'Rabalderstræde', "Gasolin'", 'E minor', 136, 3, 'NORDIC_EM', 'REP80', 'STD_MIX', 'Em G D A'],
  ['red-hot-and-heavy-pretty-maids', 'Red, Hot and Heavy', 'Pretty Maids', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['love-games-pretty-maids', 'Love Games', 'Pretty Maids', 'A minor', 152, 4, 'AmP2', 'REP88', 'STD_POWER', 'Am F C G'],
  ['waterline-dizzy-mizz-lizzy', 'Waterline', 'Dizzy Mizz Lizzy', 'D major', 132, 3, 'NORDIC_D', 'REP80', 'STD_MIX', 'D A G'],
  ['love-is-a-losers-game-dizzy-mizz-lizzy', "Love Is a Loser's Game", 'Dizzy Mizz Lizzy', 'E minor', 144, 4, 'NORDIC_EM', 'REP88', 'STD_MIX', 'Em G D A'],
  ['rocket-brothers-kashmir', 'Rocket Brothers', 'Kashmir', 'G major', 124, 3, 'NORDIC_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['surfing-the-warm-industry-kashmir', 'Surfing the Warm Industry', 'Kashmir', 'E minor', 138, 3, 'NORDIC_EM', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-lords-favorite-iceage', "The Lord's Favorite", 'Iceage', 'D minor', 146, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['plowing-into-the-field-of-love-iceage', 'Plowing Into the Field of Love', 'Iceage', 'A minor', 112, 3, 'NORDIC_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['venus-shocking-blue', 'Venus', 'Shocking Blue', 'E minor', 128, 2, 'NORDIC_EM', 'REP80', 'STD_MIX', 'Em G D A'],
  ['send-me-a-postcard-shocking-blue', 'Send Me a Postcard', 'Shocking Blue', 'G major', 136, 2, 'NORDIC_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['saturday-night-herman-brood-and-his-wild-romance', 'Saturday Night', 'Herman Brood & His Wild Romance', 'A major', 148, 3, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['rock-n-roll-junkie-herman-brood-and-his-wild-romance', "Rock 'n Roll Junkie", 'Herman Brood & His Wild Romance', 'E major', 156, 3, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['nobodys-wife-anouk', "Nobody's Wife", 'Anouk', 'E minor', 148, 4, 'NORDIC_EM', 'REP88', 'STD_MIX', 'Em G D A'],
  ['girl-anouk', 'Girl', 'Anouk', 'D major', 132, 3, 'NORDIC_D', 'REP80', 'STD_MIX', 'D A G'],
  ['streets-kensington', 'Streets', 'Kensington', 'E minor', 140, 3, 'NORDIC_EM', 'REP80', 'STD_MIX', 'Em G D A'],
  ['riddles-kensington', 'Riddles', 'Kensington', 'D major', 136, 3, 'NORDIC_D', 'REP80', 'STD_MIX', 'D A G'],
  ['witch-doctor-de-staat', 'Witch Doctor', 'De Staat', 'D minor', 148, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['make-the-call-leave-it-all-de-staat', 'Make the Call, Leave It All', 'De Staat', 'E minor', 138, 3, 'NORDIC_EM', 'REP80', 'STD_MIX', 'Em G D A'],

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

export const EXPANSION70_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION70_PATTERNS[pattern];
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

export const EXPANSION70_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
