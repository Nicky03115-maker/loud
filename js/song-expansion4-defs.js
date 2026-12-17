// Catalog definitions for the 72 new songs added in the fourth library expansion.
// Same tuple shape as DEFS in song-catalog.js:
// [id, title, artist, tuning, level, main progression, easy chords, bpm, hard, learn, options]
// Every song here is written for standard tuning so it can be played on an acoustic guitar.
// Original lower tunings and capo notes are written in the matching chart in song-expansion4-charts.js.

export const EXPANSION4_DEFS = [
  // Slipknot (12)
  ['purity', 'Purity', 'Slipknot', 'standard', 3, 'E5 E5 D5 D5 | E5 E5 D5 D5 | E5 G5 D5 A5 | E5 E5 D5 D5', 'Em G D A', 140, 'Fast power-chord chugs with a stop-start heavy groove.', 'Chug E5 slowly. Add G5 when it feels clean.', { key: 'E minor' }],
  ['me-inside', 'Me Inside', 'Slipknot', 'standard', 3, 'E5 E5 F5 G5 | E5 E5 F5 G5 | E5 G5 A5 E5 | E5 E5 F5 G5', 'Em G D A', 130, 'Tight low power-chord changes and a driving chorus.', 'Loop E5 to F5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['no-life', 'No Life', 'Slipknot', 'standard', 4, 'E5 E5 G5 A5 | E5 E5 G5 A5 | E5 G5 F5 E5 | E5 E5 G5 A5', 'Em G D A', 150, 'Fast, tight chugs with quick changes and little rest.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],
  ['only-one', 'Only One', 'Slipknot', 'standard', 3, 'E5 E5 G5 D5 | E5 E5 G5 D5 | E5 G5 D5 A5 | E5 E5 G5 D5', 'Em G D A', 130, 'Heavy power chords with a slower, stomping feel.', 'Chug E5 slowly. Add G5 and D5 next.', { key: 'E minor' }],
  ['prosthetics', 'Prosthetics', 'Slipknot', 'standard', 3, 'E5 E5 G5 G5 | E5 E5 G5 G5 | E5 G5 F5 D5 | E5 E5 G5 G5', 'Em G D A', 110, 'Slow, dark changes that must stay even and heavy.', 'Loop E5 to G5 slowly. Let each chord ring.', { key: 'E minor' }],
  ['iowa', 'Iowa', 'Slipknot', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 F5 E5 | E5 F5 E5 E5 | E5 E5 F5 E5', 'Em G D A', 80, 'Very slow and heavy. Keep the low chugs tight for a long time.', 'Chug E5 slowly. Add F5 in short bursts.', { key: 'E minor' }],
  ['the-shape', 'The Shape', 'Slipknot', 'standard', 4, 'E5 F5 E5 D5 | E5 F5 E5 D5 | E5 G5 F5 A5 | E5 F5 E5 D5', 'Em G D A', 130, 'Fast, tense power-chord changes with a dark feel.', 'Loop E5 to F5 slowly. Count every beat.', { key: 'E minor' }],
  ['the-blister-exists', 'The Blister Exists', 'Slipknot', 'standard', 4, 'E5 E5 A5 E5 | E5 E5 A5 E5 | E5 G5 A5 B5 | E5 E5 A5 E5', 'Em G D A', 150, 'Fast, tight riffing with a big chorus lift.', 'Start at half speed. Loop E5 to A5.', { key: 'E minor' }],
  ['three-nil', 'Three Nil', 'Slipknot', 'standard', 4, 'E5 G5 A5 E5 | E5 G5 A5 E5 | E5 G5 A5 B5 | E5 G5 A5 E5', 'Em G D A', 140, 'Quick power-chord changes with a driving metal beat.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['opium-of-the-people', 'Opium of the People', 'Slipknot', 'standard', 3, 'E5 E5 G5 A5 | E5 E5 G5 A5 | E5 G5 D5 A5 | E5 E5 G5 A5', 'Em G D A', 130, 'A heavy, steady groove with tight changes.', 'Chug E5 slowly. Add G5 and A5 next.', { key: 'E minor' }],
  ['gematria-the-killing-name', 'Gematria (The Killing Name)', 'Slipknot', 'standard', 4, 'E5 F5 E5 A5 | E5 F5 E5 A5 | E5 G5 A5 B5 | E5 F5 E5 A5', 'Em G D A', 180, 'Very fast thrash chugs with quick changes.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],
  ['yen', 'Yen', 'Slipknot', 'standard', 2, 'Em C G D | Em C G D | Em C G B7 | Em C G D', 'Em C G D', 90, 'A slow, moody song with clean changes and a heavy chorus.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Rage Against the Machine (2)
  ['ashes-in-the-fall', 'Ashes in the Fall', 'Rage Against the Machine', 'standard', 3, 'D5 F5 G5 A5 | D5 F5 G5 A5 | D5 C5 F5 G5 | D5 F5 G5 A5', 'Em G D A', 100, 'A funky, tight groove with quick power-chord changes.', 'Loop D5 to F5 slowly. Keep the chugs short.', { key: 'D minor' }],
  ['beautiful-world-ratm', 'Beautiful World', 'Rage Against the Machine', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 110, 'A steady rock strum with a simple four-chord loop.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Metallica (2)
  ['hero-of-the-day', 'Hero of the Day', 'Metallica', 'standard', 2, 'Em C G D | Em C G D | G D Em C | Em C G D', 'Em C G D', 90, 'Clean chords and a long, patient build with a gentle strum.', 'Loop Em to C slowly. Then add G and D.', { key: 'G major' }],
  ['mama-said', 'Mama Said', 'Metallica', 'standard', 1, 'G C D Em | G C D Em | G C D G | G C D Em', 'G C D Em', 100, 'A slow, acoustic-friendly strum with easy open chords.', 'Strum G to C slowly. Then add D and Em.', { key: 'G major' }],

  // Pantera (1)
  ['strength-beyond-strength', 'Strength Beyond Strength', 'Pantera', 'standard', 4, 'D5 D5 G5 D5 | D5 D5 G5 D5 | D5 F5 G5 A5 | D5 D5 G5 D5', 'Em G D A', 145, 'Fast, heavy power chords with a tight groove.', 'Start at half speed. Loop D5 to G5.', { key: 'D minor' }],

  // Tool (1)
  ['pneuma', 'Pneuma', 'Tool', 'standard', 4, 'D5 F5 G5 A5 | D5 F5 G5 A5 | D5 F5 G5 A5 | D5 C5 F5 G5', 'Em G D A', 100, 'A slow, odd-feeling groove that needs patient counting.', 'Loop D5 to F5 slowly. Count every beat.', { key: 'D minor' }],

  // Deftones (1)
  ['cherry-waves', 'Cherry Waves', 'Deftones', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 110, 'A dreamy, slow chord loop with clean changes.', 'Loop Em to C slowly. Let each chord ring.', { key: 'E minor' }],

  // Korn (1)
  ['here-to-stay-korn', 'Here to Stay', 'Korn', 'standard', 4, 'C5 Eb5 F5 C5 | C5 Eb5 F5 C5 | C5 Eb5 F5 G5 | C5 Eb5 F5 C5', 'Em G D A', 135, 'Low, heavy power chords with a tense stop-start feel.', 'Loop C5 to Eb5 slowly. Keep the chugs short.', { key: 'C minor' }],

  // System Of A Down (1)
  ['old-school-soad', 'Old School', 'System Of A Down', 'standard', 3, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Bb5 Ab5 G5 | C5 Eb5 F5 G5', 'Em G D A', 140, 'A fast, strange riff with tight power-chord changes.', 'Loop C5 to Eb5 slowly. Keep the rests clean.', { key: 'C minor' }],

  // Limp Bizkit (1)
  ['eat-you-alive', 'Eat You Alive', 'Limp Bizkit', 'standard', 3, 'C5 C5 Bb5 C5 | C5 C5 Bb5 C5 | C5 Eb5 F5 G5 | C5 C5 Bb5 C5', 'Em G D A', 110, 'A heavy, bouncy groove with tight low chugs.', 'Chug C5 slowly. Add Bb5 and Eb5 next.', { key: 'C minor' }],

  // Alice In Chains (1)
  ['over-now-aic', 'Over Now', 'Alice In Chains', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 90, 'A slow, acoustic-friendly song with clean changes.', 'Loop Em to C slowly. Let each chord ring.', { key: 'E minor' }],

  // Soundgarden (1)
  ['blow-up-the-outside-world', 'Blow Up the Outside World', 'Soundgarden', 'standard', 2, 'Em G D C | Em G D C | Em C G D | Em G D C', 'Em G D C', 100, 'A moody grunge strum with a big, open chorus.', 'Loop Em to G slowly. Then add D and C.', { key: 'E minor' }],

  // Audioslave (1)
  ['original-fire', 'Original Fire', 'Audioslave', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 105, 'A warm rock strum with clean changes and a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Stone Sour (2)
  ['through-glass', 'Through Glass', 'Stone Sour', 'standard', 1, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 80, 'A gentle acoustic ballad with slow, easy open chords.', 'Strum Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ['bother-stone-sour', 'Bother', 'Stone Sour', 'standard', 1, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 74, 'A slow, quiet ballad that needs a light, gentle strum.', 'Strum Em to C slowly. Let each chord ring.', { key: 'E minor' }],

  // Slash (1)
  ['anastasia-slash', 'Anastasia', 'Slash', 'standard', 3, 'Am G F E | Am G F E | Am C G Dm | Am G F E', 'Am G F E', 80, 'A long, dramatic song with barre chords and clean changes.', 'Loop Am to G slowly. Use the easy F if needed.', { key: 'A minor' }],

  // Alter Bridge (1)
  ['blackbird-alter-bridge', 'Blackbird', 'Alter Bridge', 'standard', 3, 'Em D C G | Em D C G | Em C G D | Em D C G', 'Em G D C', 75, 'A long, emotional song with clean changes and a big chorus.', 'Loop Em to D slowly. Then add C and G.', { key: 'E minor' }],

  // Trivium (1)
  ['in-waves', 'In Waves', 'Trivium', 'standard', 3, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | Ab5 Bb5 C5 C5 | C5 Eb5 F5 G5', 'Em G D A', 150, 'Fast metal power chords with a big, driving chorus.', 'Start at half speed. Loop C5 to Eb5.', { key: 'C minor' }],

  // Killswitch Engage (1)
  ['my-curse', 'My Curse', 'Killswitch Engage', 'standard', 3, 'C5 Eb5 F5 C5 | C5 Eb5 F5 C5 | C5 F5 Eb5 G5 | C5 Eb5 F5 C5', 'Em G D A', 150, 'Fast, tight metal power chords with a strong chorus.', 'Start at half speed. Loop C5 to Eb5.', { key: 'C minor' }],

  // Lamb of God (1)
  ['laid-to-rest', 'Laid to Rest', 'Lamb of God', 'standard', 4, 'D5 F5 G5 A5 | D5 F5 G5 A5 | D5 F5 G5 A5 | D5 C5 F5 G5', 'Em G D A', 110, 'A heavy, tight groove with quick power-chord changes.', 'Chug D5 slowly. Add F5 and G5 next.', { key: 'D minor' }],

  // Avenged Sevenfold (2)
  ['hail-to-the-king', 'Hail to the King', 'Avenged Sevenfold', 'standard', 3, 'D5 F5 G5 D5 | D5 F5 G5 D5 | D5 F5 G5 A5 | D5 C5 F5 G5', 'Em G D A', 120, 'A heavy, stomping riff with a strong chorus.', 'Chug D5 slowly. Add F5 and G5 next.', { key: 'D minor' }],
  ['nightmare-a7x', 'Nightmare', 'Avenged Sevenfold', 'standard', 3, 'D5 F5 G5 A5 | D5 F5 G5 A5 | D5 F5 G5 A5 | D5 C5 F5 G5', 'Em G D A', 130, 'Dark, heavy power chords with a dramatic chorus.', 'Loop D5 to F5 slowly. Keep the chugs even.', { key: 'D minor' }],

  // Bullet for My Valentine (1)
  ['tears-dont-fall', 'Tears Don\'t Fall', 'Bullet for My Valentine', 'standard', 3, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 F5 Eb5 G5 | C5 Eb5 F5 G5', 'Em G D A', 160, 'A fast metal ballad with tight chugs and a big chorus.', 'Start at half speed. Loop C5 to Eb5.', { key: 'C minor' }],

  // Falling in Reverse (1)
  ['popular-monster', 'Popular Monster', 'Falling in Reverse', 'standard', 3, 'D5 F5 G5 A5 | D5 F5 G5 A5 | D5 F5 G5 A5 | D5 C5 F5 G5', 'Em G D A', 140, 'A heavy, modern metal riff with quick changes.', 'Loop D5 to F5 slowly. Keep the chugs short.', { key: 'D minor' }],

  // Hollywood Undead (1)
  ['hear-me-now', 'Hear Me Now', 'Hollywood Undead', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 90, 'A steady rock strum with a simple four-chord loop.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Buckcherry (1)
  ['sorry-buckcherry', 'Sorry', 'Buckcherry', 'standard', 1, 'G D Em C | G D Em C | G D Em C | G D Em C', 'G D Em C', 100, 'A gentle ballad with easy open chords and a slow strum.', 'Strum G to D slowly. Then add Em and C.', { key: 'G major' }],

  // Seether (2)
  ['fake-it-seether', 'Fake It', 'Seether', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 130, 'A driving rock strum with clean open chords.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ['fine-again', 'Fine Again', 'Seether', 'standard', 2, 'Em G C D | Em G C D | Em C G D | Em G C D', 'Em C G D', 100, 'A slow rock strum with a gentle verse and a big chorus.', 'Loop Em to G slowly. Then add C and D.', { key: 'E minor' }],

  // Breaking Benjamin (1)
  ['i-will-not-bow', 'I Will Not Bow', 'Breaking Benjamin', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 100, 'A dark rock strum with clean changes and a heavy feel.', 'Loop Em to C slowly. Keep the strum even.', { key: 'E minor' }],

  // Three Days Grace (1)
  ['pain-tdg', 'Pain', 'Three Days Grace', 'standard', 2, 'Em G D A | Em G D A | Em G D A | Em G D A', 'Em G D A', 120, 'A driving rock strum with easy open chords.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Skillet (1)
  ['hero-skillet', 'Hero', 'Skillet', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 140, 'An energetic rock strum with clean open chords.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Drowning Pool (1)
  ['bodies', 'Bodies', 'Drowning Pool', 'standard', 3, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Eb5 F5 G5', 'Em G D A', 110, 'A heavy, stop-start riff with tight power chords.', 'Chug C5 slowly. Keep the rests clean.', { key: 'C minor' }],

  // Static-X (1)
  ['push-it-static-x', 'Push It', 'Static-X', 'standard', 3, 'C5 Eb5 F5 C5 | C5 Eb5 F5 C5 | C5 F5 Eb5 G5 | C5 Eb5 F5 C5', 'Em G D A', 120, 'A mechanical, driving power-chord riff.', 'Loop C5 to Eb5 slowly. Keep the chugs even.', { key: 'C minor' }],

  // Mudvayne (1)
  ['not-falling', 'Not Falling', 'Mudvayne', 'standard', 3, 'C5 C5 Eb5 F5 | C5 Eb5 F5 G5 | C5 C5 Eb5 F5 | C5 Eb5 F5 G5', 'Em G D A', 100, 'A heavy, tight groove with a dark, steady feel.', 'Chug C5 slowly. Add Eb5 and F5 next.', { key: 'C minor' }],

  // Machine Head (1)
  ['davidian', 'Davidian', 'Machine Head', 'standard', 4, 'B5 D5 E5 F#5 | B5 D5 E5 F#5 | B5 D5 E5 F#5 | B5 D5 E5 F#5', 'Em G D A', 130, 'Fast, heavy power chords with a tight groove.', 'Start at half speed. Loop B5 to D5.', { key: 'B minor' }],

  // Testament (1)
  ['into-the-pit', 'Into the Pit', 'Testament', 'standard', 4, 'E5 G5 F#5 E5 | E5 G5 F#5 E5 | E5 G5 A5 B5 | E5 G5 F#5 E5', 'Em G A D', 170, 'Very fast thrash chugs with tight changes.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],

  // White Zombie (1)
  ['more-human-than-human', 'More Human Than Human', 'White Zombie', 'standard', 3, 'C5 Eb5 F5 C5 | C5 Eb5 F5 C5 | C5 F5 Eb5 G5 | C5 Eb5 F5 C5', 'Em G D A', 120, 'A stomping industrial groove with tight power chords.', 'Chug C5 slowly. Add Eb5 and F5 next.', { key: 'C minor' }],

  // Monster Magnet (1)
  ['space-lord', 'Space Lord', 'Monster Magnet', 'standard', 2, 'Em G D A | Em G D A | Em G D A | Em G D A', 'Em G D A', 110, 'A heavy, spacious rock strum with clean changes.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Mastodon (1)
  ['blood-and-thunder', 'Blood and Thunder', 'Mastodon', 'standard', 3, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Eb5 F5 G5', 'Em G D A', 130, 'A fast, heavy riff with tight power-chord changes.', 'Start at half speed. Loop C5 to Eb5.', { key: 'C minor' }],

  // Gojira (1)
  ['stranded-gojira', 'Stranded', 'Gojira', 'standard', 3, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Eb5 F5 G5', 'Em G D A', 140, 'A heavy, syncopated riff with tight chugs.', 'Loop C5 to Eb5 slowly. Count every beat.', { key: 'C minor' }],

  // Silverchair (1)
  ['israels-son', "Israel's Son", 'Silverchair', 'standard', 3, 'Em G D A | Em G D A | Em G D A | Em G D A', 'Em G D A', 110, 'A dark grunge strum with a heavy chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Candlebox (1)
  ['far-behind', 'Far Behind', 'Candlebox', 'standard', 1, 'G D Em C | G D Em C | G D Em C | G D Em C', 'G D Em C', 100, 'A gentle acoustic-friendly strum with easy open chords.', 'Strum G to D slowly. Then add Em and C.', { key: 'G major' }],

  // Bush (1)
  ['comedown-bush', 'Comedown', 'Bush', 'standard', 2, 'Em G D A | Em G D A | Em G D A | Em G D A', 'Em G D A', 100, 'A moody grunge strum with clean changes.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Live (2)
  ['lightning-crashes', 'Lightning Crashes', 'Live', 'standard', 1, 'G D Em C | G D Em C | G D Em C | G D Em C', 'G D Em C', 90, 'A slow, gentle acoustic-friendly strum with easy chords.', 'Strum G to D slowly. Let each chord ring.', { key: 'G major' }],
  ['i-alone-live', 'I Alone', 'Live', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 115, 'A steady rock strum with clean open chords.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // The Smashing Pumpkins (1)
  ['disarm', 'Disarm', 'The Smashing Pumpkins', 'standard', 1, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 90, 'A gentle acoustic song with slow, easy open chords.', 'Strum Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Stone Temple Pilots (1)
  ['sour-girl', 'Sour Girl', 'Stone Temple Pilots', 'standard', 1, 'G D Em C | G D Em C | G D Em C | G D Em C', 'G D Em C', 110, 'A relaxed acoustic-friendly strum with easy open chords.', 'Strum G to D slowly. Then add Em and C.', { key: 'G major' }],

  // Bon Jovi (2)
  ['livin-on-a-prayer', "Livin' on a Prayer", 'Bon Jovi', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 123, 'A bright rock strum with a strong, steady beat.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ['wanted-dead-or-alive', 'Wanted Dead or Alive', 'Bon Jovi', 'standard', 1, 'G C G D | G C G D | G C G D | G C G D', 'G C D Em', 75, 'A slow acoustic strum with easy open chords.', 'Strum G to C slowly. Then add D.', { key: 'G major' }],

  // Aerosmith (1)
  ['i-dont-want-to-miss-a-thing', "I Don't Want to Miss a Thing", 'Aerosmith', 'standard', 1, 'D A G A | D A G A | D A G A | D A G A', 'D A G Em', 65, 'A slow ballad with easy chords and a gentle strum.', 'Strum D to A slowly. Then add G.', { key: 'D major' }],

  // KISS (1)
  ['rock-and-roll-all-nite', 'Rock and Roll All Nite', 'KISS', 'standard', 1, 'A D E A | A D E A | A D E A | A D E A', 'A D E', 145, 'A fast, fun rock strum with three easy chords.', 'Loop A to D slowly. Then add E.', { key: 'A major' }],

  // Rush (1)
  ['tom-sawyer', 'Tom Sawyer', 'Rush', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 100, 'A driving rock strum with clean open chords.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Boston (1)
  ['more-than-a-feeling', 'More Than a Feeling', 'Boston', 'standard', 2, 'G C G D | G C G D | G C D G | G C G D', 'G C D Em', 110, 'A bright rock strum with a big, open chorus.', 'Loop G to C slowly. Then add D.', { key: 'G major' }],

  // Jimi Hendrix (1)
  ['little-wing', 'Little Wing', 'Jimi Hendrix', 'standard', 2, 'Em G Am C | Em G Am C | Em G Am C | Em G Am C', 'Em G Am C', 70, 'A slow, gentle song with clean changes and space to ring.', 'Loop Em to G slowly. Then add Am and C.', { key: 'E minor' }],

  // The Who (1)
  ['baba-oriley', "Baba O'Riley", 'The Who', 'standard', 3, 'G D Em C | G D Em C | G D Em C | G D Em C', 'G D Em C', 110, 'A driving rock strum with clean changes and a big chorus.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],

  // Led Zeppelin (1)
  ['going-to-california', 'Going to California', 'Led Zeppelin', 'standard', 2, 'G C G D | G C G D | G C D G | G C G D', 'G C D Em', 100, 'A gentle acoustic strum with clean open chords.', 'Loop G to C slowly. Then add D.', { key: 'G major' }],

  // ZZ Top (1)
  ['sharp-dressed-man', 'Sharp Dressed Man', 'ZZ Top', 'standard', 2, 'E A D A | E A D A | E A D A | E A D A', 'E A D', 125, 'A bright, driving rock strum with easy open chords.', 'Loop E to A slowly. Then add D.', { key: 'E major' }],

  // Alice Cooper (1)
  ['schools-out', "School's Out", 'Alice Cooper', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 130, 'A catchy rock strum with a big, open chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Dio (1)
  ['holy-diver', 'Holy Diver', 'Dio', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 90, 'A slow, heavy metal strum with clean changes.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Thin Lizzy (1)
  ['the-boys-are-back-in-town', 'The Boys Are Back in Town', 'Thin Lizzy', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 80, 'A steady rock strum with clean changes and a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }]
];

export const EXPANSION4_KEYS = Object.fromEntries(
  EXPANSION4_DEFS.map((def) => [def[0], def[10] && def[10].key]).filter((pair) => pair[1])
);
