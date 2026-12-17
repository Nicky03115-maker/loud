// Catalog definitions for the 79 new songs added in the second big expansion.
// Same tuple shape as DEFS in song-catalog.js:
// [id, title, artist, tuning, level, main progression, easy chords, bpm, hard, learn, options]

export const EXPANSION2_DEFS = [
  // Slipknot (6)
  ['the-heretic-anthem', 'The Heretic Anthem', 'Slipknot', 'dropA', 4, 'A5 Bb5 A5 Bb5 | A5 Bb5 B5 A5 | D5 Eb5 D5 A5 | A5 Bb5 B5 Eb5', 'Em G D A', 143, 'Fast Drop A chugs with tight stops and a long, heavy ending.', 'Tune to Drop A with an adult. Chug A5 slowly and keep it short.'],
  ['my-plague', 'My Plague', 'Slipknot', 'dropA', 4, 'A5 A5 A5 A5 | A5 A5 C5 A5 | A5 C5 D5 B5 | D5 Eb5 D5 C5', 'Em G D A', 86, 'Slow, heavy Drop A groove with fast bursts in the chorus.', 'Tune to Drop A with an adult. Loop A5 to C5 slowly.'],
  ['pulse-of-the-maggots', 'Pulse of the Maggots', 'Slipknot', 'dropB', 4, 'B5 B5 D5 C5 | B5 D5 F5 C5 | E5 F5 D5 C5 | B5 D5 F5 E5', 'Em G D A', 170, 'Very fast Drop B chugs with a shouting, stomping chorus.', 'Tune to Drop B with an adult. Loop B5 to D5 slowly.'],
  ['killpop', 'Killpop', 'Slipknot', 'dropB', 3, 'C#5 A5 G#5 A5 | C#5 A5 G#5 C#5 | A5 G#5 A5 B5 | G#5 A5 B5 C#5', 'Em G D A', 158, 'Drop B power chords with a slower, singing chorus.', 'Tune to Drop B with an adult. Loop C#5 to A5 slowly.'],
  ['spiders', 'Spiders', 'Slipknot', 'standard', 3, 'Bm F# Bm F# | Bm F# D Em | Em G Bm F# | G B A F#', 'Em G D A', 142, 'Creepy, ringing chords with barre shapes and a big middle section.', 'Loop Bm to F# slowly. Use Easy Bm if needed.'],
  ['nero-forte', 'Nero Forte', 'Slipknot', 'standard', 3, 'Bm D G F#m | Bm D G F#m | G A Bm F#m | Bm G D A', 'Em G D A', 130, 'Long song with fast chugs and clean, moody chords.', 'Loop Bm to D slowly. Use Easy F#m if needed.'],

  // Rage Against The Machine (4)
  ['wake-up', 'Wake Up', 'Rage Against The Machine', 'dropD', 3, 'D5 C5 G5 F5 | D5 C5 D5 F5 | G5 F5 C5 D5 | D5 C5 G5 F5', 'Em G D A', 85, 'Long Drop D groove that builds into a heavy finale.', 'Tune to Drop D. Loop D5 to C5 slowly.'],
  ['fistful-of-steel', 'Fistful of Steel', 'Rage Against The Machine', 'standard', 3, 'E5 F#5 G5 E5 | E5 G5 A5 C5 | E5 F#5 G5 A5 | C5 A5 G5 E5', 'Em G D A', 106, 'Funky standard-tuning power chords with a tight groove.', 'Loop E5 to F#5 slowly. Keep the chugs short.'],
  ['township-rebellion', 'Township Rebellion', 'Rage Against The Machine', 'dropD', 4, 'D5 Eb5 D5 F5 | D5 Eb5 F5 E5 | G5 F5 Eb5 D5 | Eb5 F5 G5 E5', 'Em G D A', 167, 'Very fast Drop D riff with quick half-step changes.', 'Tune to Drop D. Loop D5 to Eb5 slowly.'],
  ['born-of-a-broken-man', 'Born of a Broken Man', 'Rage Against The Machine', 'dropD', 3, 'D5 F5 G5 D5 | D5 G5 F5 D5 | D5 F5 G5 A5 | F5 G5 A5 C5', 'Em G D A', 148, 'Drop D riff with a slow, brooding chorus.', 'Tune to Drop D. Loop D5 to F5 slowly.'],

  // Metallica (2)
  ['the-memory-remains', 'The Memory Remains', 'Metallica', 'eb', 3, 'Eb5 Eb5 Gb5 Eb5 | Eb5 Db5 Eb5 Gb5 | Eb5 Gb5 Db5 Bb5 | Ab5 Eb5 Gb5 Db5', 'Em D C G', 143, 'Eb tuning power chords with a swaying, singing chorus.', 'Tune to Eb. Loop Eb5 to Gb5 slowly.'],
  ['until-it-sleeps', 'Until It Sleeps', 'Metallica', 'eb', 2, 'A5 G5 F5 A5 | A5 G5 F5 A5 | F5 G5 A5 A5 | A5 G5 F5 A5', 'Am G F Dm', 113, 'Slow, heavy Eb tuning chords with a dark mood.', 'Tune to Eb. Loop A5 to G5 slowly.'],

  // Pantera (2)
  ['im-broken', "I'm Broken", 'Pantera', 'standard', 4, 'D5 C5 G5 D5 | D5 F5 G5 D5 | C5 D5 F5 G5 | D5 F5 G5 A5', 'Em G D A', 147, 'Fast standard-tuning power chords with a tight, sliding riff.', 'Loop D5 to C5 slowly. Keep the chugs short.'],
  ['floods', 'Floods', 'Pantera', 'dropDb', 4, 'Bb5 Db5 F#5 Bb5 | Db5 Eb5 F#5 Db5 | Bb5 F#5 Db5 Eb5 | F#5 Ab5 Bb5 F#5', 'Em G D A', 76, 'Long Drop Db song with a slow clean start and a heavy ending.', 'Tune to Drop Db with an adult. Loop Bb5 to Db5 slowly.'],

  // AC/DC (2)
  ['for-those-about-to-rock', 'For Those About to Rock (We Salute You)', 'AC/DC', 'standard', 2, 'E E A E | E B A E | A E B E | E A B E', 'E A B7 D', 130, 'Long, stomping open chords with a steady, heavy beat.', 'Loop E to A slowly. Then add B.'],
  ['whole-lotta-rosie', 'Whole Lotta Rosie', 'AC/DC', 'standard', 3, 'A A G D | A G D A | A D G E | A G D A', 'A G D E', 159, 'Fast open chords with a bouncy rockabilly groove.', 'Loop A to G slowly. Then add D and E.'],

  // Nirvana (2)
  ['blew', 'Blew', 'Nirvana', 'standard', 3, 'E5 G5 A5 G5 | E5 G5 A5 E5 | E5 G5 A5 B5 | E5 G5 A5 C5', 'Em G A D', 120, 'Heavy standard-tuning power chords with a raw grunge riff.', 'Loop E5 to G5 slowly. Keep the chugs short.'],
  ['school', 'School', 'Nirvana', 'standard', 3, 'C5 A5 Bb5 A5 | C5 A5 Bb5 E5 | E5 D5 C5 A5 | C5 A5 Bb5 E5', 'C A G E', 165, 'Fast power chords that stop and start with a shout.', 'Loop C5 to A5 slowly. Keep the chugs short.'],

  // Pearl Jam (2)
  ['given-to-fly', 'Given to Fly', 'Pearl Jam', 'standard', 2, 'G D C G | G D C G | C G D G | G D C G', 'G D C Em', 101, 'Bright, steady open chords with one barre chord.', 'Loop G to D slowly. Then add C.'],
  ['do-the-evolution', 'Do the Evolution', 'Pearl Jam', 'standard', 3, 'G5 G5 C5 C5 | G5 Bb5 C5 G5 | G5 C5 D5 Eb5 | Bb5 C5 D5 G5', 'Em G D C', 140, 'Fast, dark standard-tuning power chords.', 'Loop G5 to C5 slowly. Keep the chugs short.'],

  // Soundgarden (2)
  ['burden-in-my-hand', 'Burden in My Hand', 'Soundgarden', 'standard', 3, 'A C G D | A C G D | C D E G | A G F C', 'Am C G D', 92, 'Moody open chords with a slow, rolling strum.', 'Loop A to C slowly. Then add G and D.', { capo: 'Put a capo on fret 3. Play the same chord shapes below the capo.' }],
  ['the-day-i-tried-to-live', 'The Day I Tried to Live', 'Soundgarden', 'standard', 4, 'E C A B7 | E C A B7 | E D C B7 | C A B7 E', 'Em C G D', 134, 'Odd-feeling chords with fast changes and a heavy bridge.', 'Loop E to C slowly. Then add A and B7.'],

  // Alice In Chains (2)
  ['we-die-young', 'We Die Young', 'Alice In Chains', 'standard', 3, 'C#5 E5 F#5 C#5 | C#5 E5 F#5 A5 | C#5 E5 B5 F#5 | C#5 E5 F#5 G#5', 'Em G D A', 126, 'Heavy standard-tuning power chords with a tight, sliding riff.', 'Loop C#5 to E5 slowly. Keep the chugs short.'],
  ['sea-of-sorrow', 'Sea of Sorrow', 'Alice In Chains', 'standard', 3, 'D Bm G A | D Bm G A | G A Bm D | Em G A Bm', 'D Em G A', 122, 'Slow, dark barre chords with a long, heavy chorus.', 'Loop D to Bm slowly. Use Easy Bm if needed.', { capo: 'Put a capo on fret 4. Play the same chord shapes below the capo.' }],

  // Stone Temple Pilots (2)
  ['sex-type-thing', 'Sex Type Thing', 'Stone Temple Pilots', 'standard', 2, 'E A E A | E A F#m B | E A B E | E A E A', 'E A Em B7', 136, 'Raw, fast chords with a simple rock strum.', 'Loop E to A slowly. Use Easy F#m if needed.'],
  ['vasoline', 'Vasoline', 'Stone Temple Pilots', 'standard', 3, 'G F C Eb | G F C F | G Eb C F | G F C Eb', 'G D C Em', 167, 'Fast chords with a strange, bouncy groove.', 'Loop G to F slowly. Then add C and Eb.'],

  // Bush (2)
  ['machinehead', 'Machinehead', 'Bush', 'standard', 3, 'C#5 D#5 E5 C#5 | C#5 D#5 E5 F#5 | E5 B5 C5 A5 | C#5 D#5 E5 C#5', 'Em G D A', 113, 'Driving standard-tuning power chords with a big chorus.', 'Loop C#5 to D#5 slowly. Keep the chugs short.'],
  ['glycerine', 'Glycerine', 'Bush', 'standard', 2, 'F C Dm Bb | F C Dm Bb | Bb F C Dm | F C Dm Bb', 'C G Am F', 114, 'Slow, sad barre chords with a steady strum.', 'Loop F to C slowly. Use Easy F if needed.'],

  // Silverchair (2)
  ['tomorrow', 'Tomorrow', 'Silverchair', 'standard', 2, 'A G D A | A G D A | B7 C A D | A G D C', 'A G D C', 151, 'Bright, fast open chords with a grunge chorus.', 'Loop A to G slowly. Then add D.'],
  ['anas-song', "Ana's Song (Open Fire)", 'Silverchair', 'standard', 3, 'Eb Cm Gm Eb | Eb Cm Gm Eb | E F#m A E | Cm Gm Eb Bb', 'Em C G D', 81, 'Slow, sad barre chords with a patient strum.', 'Loop Eb to Cm slowly. Use easy shapes if needed.'],

  // The Smashing Pumpkins (2)
  ['1979-smashing-pumpkins', '1979', 'The Smashing Pumpkins', 'standard', 2, 'D G Em A | D G Em A | G D A D | Em G A D', 'D G Em A', 127, 'Dreamy, steady open chords with a light strum.', 'Loop D to G slowly. Then add Em and A.', { capo: 'Put a capo on fret 1. Play the same chord shapes below the capo.' }],
  ['tonight-tonight', 'Tonight, Tonight', 'The Smashing Pumpkins', 'standard', 2, 'G Em C D | G Em C D | C D G Em | Em C G D', 'G Em C D', 140, 'Bright, rolling open chords with a big, soaring chorus.', 'Loop G to Em slowly. Then add C and D.'],

  // Weezer (2)
  ['say-it-aint-so', "Say It Ain't So", 'Weezer', 'standard', 2, 'Am E F C | Am E F C | F C G Am | Am E F C', 'Am E F C', 76, 'Slow, moody open chords with a few barre shapes.', 'Loop Am to E slowly. Then add F and C.', { capo: 'Put a capo on fret 3. Play the same chord shapes below the capo.' }],
  ['undone-sweater-song', 'Undone - The Sweater Song', 'Weezer', 'standard', 2, 'G C D C | G C D C | Em G C D | G C D C', 'G C D Em', 80, 'Simple open chords with a relaxed, rolling strum.', 'Loop G to C slowly. Then add D.'],

  // Red Hot Chili Peppers (2)
  ['scar-tissue', 'Scar Tissue', 'Red Hot Chili Peppers', 'standard', 2, 'F Dm C Em | F Dm C Em | Dm F C G | F Dm C Em', 'C Am G Dm', 89, 'Gentle, flowing chords with one barre shape.', 'Loop F to Dm slowly. Use Easy F if needed.'],
  ['otherside', 'Otherside', 'Red Hot Chili Peppers', 'standard', 2, 'Am F C G | Am F C G | Em Am F G | F C G Am', 'Am F C G', 125, 'Steady, flowing open chords with one barre shape.', 'Loop Am to F slowly. Use Easy F if needed.'],

  // Linkin Park (3)
  ['numb', 'Numb', 'Linkin Park', 'standard', 2, 'F#m D A E | F#m D A E | D A E F#m | F#m D A E', 'Em C G D', 111, 'Steady open chords with one barre chord and a big chorus.', 'Loop F#m to D slowly. Use Easy F#m if needed.'],
  ['crawling', 'Crawling', 'Linkin Park', 'standard', 2, 'E5 C5 G5 D5 | E5 C5 G5 D5 | C5 D5 E5 G5 | E5 C5 G5 D5', 'Em C G D', 103, 'Dark standard-tuning power chords with a slow, heavy build.', 'Loop E5 to C5 slowly. Keep the chugs relaxed.'],
  ['faint', 'Faint', 'Linkin Park', 'standard', 3, 'D5 Bb5 C5 A5 | D5 Bb5 C5 A5 | Bb5 C5 D5 A5 | D5 Bb5 C5 D5', 'Em C G D', 136, 'Fast standard-tuning power chords with a driving beat.', 'Loop D5 to Bb5 slowly. Keep the chugs short.'],

  // Papa Roach (2)
  ['scars', 'Scars', 'Papa Roach', 'standard', 2, 'C G Dm F | C G Dm F | F C G Am | C G Dm F', 'C G Dm F', 90, 'Slow, easy open chords with a gentle strum.', 'Loop C to G slowly. Then add Dm and F.'],
  ['she-loves-me-not', 'She Loves Me Not', 'Papa Roach', 'standard', 3, 'Am F Dm Em | Am F Dm Em | C G Am F | Am F Dm Em', 'Am F Dm Em', 119, 'Fast open chords with a few barre shapes.', 'Loop Am to F slowly. Use Easy F if needed.'],

  // Puddle of Mudd (2)
  ['blurry', 'Blurry', 'Puddle of Mudd', 'standard', 3, 'B5 Db5 Eb5 Db5 | B5 Db5 Eb5 Db5 | Gb5 Db5 Eb5 B5 | B5 Db5 Eb5 Db5', 'Em D C G', 79, 'Slow, sad standard-tuning power chords with a big chorus.', 'Loop B5 to Db5 slowly. Keep the chugs soft.'],
  ['she-hates-me', 'She Hates Me', 'Puddle of Mudd', 'standard', 2, 'F Bb C F | F Bb C G | F Bb C Dm | F Bb C F', 'C G Am F', 124, 'Fast, cheeky open chords with two barre shapes.', 'Loop F to Bb slowly. Use Easy F if needed.'],

  // Three Days Grace (2)
  ['animal-i-have-become', 'Animal I Have Become', 'Three Days Grace', 'standard', 3, 'Cm Eb Ab5 Bb | Eb Fm Cm Bb | Cm Bb Eb Ab5 | Fm Gm Ab5 Bb', 'Em G D C', 122, 'Dark barre chords and power chords with a heavy chorus.', 'Loop Cm to Eb slowly. Use easy shapes if needed.'],
  ['never-too-late', 'Never Too Late', 'Three Days Grace', 'standard', 2, 'Dm Bb Am C | Dm Bb Am C | Bb C Dm F | Dm Bb Am C', 'Dm G Am C', 150, 'Steady, sad open chords with a few barre shapes.', 'Loop Dm to Bb slowly. Use easy shapes if needed.'],

  // Breaking Benjamin (1)
  ['breath', 'Breath', 'Breaking Benjamin', 'dropBb', 3, 'F5 Db5 Ab5 Eb5 | F5 Db5 Ab5 Eb5 | Db5 Ab5 Eb5 F5 | F5 Db5 Ab5 Eb5', 'Em C G D', 91, 'Slow Drop Bb power chords with a big, emotional chorus.', 'Tune to Drop Bb with an adult. Loop F5 to Db5 slowly.'],

  // Seether (1)
  ['broken-seether', 'Broken', 'Seether', 'standard', 2, 'Em C D G | Em C D G | C D Em G | Em C D G', 'Em C D G', 124, 'Simple, sad open chords with a steady strum.', 'Loop Em to C slowly. Then add D and G.'],

  // Shinedown (1)
  ['sound-of-madness', 'Sound of Madness', 'Shinedown', 'dropD', 3, 'D5 F5 Bb5 C5 | D5 F5 Bb5 C5 | Bb5 C5 D5 F5 | D5 F5 Bb5 C5', 'Em C G D', 94, 'Drop D power chords with a stomping, heavy groove.', 'Tune to Drop D. Loop D5 to F5 slowly.'],

  // Skillet (1)
  ['monster', 'Monster', 'Skillet', 'dropC', 3, 'C5 Eb5 Ab5 F5 | C5 Eb5 F5 G5 | Ab5 Bb5 C5 Eb5 | C5 Eb5 Ab5 C5', 'Em C G D', 135, 'Drop C power chords with a fast, stomping chorus.', 'Tune to Drop C with an adult. Loop C5 to Eb5 slowly.'],

  // Halestorm (1)
  ['i-miss-the-misery', 'I Miss the Misery', 'Halestorm', 'standard', 3, 'Am C G D | Am C G D | Am C G D | F E G Am', 'Am C G D', 164, 'Fast open chords with a big, shouty chorus.', 'Loop Am to C slowly. Then add G and D.'],

  // Evanescence (1)
  ['bring-me-to-life', 'Bring Me to Life', 'Evanescence', 'standard', 2, 'Em Am G D | Em Am G D | C D Em Bm | Em Am G D', 'Em Am G D', 95, 'Slow, moody chords that build into a big chorus.', 'Loop Em to Am slowly. Use Easy Bm if needed.'],

  // The Pretty Reckless (1)
  ['make-me-wanna-die', 'Make Me Wanna Die', 'The Pretty Reckless', 'standard', 3, 'Em G A B7 | Em G A C | Em G D A | Em G D A', 'Em G A C', 96, 'Dark open chords with a few barre shapes and a sneaky riff.', 'Loop Em to G slowly. Then add A.'],

  // Rise Against (2)
  ['savior', 'Savior', 'Rise Against', 'standard', 2, 'Em G C D | Em G C D | C D Em G | Em G C D', 'Em G C D', 112, 'Fast, bright open chords with a long, driving chorus.', 'Loop Em to G slowly. Then add C and D.', { capo: 'Put a capo on fret 1. Play the same chord shapes below the capo.' }],
  ['prayer-of-the-refugee', 'Prayer of the Refugee', 'Rise Against', 'standard', 3, 'E5 C5 D5 G5 | E5 C5 D5 B5 | C5 D5 E5 G5 | E5 C5 D5 E5', 'Em C G D', 188, 'Very fast standard-tuning power chords with a galloping beat.', 'Loop E5 to C5 slowly. Keep the chugs short.'],

  // Sum 41 (2)
  ['fat-lip', 'Fat Lip', 'Sum 41', 'standard', 3, 'E D A E | E B A E | E B C#m A | E D A E', 'E D A B7', 98, 'Fast pop-punk chords with quick changes and a few barre shapes.', 'Loop E to D slowly. Then add A.'],
  ['in-too-deep', 'In Too Deep', 'Sum 41', 'standard', 2, 'E A E A | E A E A | E B C#m A | E A E A', 'E A B7 Em', 116, 'Bright, fast open chords with one barre chord.', 'Loop E to A slowly. Use Easy C#m if needed.'],

  // Simple Plan (1)
  ['perfect-simple-plan', 'Perfect', 'Simple Plan', 'standard', 2, 'C F C F | C F C F | C G Am F | C F C F', 'C G Am F', 78, 'Slow, sad open chords with a big chorus.', 'Loop C to F slowly. Then add G and Am.', { capo: 'Put a capo on fret 3. Play the same chord shapes below the capo.' }],

  // Jimmy Eat World (1)
  ['the-middle', 'The Middle', 'Jimmy Eat World', 'standard', 2, 'D A G D | D A G D | D A G Em | D A G D', 'D A G Em', 162, 'Fast, bright open chords with a steady punk beat.', 'Loop D to A slowly. Then add G.'],

  // The White Stripes (1)
  ['fell-in-love-with-a-girl', 'Fell in Love with a Girl', 'The White Stripes', 'standard', 2, 'E A B E | E A B E | A E B D | E A B E', 'E A B7 D', 172, 'Very fast garage-punk chords with no time to rest.', 'Loop E to A slowly. Then add B.'],

  // The Strokes (1)
  ['last-nite', 'Last Nite', 'The Strokes', 'standard', 2, 'C F C G | C Dm G Em | F G F G | C F C G', 'C Dm G Em', 104, 'Steady, simple open chords with a light, bouncy strum.', 'Loop C to Dm slowly. Then add G and Em.'],

  // Queens of the Stone Age (1)
  ['no-one-knows', 'No One Knows', 'Queens of the Stone Age', 'standard', 4, 'C5 Eb5 C5 Eb5 | C5 Bb5 G5 C5 | C5 Eb5 G5 Eb5 | Eb5 F5 G5 Bb5', 'Em D C G', 170, 'Very fast standard-tuning power chords with a tricky groove.', 'Loop C5 to Eb5 slowly. Keep the chugs short.'],

  // Muse (1)
  ['plug-in-baby', 'Plug In Baby', 'Muse', 'standard', 3, 'G D F# Bm | G D F# Bm | G Bm F# G | G D F# Bm', 'Em G D A', 136, 'Fast barre chords with a bright, spinning chorus.', 'Loop G to D slowly. Use easy shapes if needed.'],

  // Radiohead (1)
  ['creep-radiohead', 'Creep', 'Radiohead', 'standard', 2, 'G B C Cm | G B C Cm | G B C Cm | G B C Cm', 'G D C Em', 92, 'Slow, quiet chords that burst into a loud chorus.', 'Loop G to B slowly. Use easy shapes if needed.'],

  // Led Zeppelin (1)
  ['whole-lotta-love', 'Whole Lotta Love', 'Led Zeppelin', 'standard', 2, 'E E D E | E D E D | E D E D | E D A E', 'E D A', 92, 'A heavy, repeating riff with a long, wild middle section.', 'Loop E to D slowly. Then add A.'],

  // Black Sabbath (1)
  ['iron-man', 'Iron Man', 'Black Sabbath', 'standard', 2, 'B5 D5 E5 G5 | B5 D5 E5 G5 | E5 D5 B5 E5 | B5 D5 E5 B5', 'Em D G A', 76, 'Slow, heavy power chords with a famous, stomping riff.', 'Loop B5 to D5 slowly. Keep the chugs even.'],

  // Ozzy Osbourne (1)
  ['mr-crowley', 'Mr. Crowley', 'Ozzy Osbourne', 'standard', 3, 'Dm Bb C Dm | Dm Bb C Dm | Dm C Bb A | Dm Bb C Dm', 'Dm Am C A', 94, 'Dark barre chords with fast changes and a long solo section.', 'Loop Dm to Bb slowly. Use easy shapes if needed.'],

  // Iron Maiden (2)
  ['the-trooper', 'The Trooper', 'Iron Maiden', 'standard', 3, 'Em D C D | Em D C D | D Em D Em | Em D C B7', 'Em D C B7', 160, 'Fast, galloping chords with a huge, soaring chorus.', 'Loop Em to D slowly. Then add C.'],
  ['run-to-the-hills', 'Run to the Hills', 'Iron Maiden', 'standard', 3, 'G5 C5 D5 G5 | G5 C5 D5 Em | C D G Em | Em C D B5', 'Em C G D', 164, 'Fast power chords and open chords with a galloping beat.', 'Loop G5 to C5 slowly. Then add D5.'],

  // Judas Priest (1)
  ['breaking-the-law', 'Breaking the Law', 'Judas Priest', 'standard', 2, 'A5 C5 G5 A5 | A5 C5 G5 A5 | A5 A5 C5 G5 | A5 C5 G5 A5', 'Em G D A', 100, 'Simple, stomping power chords with a big, singable riff.', 'Loop A5 to C5 slowly. Keep the chugs short.'],

  // Motörhead (1)
  ['ace-of-spades', 'Ace of Spades', 'Motörhead', 'standard', 3, 'E5 B5 A5 E5 | E5 B5 A5 E5 | E5 B5 A5 D5 | E5 B5 A5 E5', 'Em D C G', 140, 'Fast, dirty rock and roll power chords with no breaks.', 'Loop E5 to B5 slowly. Keep the chugs short.'],

  // Guns N' Roses (2)
  ['sweet-child-o-mine', "Sweet Child o' Mine", "Guns N' Roses", 'standard', 3, 'D C G D | D C G D | A C D A | Em G A Em', 'D C G A', 125, 'Long song with open chords and a slow, singing middle section.', 'Loop D to C slowly. Then add G.'],
  ['welcome-to-the-jungle', 'Welcome to the Jungle', "Guns N' Roses", 'standard', 3, 'A E C D | A E C D | C D E B7 | A E C D', 'A E C D', 124, 'Fast, raw open chords with a few barre shapes and a long solo.', 'Loop A to E slowly. Then add C and D.'],

  // Van Halen (1)
  ['aint-talkin-bout-love', "Ain't Talkin' 'bout Love", 'Van Halen', 'standard', 2, 'Am G E5 Am | Am G E5 C | Am G C E5 | Am G E5 Am', 'Am G Em C', 139, 'Tight, simple chords with a fast, nervous strum.', 'Loop Am to G slowly. Then add E5.'],

  // Aerosmith (1)
  ['sweet-emotion', 'Sweet Emotion', 'Aerosmith', 'standard', 2, 'A D A D | A C G D | A D A D | A C G D', 'A D C G', 96, 'Slow, groovy open chords with a long, talk-box intro.', 'Loop A to D slowly. Then add C and G.'],

  // Everclear (1)
  ['santa-monica', 'Santa Monica', 'Everclear', 'standard', 2, 'G Em G Em | G Em C D | C D G Em | G Em C D', 'G Em C D', 100, 'Bright, steady open chords with a big, singable chorus.', 'Loop G to Em slowly. Then add C and D.'],

  // Lit (1)
  ['my-own-worst-enemy', 'My Own Worst Enemy', 'Lit', 'standard', 2, 'E B A B | E B A E | E B A F#m | E B A B', 'E B7 A Em', 103, 'Fast, bouncy pop-punk chords with a shouty chorus.', 'Loop E to B slowly. Then add A.'],

  // The Cranberries (1)
  ['zombie', 'Zombie', 'The Cranberries', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 84, 'Slow, heavy open chords with a huge, sad chorus.', 'Loop Em to C slowly. Then add G and D.'],

  // Hole (1)
  ['celebrity-skin', 'Celebrity Skin', 'Hole', 'standard', 3, 'A C#5 F#5 A | D A D A | A C#5 F#5 A | D A D A', 'Em G D A', 134, 'Bright, fast power chords with a sneaky verse strum.', 'Loop A to C#5 slowly. Keep the chugs short.'],

  // Garbage (1)
  ['i-think-im-paranoid', "I Think I'm Paranoid", 'Garbage', 'standard', 2, 'Gm F Eb C | Gm F Eb C | Bb F Bb Dm | Gm F Eb C', 'Em D C G', 115, 'Dark, smooth chords with a steady, moody groove.', 'Loop Gm to F slowly. Use easy shapes if needed.']
];

