// Catalog definitions for the 72 new songs added in the big library expansion.
// Same tuple shape as DEFS in song-catalog.js:
// [id, title, artist, tuning, level, main progression, easy chords, bpm, hard, learn, options]

export const EXPANSION_DEFS = [
  // Slipknot (8)
  ['eyeless', 'Eyeless', 'Slipknot', 'dropB', 4, 'B5 B5 D5 D5 | B5 B5 C5 C5 | B5 B5 D5 D5 | C5 C5 B5 B5', 'Em G D A', 112, 'Fast Drop B riff with tight palm mutes and sudden stops.', 'Tune to Drop B with an adult. Chug B5 slowly and keep it short.'],
  ['disasterpiece', 'Disasterpiece', 'Slipknot', 'dropB', 4, 'B5 C5 B5 C5 | B5 C5 B5 C5 | D5 C5 B5 B5 | B5 C5 B5 C5', 'Em G D A', 108, 'Long, heavy Drop B song with fast stops and starts.', 'Tune to Drop B with an adult. Loop B5 to C5 slowly.'],
  ['vermilion', 'Vermilion', 'Slipknot', 'dropB', 4, 'G#5 B5 F#5 A5 | G#5 B5 F#5 A5 | G#5 B5 F#5 A5 | B5 F#5 A5 B5', 'Em G D A', 143, 'Long Drop B song with steady, ringing chords.', 'Tune to Drop B with an adult. Loop G#5 to B5 slowly.'],
  ['dead-memories', 'Dead Memories', 'Slipknot', 'dropB', 3, 'E5 G5 F5 E5 | E5 G5 F5 E5 | E5 G5 B5 E5 | A5 E5 G5 D5', 'Em G D A', 130, 'Mid-tempo Drop B chords with a big, clean chorus.', 'Tune to Drop B with an adult. Loop E5 to G5 slowly.'],
  ['sulfur', 'Sulfur', 'Slipknot', 'dropB', 4, 'D5 C#5 D5 E5 | D5 C#5 D5 E5 | A5 G#5 F#5 B5 | D5 C#5 D5 E5', 'Em G D A', 105, 'Slow Drop B riff with ringing notes and a big chorus.', 'Tune to Drop B with an adult. Loop D5 to C#5 slowly.'],
  ['custer', 'Custer', 'Slipknot', 'dropB', 4, 'E5 F5 E5 F5 | E5 F5 E5 F5 | C5 A5 E5 F5 | D5 E5 C5 A5', 'Em G D A', 140, 'Very fast Drop B chugs with a bouncy chorus.', 'Tune to Drop B with an adult. Loop E5 to F5 slowly.'],
  ['left-behind', 'Left Behind', 'Slipknot', 'dropB', 4, 'C5 B5 F5 D5 | G5 C5 F5 D5 | C5 B5 F5 D5 | G5 C5 F5 B5', 'Em G D A', 157, 'Fast Drop B chords with a long, driving chorus.', 'Tune to Drop B with an adult. Loop C5 to B5 slowly.'],
  ['unsainted', 'Unsainted', 'Slipknot', 'dropB', 3, 'B5 D5 G5 F#5 | B5 D5 G5 F#5 | B5 D5 G5 A5 | B5 D5 G5 F#5', 'Em G D A', 102, 'Long Drop B song with a slow, heavy chorus.', 'Tune to Drop B with an adult. Loop B5 to D5 slowly.'],

  // Rage Against The Machine (4)
  ['freedom-ratm', 'Freedom', 'Rage Against The Machine', 'dropD', 3, 'D5 F5 G5 A5 | D5 F5 G5 A5 | D5 C5 F5 G5 | D5 C5 F5 D5', 'Em G D A', 114, 'Long Drop D groove with a tight, repeating riff.', 'Tune to Drop D. Loop D5 to F5 slowly.'],
  ['down-rodeo', 'Down Rodeo', 'Rage Against The Machine', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | E5 G5 A5 G5 | E5 G5 A5 E5', 'Em G A D', 85, 'Slow, loose groove with a steady two-chord chorus.', 'Loop E5 to G5 slowly. Keep the chugs relaxed.'],
  ['calm-like-a-bomb', 'Calm Like a Bomb', 'Rage Against The Machine', 'standard', 3, 'B7 Bm A G | D Em G A | B7 Bm A G | D A G D', 'G D Em A', 150, 'Fast changes with barre chords and a driving beat.', 'Loop B7 to Bm slowly. Use Easy Bm if needed.'],
  ['no-shelter', 'No Shelter', 'Rage Against The Machine', 'dropD', 3, 'G5 A5 G5 A5 | G5 A5 G5 A5 | E5 D5 G5 A5 | E5 D5 G5 A5', 'Em G A D', 99, 'Heavy Drop D riff with a tight, marching beat.', 'Tune to Drop D. Loop G5 to A5 slowly.'],

  // Metallica (4)
  ['battery', 'Battery', 'Metallica', 'standard', 4, 'Em E5 G5 A5 | Em E5 G5 A5 | E5 E5 G5 A5 | Bb5 A5 G5 E5', 'Em G A D', 98, 'Fast thrash chugs with quick changes and a clean bridge.', 'Loop E5 to G5 at half speed. Keep the chugs short.'],
  ['welcome-home-sanitarium', 'Welcome Home (Sanitarium)', 'Metallica', 'standard', 3, 'Em C/E G A | Em C/E G B | D A B Em | C D Em Em', 'Em C G D', 112, 'Long song with clean open chords, barre chords and a big chorus.', 'Loop Em to C/E slowly. Let each chord ring.'],
  ['harvester-of-sorrow', 'Harvester of Sorrow', 'Metallica', 'standard', 4, 'E5 E5 F5 F5 | E5 G5 F5 E5 | E5 E5 F5 F5 | E5 G5 F5 Bb5', 'Em F G A', 140, 'Slow, heavy chugs with odd snare accents.', 'Loop E5 to F5 slowly. Keep the rests quiet.'],
  ['orion', 'Orion', 'Metallica', 'standard', 5, 'E Bm B E | Am D B A | Bm E B E | Am E A E', 'Em G D A', 128, 'Long instrumental with many sections, clean arpeggios and fast riffs.', 'Loop E to Bm slowly. Use Easy Bm if needed.'],

  // Pantera (4)
  ['cemetery-gates', 'Cemetery Gates', 'Pantera', 'standard', 3, 'F#m A E D | F#m A E D | A5 F#5 E5 D5 | A5 F#5 E5 D5', 'Em G D A', 146, 'Long song with clean opening chords and heavy power-chord choruses.', 'Loop F#m to A slowly. Use Easy F#m if needed.'],
  ['mouth-for-war', 'Mouth for War', 'Pantera', 'standard', 4, 'Eb5 Bb5 Eb5 Bb5 | Eb5 Bb5 Eb5 Bb5 | Ab5 Bb5 Eb5 Eb5 | F5 Eb5 Bb5 Eb5', 'Em D C G', 160, 'Fast standard-tuning power chords with a tight gallop.', 'Chug Eb5 slowly. Keep it short and tight.'],
  ['this-love', 'This Love', 'Pantera', 'standard', 3, 'F5 Ab5 Db5 Eb5 | F5 Ab5 Db5 Eb5 | F5 Ab5 Db5 C5 | F5 Ab5 Db5 Eb5', 'Am F C G', 103, 'Slow, heavy groove with tight, stop-start accents.', 'Loop F5 to Ab5 slowly. Keep the rests clean.'],
  ['five-minutes-alone', '5 Minutes Alone', 'Pantera', 'standard', 4, 'D5 F5 D5 F5 | D5 F5 D5 G5 | Eb5 F5 D5 Eb5 | G5 A5 D5 D5', 'Em G D A', 97, 'Slow, heavy standard-tuning power chords with a tight groove.', 'Loop D5 to F5 slowly. Keep the low strings muted.'],

  // AC/DC (2)
  ['hells-bells', "Hells Bells", 'AC/DC', 'standard', 2, 'Am Am D D | Am Am D D | E E D D | A A G G', 'Am G D E', 63, 'Slow, steady chords with a long ringing intro.', 'Loop Am to D slowly. Let each chord ring.'],
  ['dirty-deeds', 'Dirty Deeds Done Dirt Cheap', 'AC/DC', 'standard', 3, 'E5 E5 E5 E5 | E5 G5 E5 A5 | D5 E5 D5 E5 | A5 G5 E5 E5', 'Em G A D', 135, 'Fast, bouncy power chords with an open-string riff.', 'Chug E5 until it feels steady. Then add G5.'],

  // Nirvana (2)
  ['aneurysm', 'Aneurysm', 'Nirvana', 'standard', 3, 'F#5 C5 B5 A5 | F#5 C5 B5 A5 | B5 D5 B5 D5 | F#5 G#5 A5 B5', 'Em G D A', 132, 'Fast grunge power chords with a noisy, driving feel.', 'Loop F#5 to C5 slowly. Keep the chugs short.'],
  ['sliver', 'Sliver', 'Nirvana', 'standard', 2, 'C5 F5 C5 A5 | C5 F5 C5 A5 | C5 A5 C5 A5 | C5 A5 C5 A5', 'C G Am F', 141, 'Fast, simple power chords with a short, shouty chorus.', 'Loop C5 to F5 slowly. Keep the chugs short.'],

  // Limp Bizkit (2)
  ['faith', 'Faith', 'Limp Bizkit', 'standard', 3, 'B Bm A F# | B Bm A F# | B Bm A F# | E F# B B', 'D A B7 G', 98, 'Funky timing with barre chords and fast changes.', 'Loop B to Bm slowly. Use Easy Bm if needed.'],
  ['behind-blue-eyes', 'Behind Blue Eyes', 'Limp Bizkit', 'standard', 2, 'Em G D C | Em G D A | C D G G | C D E E', 'Em G C D', 120, 'A slow, quiet strum that builds into a bigger chorus.', 'Loop Em to G slowly. Keep the strum gentle.'],

  // System Of A Down (2)
  ['prison-song', 'Prison Song', 'System Of A Down', 'standard', 4, 'C5 Db5 Eb5 C5 | C5 Db5 Eb5 C5 | C5 Bb5 Ab5 G5 | C5 Bb5 Ab5 C5', 'Em G D A', 200, 'Very fast standard-tuning power chords with sharp changes.', 'Loop C5 to Db5 slowly. Keep chugs very short.'],
  ['needles', 'Needles', 'System Of A Down', 'standard', 4, 'F5 Eb5 Db5 C5 | F5 Eb5 Db5 C5 | F5 Gb5 F5 Eb5 | Db5 C5 F5 F5', 'Em G D A', 143, 'Fast drop-tuned riff played here with standard power chords.', 'Loop F5 to Eb5 slowly. Keep it tight.'],

  // Disturbed (2)
  ['inside-the-fire', 'Inside the Fire', 'Disturbed', 'standard', 3, 'G5 C5 G5 C5 | G5 C5 D5 D5 | G5 C5 G5 C5 | G5 C5 D5 D5', 'G D Em C', 94, 'Dark, steady power chords with a dramatic chorus.', 'Loop G5 to C5 slowly. Keep the chugs even.'],
  ['indestructible', 'Indestructible', 'Disturbed', 'standard', 4, 'C5 Ab5 Bb5 C5 | C5 Ab5 Bb5 C5 | C5 Ab5 Bb5 F5 | C5 Ab5 Bb5 C5', 'Em D C G', 92, 'Heavy standard-tuning power chords with a driving beat.', 'Loop C5 to Ab5 slowly. Keep the chugs strong.'],

  // Pearl Jam (3)
  ['daughter', 'Daughter', 'Pearl Jam', 'standard', 2, 'G C G C | G C Em D | G C G C | C D G G', 'G C Em D', 96, 'Gentle, steady strum with a long, building chorus.', 'Loop G to C slowly. Keep the strum soft.'],
  ['animal', 'Animal', 'Pearl Jam', 'standard', 3, 'C A C A | D A D A | A C D G | D/A A D/A A', 'Am C D G', 112, 'Fast, raw chords with a driving beat.', 'Loop C to A slowly. Then add D.'],
  ['dissident', 'Dissident', 'Pearl Jam', 'standard', 3, 'G D F F | Em G G D | C Bb Dm Dm | C Bb G G', 'G D Em C', 110, 'Fast changes with barre chords and a big chorus.', 'Loop G to D slowly. Then add F.'],

  // Marilyn Manson (3)
  ['the-dope-show', 'The Dope Show', 'Marilyn Manson', 'standard', 2, 'Em D C B | Em D C B | E5 G5 A5 C5 | E5 G5 A5 D5', 'Em D C G', 90, 'Slow glam rock strum with a few barre chords.', 'Loop Em to D slowly. Use easy shapes if needed.'],
  ['tourniquet', 'Tourniquet', 'Marilyn Manson', 'standard', 3, 'Eb5 Bb5 G5 F5 | Eb5 Bb5 G5 F5 | Eb5 F5 G5 F5 | Eb5 Bb5 G5 F5', 'Em G D C', 89, 'Slow, creepy power chords with a tight groove.', 'Chug Eb5 slowly. Keep the chugs even.'],
  ['disposable-teens', 'Disposable Teens', 'Marilyn Manson', 'standard', 3, 'D5 F5 D5 F5 | D5 F5 C5 F5 | D5 F5 D5 F5 | C5 F5 D5 D5', 'Dm F C G', 134, 'Bouncy glam rock power chords with fast changes.', 'Loop D5 to F5 slowly. Keep the chugs short.'],

  // Green Day (3)
  ['warning', 'Warning', 'Green Day', 'standard', 2, 'A D G D | A D G D | A G D A | A D G D', 'A D G D', 121, 'Bright, fast acoustic punk strum with easy chords.', 'Loop A to D slowly. Keep your strum hand moving.'],
  ['waiting', 'Waiting', 'Green Day', 'standard', 3, 'Ab5 Db5 Bb5 Ab5 | Ab5 Db5 Bb5 Ab5 | F5 Eb5 Bb5 Eb5 | Ab5 Db5 Bb5 Ab5', 'Am F C G', 160, 'Fast punk rock with a bright power-chord chorus.', 'Loop Ab5 to Db5 slowly. Keep the changes tight.'],
  ['nice-guys-finish-last', 'Nice Guys Finish Last', 'Green Day', 'standard', 3, 'E A B F# | E A B F# | E B A F# | E A B E', 'E A B7 G', 150, 'Fast, rowdy punk chord changes.', 'Loop E to A slowly. Then add B.'],

  // blink-182 (3)
  ['dammit', 'Dammit', 'blink-182', 'standard', 2, 'C G Am F | C G Am F | C G Am F | C G Am F', 'C G Am F', 125, 'Fast pop-punk strum with quick chord changes.', 'Loop C to G slowly. Keep your strum relaxed.'],
  ['i-miss-you', 'I Miss You', 'blink-182', 'standard', 2, 'C G Am F | C G Am F | C B Am G | F G C C', 'C G Am F', 110, 'Slow, dreamy strum with a steady beat.', 'Loop C to G slowly. Let each chord ring.'],
  ['feeling-this', 'Feeling This', 'blink-182', 'standard', 3, 'E B C#m A | E B C#m A | E B C#m A | A E B B', 'E A B7 D', 174, 'Very fast pop-punk changes with a steady beat.', 'Loop E to B slowly. Keep the strum relaxed.'],

  // Alice In Chains (3)
  ['again', 'Again', 'Alice In Chains', 'standard', 3, 'G F#5 G G#5 | G F#5 G G#5 | G5 F#5 G5 E5 | G F#5 G G#5', 'G D Em C', 123, 'Dark minor chords with a repeating, heavy riff.', 'Loop G to F#5 slowly. Keep the riff even.'],
  ['heaven-beside-you', 'Heaven Beside You', 'Alice In Chains', 'standard', 2, 'A G C B | A G C B | A G C B | G D A A', 'G D Em C', 112, 'Slow acoustic strum with barre chords and a long outro.', 'Loop A to G slowly. Use easy shapes if needed.'],
  ['grind', 'Grind', 'Alice In Chains', 'standard', 3, 'B E G F# | B E G F# | B E G F# | E F# B B', 'E G B7 D', 88, 'Slow, sludgy grunge chords with a heavy groove.', 'Loop B to E slowly. Use easy shapes if needed.'],

  // Soundgarden (3)
  ['jesus-christ-pose', 'Jesus Christ Pose', 'Soundgarden', 'standard', 4, 'D5 D5 F5 F5 | D5 D5 G5 G5 | D5 F5 G5 A5 | D5 F5 G5 A5', 'Dm F C G', 134, 'Fast, heavy power chords with a raw grunge feel.', 'Chug D5 slowly. Then add F5.'],
  ['rusty-cage', 'Rusty Cage', 'Soundgarden', 'standard', 3, 'A5 G5 A5 G5 | A5 G5 E5 D5 | A5 G5 A5 G5 | A5 G5 E5 D5', 'A G D E', 102, 'Fast, driving power chords with tight changes.', 'Loop A5 to G5 slowly. Keep the chugs short.'],
  ['pretty-noose', 'Pretty Noose', 'Soundgarden', 'standard', 3, 'G Eb F Ab5 | G Eb F B | G Eb F Ab5 | G Eb F G', 'Em C D G', 151, 'Mid-tempo grunge chords with a dark, ringing feel.', 'Loop G to Eb slowly. Use easy shapes if needed.'],

  // Deftones (3)
  ['diamond-eyes', 'Diamond Eyes', 'Deftones', 'standard', 3, 'B5 A#5 G#5 B5 | B5 A#5 G#5 B5 | B5 A#5 G#5 F5 | B5 A#5 G#5 B5', 'Em G D A', 77, 'Slow, chunky standard-tuning power chords with a big groove.', 'Loop B5 to A#5 slowly. Keep the chugs short.'],
  ['sextape', 'Sextape', 'Deftones', 'standard', 2, 'C Am F G | C Am F G | C Am F G | C Am G G', 'C Am F G', 90, 'Slow, dreamy chords with lots of space.', 'Loop C to Am slowly. Let each chord ring.'],
  ['digital-bath', 'Digital Bath', 'Deftones', 'standard', 3, 'Em C D Bm | Em C D Bm | G A Em C | G A Em Em', 'Em C D G', 92, 'Moody chords with a slow, hypnotic groove.', 'Loop Em to C slowly. Use Easy Bm if needed.'],

  // Korn (3)
  ['shoots-and-ladders', 'Shoots and Ladders', 'Korn', 'standard', 3, 'C5 Bb5 C5 Bb5 | C5 Bb5 F5 Ab5 | C5 Bb5 C5 Bb5 | C5 Bb5 F5 Ab5', 'Em C D G', 94, 'Bouncing standard-tuning power chords with a creepy groove.', 'Loop C5 to Bb5 slowly. Keep the chugs short.'],
  ['clown', 'Clown', 'Korn', 'standard', 3, 'C5 Ab5 Db5 Bb5 | C5 Ab5 Db5 Bb5 | C5 Ab5 Db5 Bb5 | C5 Ab5 Db5 Bb5', 'Em C D G', 80, 'Slow, creepy power chords with a heavy groove.', 'Loop C5 to Ab5 slowly. Keep the chugs slow.'],
  ['make-me-bad', 'Make Me Bad', 'Korn', 'standard', 3, 'Gm F# D Eb | Gm F# D Bb | Gm F# D Eb | Bb A D Gm', 'Em D C G', 110, 'Dark chords with barre shapes and a big, catchy chorus.', 'Loop Gm to F# slowly. Use easy shapes if needed.'],

  // Five Finger Death Punch (2)
  ['under-and-over-it', 'Under and Over It', 'Five Finger Death Punch', 'standard', 4, 'B5 C5 B5 C5 | B5 C5 B5 C5 | B5 E5 B5 C5 | B5 C5 B5 E5', 'Em C G D', 152, 'Fast, aggressive power chords with a stomping beat.', 'Loop B5 to C5 slowly. Keep the chugs short.'],
  ['remember-everything', 'Remember Everything', 'Five Finger Death Punch', 'standard', 3, 'C#m A E B | C#m A E B | F#m G#m A B | C#m A E B', 'Am F C G', 81, 'Slow, emotional chords with barre shapes and a big chorus.', 'Loop C#m to A slowly. Use easy shapes if needed.'],

  // Foo Fighters (3)
  ['best-of-you', 'Best of You', 'Foo Fighters', 'standard', 3, 'C#m A B F# | C#m A B F# | C#m A B F# | A B C#m C#m', 'Am F C G', 126, 'Long, building rock song with barre chords and a huge chorus.', 'Loop C#m to A slowly. Use easy shapes if needed.'],
  ['the-pretender', 'The Pretender', 'Foo Fighters', 'standard', 4, 'Am D/A F G | Am D/A F G | D Am G D | Am D/A F G', 'Am F C G', 174, 'Very fast rock strum with quick changes and a big chorus.', 'Loop Am to D/A slowly. Use easy F if needed.'],
  ['times-like-these', 'Times Like These', 'Foo Fighters', 'standard', 2, 'D Am C Em | D Am C Em | D Am C Em | D Am C C', 'D Am C Em', 145, 'Bright, fast strum with a big, open chorus.', 'Loop D to Am slowly. Keep your wrist loose.'],

  // The Offspring (3)
  ['pretty-fly', 'Pretty Fly (for a White Guy)', 'The Offspring', 'standard', 3, 'Bm F# A Bm | Bm F# A Bm | Em D F A | Bm F# A Bm', 'Am F C G', 143, 'Fast punk strum with barre chords and a catchy hook.', 'Loop Bm to F# slowly. Use Easy Bm if needed.'],
  ['kids-arent-alright', "The Kids Aren't Alright", 'The Offspring', 'standard', 3, 'Am F C G | Am F C G | Am F C G | Am F C G', 'Am F C G', 168, 'Fast punk strum with a big, singalong chorus.', 'Loop Am to F slowly. Use easy F if needed.'],
  ['come-out-and-play', 'Come Out and Play', 'The Offspring', 'standard', 3, 'Bm D F# A | Bm D F# A | B5 D5 F#5 A5 | B5 D5 F#5 A5', 'Am F C G', 157, 'Fast punk riff with a bouncy, stop-start feel.', 'Loop Bm to D slowly. Use Easy Bm if needed.'],

  // Audioslave (3)
  ['cochise', 'Cochise', 'Audioslave', 'standard', 3, 'Em Bm Em Bm | Em Bm E D | Em Bm Em Bm | A D Em Em', 'Em G D A', 140, 'Driving rock groove with barre chords and fast changes.', 'Loop Em to Bm slowly. Use Easy Bm if needed.'],
  ['be-yourself', 'Be Yourself', 'Audioslave', 'standard', 3, 'Bm G D A | Bm G D A | Bm G D A | Bm G D A', 'Em G D A', 116, 'Long, steady rock strum with barre chords and a big chorus.', 'Loop Bm to G slowly. Use Easy Bm if needed.'],
  ['i-am-the-highway', 'I Am the Highway', 'Audioslave', 'standard', 2, 'C G Dm Am | C G Dm Am | F C G Am | F C G G', 'C G Am F', 90, 'Slow, steady strum with a long, patient build.', 'Loop C to G slowly. Use easy F if needed.'],

  // Tool (3)
  ['schism', 'Schism', 'Tool', 'dropD', 4, 'D5 F5 G5 F5 | D5 F5 G5 F5 | G5 F5 D5 D5 | D5 F5 G5 D5', 'Em G D A', 107, 'Long Drop D song with odd timing and many changes.', 'Tune to Drop D. Loop D5 to F5 slowly.'],
  ['lateralus', 'Lateralus', 'Tool', 'dropD', 4, 'D5 G5 F5 C5 | D5 G5 F5 C5 | D5 G5 F5 C5 | D5 G5 F5 D5', 'Em G D A', 86, 'Very long Drop D song with odd time and a slow build.', 'Tune to Drop D. Loop D5 to G5 slowly.'],
  ['the-pot', 'The Pot', 'Tool', 'dropD', 4, 'E5 C5 G5 D5 | E5 C5 G5 D5 | E5 C5 G5 A5 | E5 C5 G5 D5', 'Em C G D', 107, 'Long Drop D song with a groovy, syncopated riff.', 'Tune to Drop D. Loop E5 to C5 slowly.'],

  // Staind, Godsmack, Ice Nine Kills (4)
  ['outside', 'Outside', 'Staind', 'standard', 2, 'E5 D5 G A | E5 D5 G A | E5 D5 G A | E5 D5 G A', 'Em G D A', 90, 'Slow, moody strum with a big, heavy chorus.', 'Loop E5 to D5 slowly. Then add G and A.'],
  ['whatever', 'Whatever', 'Godsmack', 'standard', 3, 'C5 F#5 C5 F#5 | C5 F#5 F5 Eb5 | C5 F#5 C5 F#5 | Bb5 F5 C5 C5', 'C G Am F', 124, 'Bouncy standard-tuning power chords with a cheeky riff.', 'Loop C5 to F#5 slowly. Keep the chugs short.'],
  ['welcome-to-horrorwood', 'Welcome to Horrorwood', 'Ice Nine Kills', 'standard', 4, 'Cm G Ab5 Eb | Cm G Ab5 Bb | Cm G Ab5 Eb | Cm Bb Eb Cm', 'Em C G D', 200, 'Very fast theatrical metal with barre chords and quick changes.', 'Loop Cm to G slowly. Use easy shapes if needed.'],
  ['hip-to-be-scared', 'Hip to Be Scared', 'Ice Nine Kills', 'standard', 3, 'C#m A E G#m | C#m A E G#m | C#m A E B | C#m A E G#m', 'Am F C G', 120, 'Theatrical 6/8 rock with barre chords and quick changes.', 'Loop C#m to A slowly. Use easy shapes if needed.']
];

export const EXPANSION_KEYS = {
  'eyeless': 'B minor',
  'disasterpiece': 'B Phrygian',
  'vermilion': 'B minor',
  'dead-memories': 'E minor',
  'sulfur': 'B minor',
  'custer': 'E minor',
  'left-behind': 'B minor',
  'unsainted': 'B minor',
  'freedom-ratm': 'G major',
  'down-rodeo': 'G major',
  'calm-like-a-bomb': 'G major',
  'no-shelter': 'G major',
  'battery': 'E minor',
  'welcome-home-sanitarium': 'E minor',
  'harvester-of-sorrow': 'E minor',
  'orion': 'E minor',
  'cemetery-gates': 'F# minor',
  'mouth-for-war': 'Eb minor',
  'this-love': 'F minor',
  'five-minutes-alone': 'D',
  'hells-bells': 'A minor',
  'dirty-deeds': 'E Dorian',
  'aneurysm': 'B minor',
  'sliver': 'C major',
  'faith': 'B major',
  'behind-blue-eyes': 'E minor',
  'prison-song': 'C minor',
  'needles': 'F minor',
  'inside-the-fire': 'G major',
  'indestructible': 'C minor',
  'daughter': 'G major',
  'animal': 'A minor',
  'dissident': 'G major',
  'the-dope-show': 'E minor',
  'tourniquet': 'G minor',
  'disposable-teens': 'D minor',
  'warning': 'D major',
  'waiting': 'Ab major',
  'nice-guys-finish-last': 'E major',
  'dammit': 'C major',
  'i-miss-you': 'B major',
  'feeling-this': 'E major',
  'again': 'G major',
  'heaven-beside-you': 'Bb minor',
  'grind': 'B major',
  'jesus-christ-pose': 'D minor',
  'rusty-cage': 'A major',
  'pretty-noose': 'G minor / C major',
  'diamond-eyes': 'Ab major',
  'sextape': 'C major',
  'digital-bath': 'E minor',
  'shoots-and-ladders': 'C minor',
  'clown': 'C minor',
  'make-me-bad': 'B minor',
  'under-and-over-it': 'B minor',
  'remember-everything': 'C# minor',
  'best-of-you': 'C# minor / E major',
  'the-pretender': 'A minor',
  'times-like-these': 'E minor',
  'pretty-fly': 'B minor / D major',
  'kids-arent-alright': 'A minor',
  'come-out-and-play': 'B minor',
  'cochise': 'E minor',
  'be-yourself': 'B minor',
  'i-am-the-highway': 'C major',
  'schism': 'D minor',
  'lateralus': 'D minor',
  'the-pot': 'D minor',
  'outside': 'D major',
  'whatever': 'C major',
  'welcome-to-horrorwood': 'C minor',
  'hip-to-be-scared': 'C# minor'
};
