// Catalog definitions for the 106 songs added in the sixty-ninth library
// expansion (song batch 67). Spread across five lanes: power metal and
// symphonic metal (20 songs, 10 bands); neo-soul and modern R&B guitar
// (20 songs, 10 bands); 60s garage and psychedelic rock (20 songs, 10 bands);
// Balkan rock (20 songs, 10 bands); and swamp rock, Louisiana rock and zydeco
// (26 songs, 13 bands, including three extra bands). All 53 bands are new to
// the library. Every song was checked against the full library by artist and
// title before it was added. Song pages are normal library entries. Chords
// only. No lyrics or words. All songs use standard-tuning shapes so they work
// on an acoustic guitar. The neo-soul charts use extended seventh, ninth and
// sixth chords plus slash chords from the chord library. Every chart has 11
// sections.

import { EXPANSION68_PATTERNS } from './song-expansion68-defs.js';

// Neo-soul shapes with guitar-friendly extended chords and slash bass notes.
const SOUL_PATTERNS = {
  SOUL_G: {
    i: 'Gmaj7 G9 Em7 D7',
    v: 'Gmaj7 G9 Em7 D7',
    p: 'C D7 Em7 Em9',
    c: 'Gmaj7 G9 Em7 D7',
    b: 'Em7 C G/F# D7',
    so: 'Gmaj7 G9 Em7 D7',
    o: 'Gmaj7 Em7 G9 Gmaj7'
  },
  SOUL_C: {
    i: 'C Gmaj7 Am Em7',
    v: 'C Gmaj7 Am Em7',
    p: 'F6 C/E D9 D9',
    c: 'F6 C/E C Gmaj7',
    b: 'Am Em7 F6 D9',
    so: 'C Gmaj7 Am Em7',
    o: 'C D9 C C'
  },
  SOUL_D: {
    i: 'D D9 G Gmaj7',
    v: 'D D9 G Gmaj7',
    p: 'Em7 B7 G D9',
    c: 'D D9 G Em7',
    b: 'G D/A B7 Em7',
    so: 'D D9 G Gmaj7',
    o: 'D D9 G D'
  },
  SOUL_A: {
    i: 'A A9 D D/A',
    v: 'A A9 D D/A',
    p: 'B7 D7 B7 Am9',
    c: 'A A/C# D E',
    b: 'D D/A B7 E',
    so: 'A A9 D D/A',
    o: 'A D9 A A'
  },
  SOUL_EM: {
    i: 'Em7 Em9 C Gmaj7',
    v: 'Em7 Em9 C Gmaj7',
    p: 'Am B7 Em7 Em9',
    c: 'G D Em7 C',
    b: 'C G9 B7 Em9',
    so: 'Em7 Em9 C Gmaj7',
    o: 'Em7 C Em9 Em7'
  },
  SOUL_AM: {
    i: 'Am9 Am F6 C',
    v: 'Am9 Am F6 C',
    p: 'Dm Em7 D9 D9',
    c: 'F6 C G D9',
    b: 'Am Em7 F6 D9',
    so: 'Am9 Am F6 C',
    o: 'Am D9 Am Am'
  }
};

