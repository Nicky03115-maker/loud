// Catalog definitions for the 78 new songs added in the sixth library expansion.
// Same tuple shape as DEFS in song-catalog.js:
// [id, title, artist, tuning, level, main progression, easy chords, bpm, hard, learn, options]
// Every song here is written for standard tuning so it can be played on an acoustic guitar.
// Original lower tunings and capo notes are written in the matching chart in song-expansion6-charts.js.

export const EXPANSION6_DEFS = [
  // Slipknot (12)
  ['eeyore', 'Eeyore', 'Slipknot', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 E5 | E5 G5 A5 B5', 'Em G D A', 135, 'A slow, heavy Drop B-style riff that builds into fast chugging.', 'Chug E5 slowly. Add G5 when the low chug is even.', { key: 'E minor' }],
  ['butchers-hook', "Butcher's Hook", 'Slipknot', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 F5 E5 | C5 D5 E5 F5 | E5 G5 A5 B5', 'Em G D A', 135, 'Heavy low power chords with a dark, lurching groove.', 'Loop E5 to F5 slowly. Keep every chug short.', { key: 'E minor' }],
  ['all-hope-is-gone', 'All Hope Is Gone', 'Slipknot', 'standard', 4, 'B5 B5 D5 D5 | B5 B5 D5 D5 | G5 A5 B5 B5 | B5 D5 E5 F#5', 'Em G D A', 140, 'A big, heavy Drop B-style riff with tight changes.', 'Loop B5 to D5 slowly. Count every beat.', { key: 'B minor' }],
  ['child-of-burning-time', 'Child of Burning Time', 'Slipknot', 'standard', 4, 'E5 F5 E5 E5 | E5 F5 E5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 125, 'A slow, dark low-tuning song with a heavy chorus.', 'Start with E5 alone. Add F5 when it feels clean.', { key: 'E minor' }],
  ['aov', 'AOV', 'Slipknot', 'standard', 4, 'B5 B5 D5 B5 | B5 B5 D5 B5 | G5 A5 B5 B5 | B5 D5 E5 F#5', 'Em G D A', 150, 'Fast, tight low power chords with a big chorus.', 'Start at half speed. Loop B5 to D5.', { key: 'B minor' }],
  ['nomadic', 'Nomadic', 'Slipknot', 'standard', 4, 'D5 F5 D5 D5 | D5 F5 D5 D5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 120, 'A stomping, low-tuning groove with a tense chorus.', 'Chug D5 slowly. Add F5 next.', { key: 'D minor' }],
  ['red-flag', 'Red Flag', 'Slipknot', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 145, 'Fast, angry power chords with quick changes.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],
  ['hive-mind', 'Hive Mind', 'Slipknot', 'standard', 4, 'B5 B5 C5 B5 | B5 B5 C5 B5 | G5 A5 B5 B5 | B5 D5 E5 F#5', 'Em G D A', 150, 'A buzzing low riff with tight, fast changes.', 'Chug B5 slowly. Add C5 when it feels clean.', { key: 'B minor' }],
  ['warranty', 'Warranty', 'Slipknot', 'standard', 4, 'E5 G5 E5 E5 | E5 G5 E5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 130, 'A heavy, grinding riff with a sharp chorus.', 'Loop E5 to G5 slowly. Keep the low strings muted.', { key: 'E minor' }],
  ['de-sade', 'De Sade', 'Slipknot', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 F5 E5 | C5 D5 E5 F5 | E5 G5 A5 B5', 'Em G D A', 150, 'Fast low power chords with a dark, dramatic feel.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],
  ['adderall', 'Adderall', 'Slipknot', 'standard', 2, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 100, 'A slow, melodic song with clean changes and space.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ['the-chapeltown-rag', 'The Chapeltown Rag', 'Slipknot', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 F5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 180, 'Very fast low chugs with sharp changes.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],

  // Limp Bizkit (3)
  ['counterfeit', 'Counterfeit', 'Limp Bizkit', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 100, 'A tense, bouncy riff with tight low chugs.', 'Loop E5 to G5 slowly. Keep the rests clean.', { key: 'E minor' }],
  ["livin-it-up", "Livin' It Up", 'Limp Bizkit', 'standard', 3, 'D5 D5 F5 D5 | D5 D5 F5 D5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A funky, stop-start groove with quick power-chord changes.', 'Chug D5 slowly. Add F5 next.', { key: 'D minor' }],
  ['build-a-bridge', 'Build a Bridge', 'Limp Bizkit', 'standard', 2, 'Em C G D | Em C G D | Am Em C D | Em C G D', 'Em C G D', 80, 'A slow, quiet song with clean chords and space.', 'Loop Em to C slowly. Let each chord ring.', { key: 'E minor' }],

  // Audioslave (3)
  ['what-you-are', 'What You Are', 'Audioslave', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 110, 'A heavy, groovy riff with clean changes in the chorus.', 'Loop E5 to G5 slowly. Keep the low chugs even.', { key: 'E minor' }],
  ['out-of-exile', 'Out of Exile', 'Audioslave', 'standard', 2, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 120, 'A big, open rock strum with clean chord changes.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ["heavens-dead", "Heaven's Dead", 'Audioslave', 'standard', 2, 'Am F C G | Am F C G | Dm Am F G | Am F C G', 'Am F C G', 70, 'A slow, quiet ballad with open chords.', 'Strum Am to F slowly. Then add C and G.', { key: 'A minor' }],

  // Staind (3)
  ['right-here', 'Right Here', 'Staind', 'standard', 2, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 90, 'A slow, moody rock song with clean open chords.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ['epiphany', 'Epiphany', 'Staind', 'standard', 2, 'D A G A | D A G A | Bm G D A | D A G A', 'D A G A', 90, 'A slow, emotional song with a big, open chorus.', 'Loop D to A slowly. Then add G and Bm when ready.', { key: 'D major' }],
  ['believe', 'Believe', 'Staind', 'standard', 3, 'D5 D5 F5 D5 | D5 D5 F5 D5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A heavy riff with a quiet start and a loud chorus.', 'Chug D5 slowly. Add F5 next.', { key: 'D minor' }],

  // Godsmack (3)
  ['straight-out-of-line', 'Straight Out of Line', 'Godsmack', 'standard', 3, 'D5 D5 F5 D5 | D5 D5 F5 D5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A dark, heavy riff with a tight, steady groove.', 'Loop D5 to F5 slowly. Keep the chugs short.', { key: 'D minor' }],
  ['when-legends-rise', 'When Legends Rise', 'Godsmack', 'standard', 2, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 140, 'A bright, driving rock strum with a big chorus.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ['sick-of-life', 'Sick of Life', 'Godsmack', 'standard', 3, 'D5 D5 F5 D5 | D5 D5 F5 D5 | C5 D5 F5 G5 | D5 F5 D5 D5', 'Dm F C G', 120, 'A low, tense riff with tight power-chord changes.', 'Chug D5 slowly. Add F5 next.', { key: 'D minor' }],

  // Five Finger Death Punch (3)
  ['jekyll-and-hyde', 'Jekyll and Hyde', 'Five Finger Death Punch', 'standard', 3, 'E5 E5 F5 E5 | E5 E5 F5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 130, 'A heavy, stomping riff with a sharp chorus.', 'Loop E5 to F5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['wash-it-all-away', 'Wash It All Away', 'Five Finger Death Punch', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 120, 'A dark, heavy song with a big, open chorus.', 'Chug E5 slowly. Add G5 next.', { key: 'E minor' }],
  ['never-enough', 'Never Enough', 'Five Finger Death Punch', 'standard', 3, 'D5 D5 F5 D5 | D5 D5 F5 D5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 140, 'A tight, driving metal riff with quick changes.', 'Loop D5 to F5 slowly. Keep the low strings muted.', { key: 'D minor' }],

  // Ice Nine Kills (3)
  ['the-shower-scene', 'The Shower Scene', 'Ice Nine Kills', 'standard', 3, 'E5 E5 F5 E5 | E5 E5 F5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 150, 'A fast metalcore riff with a dramatic chorus.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],
  ['rainy-day', 'Rainy Day', 'Ice Nine Kills', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 140, 'A dark, melodic metal riff with tight low chugs.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],
  ['the-jig-is-up', 'The Jig Is Up', 'Ice Nine Kills', 'standard', 4, 'D5 D5 F5 D5 | D5 D5 F5 D5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 160, 'A fast, punchy riff with quick power-chord changes.', 'Start at half speed. Loop D5 to F5.', { key: 'D minor' }],

  // Slayer (3)
  ['south-of-heaven', 'South of Heaven', 'Slayer', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 G5 E5 | D5 E5 G5 A5 | E5 G5 A5 B5', 'Em G D A', 100, 'A slow, heavy riff that must stay tight and even.', 'Chug E5 slowly. Add G5 when it feels clean.', { key: 'E minor' }],
  ['angel-of-death', 'Angel of Death', 'Slayer', 'standard', 4, 'E5 F5 E5 F5 | E5 F5 E5 F5 | E5 G5 F5 E5 | E5 G5 A5 B5', 'Em G D A', 180, 'Very fast thrash chugs with sharp changes.', 'Start very slowly. Loop E5 to F5 before adding G5.', { key: 'E minor' }],
  ['seasons-in-the-abyss', 'Seasons in the Abyss', 'Slayer', 'standard', 4, 'D5 F5 D5 D5 | D5 F5 D5 D5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A dark, heavy riff with a slow, patient build.', 'Chug D5 slowly. Add F5 next.', { key: 'D minor' }],

  // Megadeth (3)
  ['peace-sells', 'Peace Sells', 'Megadeth', 'standard', 4, 'E5 E5 E5 D5 | E5 E5 E5 D5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 140, 'A famous, driving bass-style riff with tight power chords.', 'Loop E5 to D5 slowly. Count every beat.', { key: 'E minor' }],
  ['a-tout-le-monde', 'A Tout le Monde', 'Megadeth', 'standard', 2, 'Dm Bb F C | Dm Bb F C | Bb C Dm Dm | Dm Bb F C', 'Dm F C G', 80, 'A slow, sad ballad with clean chords and a big chorus.', 'Loop Dm to Bb slowly. Use easy shapes if needed.', { key: 'D minor' }],
  ['holy-wars-the-punishment-due', 'Holy Wars... The Punishment Due', 'Megadeth', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 F5 E5 | E5 G5 A5 B5 | E5 G5 F5 E5', 'Em G D A', 180, 'Very fast thrash metal with quick changes and stamina.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],

  // Anthrax (3)
  ['madhouse', 'Madhouse', 'Anthrax', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 160, 'A fast thrash riff with a big, singalong chorus.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['antisocial', 'Antisocial', 'Anthrax', 'standard', 3, 'E5 E5 G5 A5 | E5 E5 G5 A5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 145, 'A bouncing, punky metal riff with quick changes.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],
  ['i-am-the-law', 'I Am the Law', 'Anthrax', 'standard', 4, 'E5 F5 E5 F5 | E5 F5 E5 F5 | E5 G5 A5 B5 | E5 G5 F5 E5', 'Em G D A', 165, 'Fast, tight thrash chugs with a big chorus.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],

  // Mötley Crüe (3)
  ['dr-feelgood', 'Dr. Feelgood', 'Mötley Crüe', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 140, 'A sleazy, strutting riff with a big chorus.', 'Loop E5 to G5 slowly. Keep the chugs even.', { key: 'E minor' }],
  ['home-sweet-home', 'Home Sweet Home', 'Mötley Crüe', 'standard', 1, 'C G Am F | C G Am F | Dm Am F G | C G Am F', 'C G Am F', 75, 'A slow, gentle ballad with easy open chords.', 'Strum C to G slowly. Then add Am and F.', { key: 'C major' }],
  ['girls-girls-girls', 'Girls, Girls, Girls', 'Mötley Crüe', 'standard', 3, 'E5 G5 A5 G5 | E5 G5 A5 G5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 145, 'A fast, sleazy rock riff with a strong chorus.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],

  // Def Leppard (3)
  ['photograph', 'Photograph', 'Def Leppard', 'standard', 2, 'G D Em C | G D Em C | C D Em Em | G D Em C', 'G D Em C', 125, 'A bright, big rock strum with clean chord changes.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],
  ['bringin-on-the-heartbreak', "Bringin' On the Heartbreak", 'Def Leppard', 'standard', 2, 'Am F C G | Am F C G | Dm Am F G | Am F C G', 'Am F C G', 100, 'A slow, emotional rock ballad with clean chords.', 'Loop Am to F slowly. Then add C and G.', { key: 'A minor' }],
  ['animal-def-leppard', 'Animal', 'Def Leppard', 'standard', 3, 'E5 E5 G5 A5 | E5 E5 G5 A5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 120, 'A big rock riff with a driving beat and a strong chorus.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],

  // Scorpions (3)
  ['wind-of-change', 'Wind of Change', 'Scorpions', 'standard', 1, 'C G Am F | C G Am F | Dm Am F G | C G Am F', 'C G Am F', 75, 'A slow, gentle song with easy open chords.', 'Strum C to G slowly. Then add Am and F.', { key: 'C major' }],
  ['still-loving-you', 'Still Loving You', 'Scorpions', 'standard', 2, 'Am F C G | Am F C G | Dm Am F G | Am F C G', 'Am F C G', 65, 'A slow, dramatic ballad with a big, open chorus.', 'Loop Am to F slowly. Let each chord ring.', { key: 'A minor' }],
  ['no-one-like-you', 'No One Like You', 'Scorpions', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 125, 'A bright, driving rock riff with a strong chorus.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Whitesnake (2)
  ['is-this-love', 'Is This Love', 'Whitesnake', 'standard', 2, 'G D Em C | G D Em C | Am C G D | G D Em C', 'G D Em C', 80, 'A slow, bluesy ballad with clean open chords.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],
  ['still-of-the-night', 'Still of the Night', 'Whitesnake', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 140, 'A fast, dramatic metal riff with a big ending.', 'Loop E5 to G5 slowly. Count every beat.', { key: 'E minor' }],

  // Van Halen (2)
  ['panama', 'Panama', 'Van Halen', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 145, 'A fast, bouncy riff with a big, fun chorus.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ["runnin-with-the-devil", "Runnin' with the Devil", 'Van Halen', 'standard', 3, 'E5 E5 D5 E5 | E5 E5 D5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 95, 'A slow, stomping riff that must stay tight.', 'Chug E5 slowly. Add D5 next.', { key: 'E minor' }],

  // AC/DC (2)
  ['the-jack', 'The Jack', 'AC/DC', 'standard', 2, 'E A E A | E A E B7 | A B7 E E | E A E B7', 'E A B7 E', 120, 'A slow, bluesy rock strum with easy chords.', 'Loop E to A slowly. Then add B7.', { key: 'E major' }],
  ['shot-down-in-flames', 'Shot Down in Flames', 'AC/DC', 'standard', 2, 'A A G D | A A G D | A G D A | A G D A', 'A G D A', 145, 'A fast, driving rock strum with a big chorus.', 'Loop A to G slowly. Then add D.', { key: 'A major' }],

  // Motörhead (2)
  ['bomber', 'Bomber', 'Motörhead', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 145, 'A fast, dirty rock riff with a heavy beat.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['whorehouse-blues', 'Whorehouse Blues', 'Motörhead', 'standard', 1, 'E E A E | E E A E | A A E E | E A B7 E', 'E A B7 E', 100, 'A slow acoustic blues with easy open chords.', 'Loop E to A slowly. Then add B7.', { key: 'E major' }],

  // Journey (2)
  ["dont-stop-believin", "Don't Stop Believin'", 'Journey', 'standard', 2, 'G D Em C | G D Em C | G D Em C | Em C G D', 'G D Em C', 120, 'A steady, bright rock strum with clean chord changes.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],
  ['faithfully', 'Faithfully', 'Journey', 'standard', 2, 'C G Am F | C G Am F | F C G Am | Am F C G', 'C G Am F', 70, 'A slow, gentle ballad with clean open chords.', 'Strum C to G slowly. Then add Am and F.', { key: 'C major' }],

  // Cream (2)
  ['sunshine-of-your-love', 'Sunshine of Your Love', 'Cream', 'standard', 2, 'D C D C | D C D C | G D C D | D C D C', 'D C G D', 115, 'A slow, heavy blues-rock riff that must stay even.', 'Loop D to C slowly. Then add G.', { key: 'D major' }],
  ['white-room', 'White Room', 'Cream', 'standard', 2, 'D C G D | D C G D | G C D D | D C G D', 'D C G D', 110, 'A bluesy rock strum with a big, open chorus.', 'Loop D to C slowly. Then add G.', { key: 'D major' }],

  // The Rolling Stones (2)
  ['paint-it-black', 'Paint It Black', 'The Rolling Stones', 'standard', 2, 'Em B7 Em B7 | Em B7 Em B7 | G D Em Em | G D A Em', 'Em B7 G D', 160, 'A fast, dark strum with a tense feel.', 'Loop Em to B7 slowly. Then add G and D.', { key: 'E minor' }],
  ['wild-horses', 'Wild Horses', 'The Rolling Stones', 'standard', 1, 'G Am G Am | G Am C D | G Am C D | Am C G D', 'G Am C D', 75, 'A slow, gentle acoustic strum with easy chords.', 'Strum G to Am slowly. Then add C and D.', { key: 'G major' }],

  // The Clash (2)
  ['should-i-stay-or-should-i-go', 'Should I Stay or Should I Go', 'The Clash', 'standard', 2, 'D D G D | D D G D | G A D D | D G A D', 'D G A D', 115, 'A simple, punchy punk strum with easy chords.', 'Loop D to G slowly. Then add A.', { key: 'D major' }],
  ['london-calling', 'London Calling', 'The Clash', 'standard', 2, 'Em Em G Em | Em Em G Em | C D Em G | Em G C D', 'Em G C D', 140, 'A driving punk rock strum with clean changes.', 'Loop Em to G slowly. Then add C and D.', { key: 'E minor' }],

  // Ramones (2)
  ['blitzkrieg-bop', 'Blitzkrieg Bop', 'Ramones', 'standard', 1, 'A A D E | A A D E | A D E A | A D E A', 'A D E A', 160, 'A fast, fun punk strum with three easy chords.', 'Loop A to D slowly. Then add E.', { key: 'A major' }],
  ['i-wanna-be-sedated', 'I Wanna Be Sedated', 'Ramones', 'standard', 1, 'G G C G | G G C G | C D G G | G C D G', 'G C D G', 160, 'A fast punk strum with three easy chords.', 'Loop G to C slowly. Then add D.', { key: 'G major' }],

  // Sex Pistols (2)
  ['anarchy-in-the-uk', 'Anarchy in the U.K.', 'Sex Pistols', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 140, 'A fast, raw punk riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['pretty-vacant', 'Pretty Vacant', 'Sex Pistols', 'standard', 3, 'E5 G5 A5 G5 | E5 G5 A5 G5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 150, 'A fast punk riff with a sneering, bouncy feel.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],

  // Everclear (2)
  ['wonderful', 'Wonderful', 'Everclear', 'standard', 2, 'C G Am F | C G Am F | F C G Am | Am F C G', 'C G Am F', 90, 'A steady rock strum with clean open chords.', 'Loop C to G slowly. Then add Am and F.', { key: 'C major' }],
  ['i-will-buy-you-a-new-life', 'I Will Buy You a New Life', 'Everclear', 'standard', 2, 'G D Em C | G D Em C | C D Em Em | Am C G D', 'G D Em C', 130, 'A bright, upbeat rock strum with easy chords.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],

  // Lit (2)
  ['miserable', 'Miserable', 'Lit', 'standard', 2, 'G D Em C | G D Em C | C D Em Em | Am C G D', 'G D Em C', 140, 'A fast, bright punk strum with clean changes.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],
  ['a-place-in-the-sun', 'A Place in the Sun', 'Lit', 'standard', 2, 'D A G D | D A G D | G A D D | D A G D', 'D A G D', 140, 'A bouncy pop-punk strum with easy open chords.', 'Loop D to A slowly. Then add G.', { key: 'D major' }],

  // Bowling for Soup (2)
  ['1985', '1985', 'Bowling for Soup', 'standard', 2, 'G D Em C | G D Em C | C D Em Em | G D Em C', 'G D Em C', 140, 'A bright, fast pop-punk strum with clean changes.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],
  ['girl-all-the-bad-guys-want', 'Girl All the Bad Guys Want', 'Bowling for Soup', 'standard', 2, 'D A G A | D A G A | Bm G D A | D A G A', 'D A G A', 150, 'A fast pop-punk strum with easy open chords.', 'Loop D to A slowly. Then add G and Bm when ready.', { key: 'D major' }],

  // Jimmy Eat World (2)
  ['sweetness', 'Sweetness', 'Jimmy Eat World', 'standard', 3, 'E5 E5 G5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 150, 'A driving emo-rock riff with a big, bright chorus.', 'Loop E5 to G5 slowly. Keep the chugs even.', { key: 'E minor' }],
  ['hear-you-me', 'Hear You Me', 'Jimmy Eat World', 'standard', 1, 'C G Am F | C G Am F | F C G Am | Am F C G', 'C G Am F', 75, 'A slow, gentle acoustic ballad with open chords.', 'Strum C to G slowly. Then add Am and F.', { key: 'C major' }],

  // The All-American Rejects (2)
  ['move-along', 'Move Along', 'The All-American Rejects', 'standard', 3, 'E5 E5 G5 E5 | E5 G5 D5 A5 | E5 G5 D5 A5 | E5 G5 D5 A5', 'Em G D A', 160, 'A fast, driving rock riff with a big chorus.', 'Loop E5 to G5 slowly. Keep the strum steady.', { key: 'E minor' }],
  ['dirty-little-secret', 'Dirty Little Secret', 'The All-American Rejects', 'standard', 2, 'G D Em C | G D Em C | C D Em Em | G D Em C', 'G D Em C', 150, 'A bright, fast pop-rock strum with clean changes.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }]
];

export const EXPANSION6_KEYS = Object.fromEntries(
  EXPANSION6_DEFS.map((def) => [def[0], def[10] && def[10].key]).filter((pair) => pair[1])
);