export const EXPANSION2_KEYS = {
  'the-heretic-anthem': 'F minor',
  'my-plague': 'A minor',
  'pulse-of-the-maggots': 'G major',
  'killpop': 'C# minor',
  'spiders': 'B minor',
  'nero-forte': 'B minor',
  'wake-up': 'G major',
  'fistful-of-steel': 'G major',
  'township-rebellion': 'D minor',
  'born-of-a-broken-man': 'D major',
  'the-memory-remains': 'Eb minor',
  'until-it-sleeps': 'A minor',
  'im-broken': 'G major',
  'floods': 'Db major',
  'for-those-about-to-rock': 'E major',
  'whole-lotta-rosie': 'A major',
  'blew': 'E minor',
  'school': 'E major',
  'given-to-fly': 'G major',
  'do-the-evolution': 'G minor',
  'burden-in-my-hand': 'C Mixolydian',
  'the-day-i-tried-to-live': 'E Mixolydian',
  'we-die-young': 'C# minor',
  'sea-of-sorrow': 'F# major',
  'sex-type-thing': 'E major',
  'vasoline': 'G major',
  'machinehead': 'E major',
  'glycerine': 'F major',
  'tomorrow': 'D major',
  'anas-song': 'G minor',
  '1979-smashing-pumpkins': 'Eb major',
  'tonight-tonight': 'Gb major',
  'say-it-aint-so': 'C minor / Eb major',
  'undone-sweater-song': 'F# major',
  'scar-tissue': 'F major',
  'otherside': 'A minor',
  'numb': 'F# minor',
  'crawling': 'E minor',
  'faint': 'D minor',
  'scars': 'C major',
  'she-loves-me-not': 'A minor',
  'blurry': 'Eb minor',
  'she-hates-me': 'F major',
  'animal-i-have-become': 'C minor',
  'never-too-late': 'F major',
  'breath': 'F minor',
  'broken-seether': 'E minor',
  'sound-of-madness': 'D minor',
  'monster': 'C minor',
  'i-miss-the-misery': 'A minor',
  'bring-me-to-life': 'E minor',
  'make-me-wanna-die': 'E minor',
  'savior': 'F minor',
  'prayer-of-the-refugee': 'E minor',
  'fat-lip': 'E major',
  'in-too-deep': 'E major',
  'perfect-simple-plan': 'Eb major',
  'the-middle': 'D major',
  'fell-in-love-with-a-girl': 'E major',
  'last-nite': 'C major',
  'no-one-knows': 'C minor',
  'plug-in-baby': 'B minor',
  'creep-radiohead': 'G major',
  'whole-lotta-love': 'E Mixolydian',
  'iron-man': 'E minor',
  'mr-crowley': 'D minor',
  'the-trooper': 'E minor',
  'run-to-the-hills': 'G major',
  'breaking-the-law': 'A major',
  'ace-of-spades': 'E major',
  'sweet-child-o-mine': 'Db major',
  'welcome-to-the-jungle': 'Ab major',
  'aint-talkin-bout-love': 'A minor',
  'sweet-emotion': 'A major',
  'santa-monica': 'G major',
  'my-own-worst-enemy': 'E major',
  'zombie': 'E minor',
  'celebrity-skin': 'A major',
  'i-think-im-paranoid': 'D minor'
};