// Reuse all shared 11-section shapes from the previous expansion and add the
// neo-soul set.
export const EXPANSION69_PATTERNS = { ...EXPANSION68_PATTERNS, ...SOUL_PATTERNS };

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Power metal and symphonic metal
  ['heaven-denies-demons-and-wizards', 'Heaven Denies', 'Demons and Wizards', 'D minor', 140, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['fiddler-on-the-green-demons-and-wizards', 'Fiddler on the Green', 'Demons and Wizards', 'E minor', 104, 3, 'Em1', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-unicorn-invasion-of-dundee-gloryhammer', 'The Unicorn Invasion of Dundee', 'Gloryhammer', 'D minor', 168, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['angus-mcfife-gloryhammer', 'Angus McFife', 'Gloryhammer', 'E minor', 170, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['diggy-diggy-hole-wind-rose', 'Diggy Diggy Hole', 'Wind Rose', 'E minor', 145, 3, 'EmP2', 'REP80', 'STD_POWER', 'Em G D A'],
  ['drunken-dwarves-wind-rose', 'Drunken Dwarves', 'Wind Rose', 'D minor', 138, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['prophecy-of-ragnarok-brothers-of-metal', 'Prophecy of Ragnarök', 'Brothers of Metal', 'E minor', 150, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['yggdrasil-brothers-of-metal', 'Yggdrasil', 'Brothers of Metal', 'D minor', 136, 3, 'DmP2', 'REP80', 'STD_POWER', 'Dm F C G'],
  ['neverending-frozen-crown', 'Neverending', 'Frozen Crown', 'E minor', 165, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['netherstorm-frozen-crown', 'Netherstorm', 'Frozen Crown', 'D minor', 172, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['until-the-fires-die-fellowship', 'Until the Fires Die', 'Fellowship', 'D major', 160, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['glory-days-fellowship', 'Glory Days', 'Fellowship', 'G major', 170, 3, 'G2', 'REP88', 'STD_MIX', 'G D Em C'],
  ['the-march-of-the-swordmaster-rhapsody-of-fire', 'The March of the Swordmaster', 'Rhapsody of Fire', 'E minor', 160, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['unholy-warcry-rhapsody-of-fire', 'Unholy Warcry', 'Rhapsody of Fire', 'D minor', 152, 4, 'DmP2', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['i-walk-alone-tarja', 'I Walk Alone', 'Tarja', 'D minor', 128, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['die-alive-tarja', 'Die Alive', 'Tarja', 'E minor', 136, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['dawn-of-the-dragonstar-twilight-force', 'Dawn of the Dragonstar', 'Twilight Force', 'D major', 168, 3, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['thundersword-twilight-force', 'Thundersword', 'Twilight Force', 'E minor', 172, 4, 'EmP3', 'REP88', 'STD_POWER', 'Em G D A'],
  ['awakening-unleash-the-archers', 'Awakening', 'Unleash the Archers', 'E minor', 155, 4, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['apex-unleash-the-archers', 'Apex', 'Unleash the Archers', 'D minor', 162, 4, 'DmP3', 'REP88', 'STD_POWER', 'Dm F C G'],

  // Neo-soul and modern R&B guitar
  ['brown-sugar-dangelo', 'Brown Sugar', "D'Angelo", 'E minor', 88, 3, 'SOUL_EM', 'REP80', 'STD_SOUL', 'Em C G D'],
  ['lady-dangelo', 'Lady', "D'Angelo", 'D major', 84, 2, 'SOUL_D', 'REP80', 'STD_SOUL', 'D A G'],
  ['on-and-on-erykah-badu', 'On & On', 'Erykah Badu', 'A minor', 82, 2, 'SOUL_AM', 'REP80', 'STD_SOUL', 'Am F C G'],
  ['tyrone-erykah-badu', 'Tyrone', 'Erykah Badu', 'E minor', 92, 2, 'SOUL_EM', 'REP80', 'STD_SOUL', 'Em C G D'],
  ['doo-wop-that-thing-lauryn-hill', 'Doo Wop (That Thing)', 'Lauryn Hill', 'A minor', 90, 3, 'SOUL_AM', 'REP80', 'STD_SOUL', 'Am F C G'],
  ['ex-factor-lauryn-hill', 'Ex-Factor', 'Lauryn Hill', 'G major', 80, 2, 'SOUL_G', 'REP80', 'STD_SOUL', 'G Em C D'],
  ['ascension-dont-ever-wonder-maxwell', "Ascension (Don't Ever Wonder)", 'Maxwell', 'G major', 96, 3, 'SOUL_G', 'REP80', 'STD_SOUL', 'G Em C D'],
  ['pretty-wings-maxwell', 'Pretty Wings', 'Maxwell', 'D major', 78, 2, 'SOUL_D', 'REP80', 'STD_SOUL', 'D A G'],
  ['a-long-walk-jill-scott', 'A Long Walk', 'Jill Scott', 'C major', 84, 2, 'SOUL_C', 'REP80', 'STD_SOUL', 'C Am F G'],
  ['golden-jill-scott', 'Golden', 'Jill Scott', 'G major', 100, 3, 'SOUL_G', 'REP88', 'STD_SOUL', 'G Em C D'],
  ['ordinary-people-john-legend', 'Ordinary People', 'John Legend', 'G major', 78, 2, 'SOUL_G', 'REP80', 'STD_SOUL', 'G Em C D'],
  ['save-room-john-legend', 'Save Room', 'John Legend', 'A major', 104, 3, 'SOUL_A', 'REP80', 'STD_SOUL', 'A D E A'],
  ['thinkin-bout-you-frank-ocean', 'Thinkin Bout You', 'Frank Ocean', 'C major', 76, 2, 'SOUL_C', 'REP80', 'STD_SOUL', 'C Am F G'],
  ['pink-white-frank-ocean', 'Pink + White', 'Frank Ocean', 'D major', 90, 3, 'SOUL_D', 'REP88', 'STD_SOUL', 'D A G'],
  ['best-part-daniel-caesar', 'Best Part', 'Daniel Caesar', 'A major', 88, 2, 'SOUL_A', 'REP80', 'STD_SOUL', 'A D E A'],
  ['get-you-daniel-caesar', 'Get You', 'Daniel Caesar', 'D major', 84, 3, 'SOUL_D', 'REP80', 'STD_SOUL', 'D A G'],
  ['it-runs-through-me-tom-misch', 'It Runs Through Me', 'Tom Misch', 'E minor', 96, 3, 'SOUL_EM', 'REP80', 'STD_SOUL', 'Em C G D'],
  ['south-of-the-river-tom-misch', 'South of the River', 'Tom Misch', 'G major', 88, 3, 'SOUL_G', 'REP88', 'STD_SOUL', 'G Em C D'],
  ['coming-home-leon-bridges', 'Coming Home', 'Leon Bridges', 'C major', 72, 2, 'SOUL_C', 'REP80', 'STD_SOUL', 'C Am F G'],
  ['river-leon-bridges', 'River', 'Leon Bridges', 'A major', 72, 2, 'SOUL_A', 'REP80', 'STD_SOUL', 'A D E A'],

  // 60s garage and psychedelic rock
  ['strychnine-the-sonics', 'Strychnine', 'The Sonics', 'E minor', 145, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-witch-the-sonics', 'The Witch', 'The Sonics', 'D minor', 132, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['pushin-too-hard-the-seeds', "Pushin' Too Hard", 'The Seeds', 'E minor', 130, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['cant-seem-to-make-you-mine-the-seeds', "Can't Seem to Make You Mine", 'The Seeds', 'G major', 108, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['96-tears-question-mark-and-the-mysterians', '96 Tears', 'Question Mark and the Mysterians', 'A minor', 130, 2, 'Am2', 'REP88', 'STD_MIX', 'Am F C G'],
  ['i-need-somebody-question-mark-and-the-mysterians', 'I Need Somebody', 'Question Mark and the Mysterians', 'E minor', 124, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['youre-gonna-miss-me-the-13th-floor-elevators', "You're Gonna Miss Me", 'The 13th Floor Elevators', 'E major', 140, 2, 'E1', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['reverberation-the-13th-floor-elevators', 'Reverberation', 'The 13th Floor Elevators', 'D minor', 118, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['dirty-water-the-standells', 'Dirty Water', 'The Standells', 'E major', 122, 2, 'E1', 'REP80', 'STD_OPEN', 'E A B7 E'],
  ['sometimes-good-guys-dont-wear-white-the-standells', "Sometimes Good Guys Don't Wear White", 'The Standells', 'A major', 132, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['psychotic-reaction-the-count-five', 'Psychotic Reaction', 'The Count Five', 'E minor', 142, 2, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['peace-of-mind-the-count-five', 'Peace of Mind', 'The Count Five', 'G major', 120, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['i-had-too-much-to-dream-last-night-the-electric-prunes', 'I Had Too Much to Dream (Last Night)', 'The Electric Prunes', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['get-me-to-the-world-on-time-the-electric-prunes', 'Get Me to the World on Time', 'The Electric Prunes', 'E minor', 136, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['oh-yeah-the-shadows-of-knight', 'Oh Yeah', 'The Shadows of Knight', 'E minor', 126, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['bad-little-woman-the-shadows-of-knight', 'Bad Little Woman', 'The Shadows of Knight', 'D minor', 132, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['lets-talk-about-girls-the-chocolate-watchband', "Let's Talk About Girls", 'The Chocolate Watchband', 'G major', 124, 2, 'G2', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sweet-young-thing-the-chocolate-watchband', 'Sweet Young Thing', 'The Chocolate Watchband', 'E minor', 136, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['talk-talk-the-music-machine', 'Talk Talk', 'The Music Machine', 'E minor', 138, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['the-people-in-me-the-music-machine', 'The People in Me', 'The Music Machine', 'D minor', 126, 2, 'Dm1', 'REP80', 'STD_MIX', 'Dm F C G'],

  // Balkan rock
  ['selma-bijelo-dugme', 'Selma', 'Bijelo Dugme', 'E minor', 120, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['lipe-cvatu-bijelo-dugme', 'Lipe cvatu', 'Bijelo Dugme', 'G major', 118, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['motori-divlje-jagode', 'Motori', 'Divlje Jagode', 'E minor', 150, 3, 'EmP2', 'REP88', 'STD_POWER', 'Em G D A'],
  ['autostop-divlje-jagode', 'Autostop', 'Divlje Jagode', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['kad-hodas-riblja-corba', 'Kad hodaš', 'Riblja Čorba', 'E minor', 116, 2, 'Em1', 'REP80', 'STD_MIX', 'Em C G D'],
  ['lutka-sa-naslovne-strane-riblja-corba', 'Lutka sa naslovne strane', 'Riblja Čorba', 'D major', 132, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['plavi-safir-bajaga-i-instruktori', 'Plavi safir', 'Bajaga i Instruktori', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['godine-prolaze-bajaga-i-instruktori', 'Godine prolaze', 'Bajaga i Instruktori', 'D major', 112, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['maljciki-idoli', 'Maljčiki', 'Idoli', 'E minor', 156, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['retko-te-vi-am-sa-devojkama-idoli', 'Retko te viđam sa devojkama', 'Idoli', 'A minor', 140, 2, 'Am1', 'REP80', 'STD_MIX', 'Am F C G'],
  ['krug-ekatarina-velika', 'Krug', 'Ekatarina Velika', 'D minor', 132, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['par-godina-za-nas-ekatarina-velika', 'Par godina za nas', 'Ekatarina Velika', 'E minor', 120, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['hocu-da-znam-partibrejkers', 'Hoću da znam', 'Partibrejkers', 'E minor', 148, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['1000-godina-partibrejkers', '1000 godina', 'Partibrejkers', 'D minor', 136, 3, 'Dm2', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['jesen-u-meni-parni-valjak', 'Jesen u meni', 'Parni Valjak', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['sve-jos-mirise-na-nju-parni-valjak', 'Sve još miriše na nju', 'Parni Valjak', 'D major', 112, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['crno-bijeli-svijet-prljavo-kazaliste', 'Crno bijeli svijet', 'Prljavo Kazalište', 'E minor', 148, 2, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['mi-plesemo-prljavo-kazaliste', 'Mi plešemo', 'Prljavo Kazalište', 'D major', 140, 2, 'D2', 'REP80', 'STD_MIX', 'D A G'],
  ['himna-generacije-dubioza-kolektiv', 'Himna generacije', 'Dubioza Kolektiv', 'E minor', 162, 3, 'Em2', 'REP88', 'STD_MIX', 'Em G D A'],
  ['kazu-dubioza-kolektiv', 'Kažu', 'Dubioza Kolektiv', 'D minor', 140, 3, 'Dm2', 'REP88', 'STD_MIX', 'Dm F C G'],

  // Swamp rock, Louisiana rock and zydeco
  ['polk-salad-annie-tony-joe-white', 'Polk Salad Annie', 'Tony Joe White', 'E major', 108, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['rainy-night-in-georgia-tony-joe-white', 'Rainy Night in Georgia', 'Tony Joe White', 'G major', 84, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['zydeco-boogaloo-buckwheat-zydeco', 'Zydeco Boogaloo', 'Buckwheat Zydeco', 'G major', 136, 2, 'BluesG', 'REP88', 'STD_MIX', 'G C D G'],
  ['hot-tamale-baby-buckwheat-zydeco', 'Hot Tamale Baby', 'Buckwheat Zydeco', 'A major', 140, 2, 'BluesA', 'REP88', 'STD_MIX', 'A D E A'],
  ['zydeco-sont-pas-sales-clifton-chenier', 'Zydeco Sont Pas Salés', 'Clifton Chenier', 'G major', 128, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['eh-tite-fille-clifton-chenier', "Eh, 'Tite Fille", 'Clifton Chenier', 'A major', 120, 2, 'BluesA', 'REP80', 'STD_MIX', 'A D E A'],
  ['cap-enrage-zachary-richard', 'Cap Enragé', 'Zachary Richard', 'D major', 104, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['travailler-cest-trop-dur-zachary-richard', "Travailler c'est trop dur", 'Zachary Richard', 'G major', 96, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['parlez-nous-a-boire-beausoleil', 'Parlez-nous à boire', 'BeauSoleil', 'D major', 128, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['jai-passe-devant-ta-porte-beausoleil', "J'ai passé devant ta porte", 'BeauSoleil', 'G major', 120, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['nice-and-warm-tab-benoit', 'Nice and Warm', 'Tab Benoit', 'E major', 96, 2, 'BluesE', 'REP80', 'STD_MIX', 'E A B7 E'],
  ['medicine-tab-benoit', 'Medicine', 'Tab Benoit', 'G major', 100, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['congo-square-sonny-landreth', 'Congo Square', 'Sonny Landreth', 'D major', 96, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['south-of-i-10-sonny-landreth', 'South of I-10', 'Sonny Landreth', 'E minor', 112, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['home-marc-broussard', 'Home', 'Marc Broussard', 'G major', 90, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['lonely-night-in-georgia-marc-broussard', 'Lonely Night in Georgia', 'Marc Broussard', 'D major', 84, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['lafayette-anders-osborne', 'Lafayette', 'Anders Osborne', 'G major', 104, 2, 'BluesG', 'REP80', 'STD_MIX', 'G C D G'],
  ['trippin-in-montana-anders-osborne', "Trippin' in Montana", 'Anders Osborne', 'D major', 100, 2, 'BluesD', 'REP80', 'STD_MIX', 'D G A D'],
  ['jenny-says-cowboy-mouth', 'Jenny Says', 'Cowboy Mouth', 'A major', 132, 2, 'A1', 'REP80', 'STD_MIX', 'A D E A'],
  ['everybody-loves-jill-cowboy-mouth', 'Everybody Loves Jill', 'Cowboy Mouth', 'G major', 128, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['good-better-than-ezra', 'Good', 'Better Than Ezra', 'G major', 104, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['king-of-new-orleans-better-than-ezra', 'King of New Orleans', 'Better Than Ezra', 'D major', 96, 2, 'D1', 'REP80', 'STD_MIX', 'D A G'],
  ['centerfield-john-fogerty', 'Centerfield', 'John Fogerty', 'G major', 132, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['the-old-man-down-the-road-john-fogerty', 'The Old Man Down the Road', 'John Fogerty', 'E minor', 104, 3, 'Em2', 'REP80', 'STD_MIX', 'Em G D A'],
  ['zip-city-drive-by-truckers', 'Zip City', 'Drive-By Truckers', 'G major', 100, 2, 'G1', 'REP80', 'STD_MIX', 'G D Em C'],
  ['3-dimes-down-drive-by-truckers', '3 Dimes Down', 'Drive-By Truckers', 'D major', 128, 3, 'D1', 'REP80', 'STD_MIX', 'D A G'],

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

export const EXPANSION69_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION69_PATTERNS[pattern];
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

export const EXPANSION69_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
