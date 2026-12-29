// Catalog definitions for the 80 new songs added in the third library expansion.
// Same tuple shape as DEFS in song-catalog.js:
// [id, title, artist, tuning, level, main progression, easy chords, bpm, hard, learn, options]
// Every song here is written for standard tuning so it can be played on an acoustic guitar.
// Original lower tunings are noted in the matching chart in song-expansion3-charts.js.

export const EXPANSION3_DEFS = [
  // Slipknot (2)
  ['the-nameless', 'The Nameless', 'Slipknot', 'standard', 4, 'B5 B5 D5 D5 | B5 B5 C5 C5 | B5 B5 D5 D5 | C5 C5 B5 B5', 'Em G D A', 130, 'Fast Drop B-style chugs written here with standard-tuning power chords.', 'Chug B5 slowly and keep every chug short.', { key: 'B minor' }],
  ['solway-firth', 'Solway Firth', 'Slipknot', 'standard', 4, 'B5 B5 D5 D5 | B5 B5 C5 C5 | B5 D5 C5 B5 | B5 D5 C5 D5', 'Em G D A', 135, 'Long, heavy power-chord changes with tight timing.', 'Loop B5 to D5 slowly. Keep the low strings muted.', { key: 'B minor' }],

  // Rage Against The Machine (2)
  ['year-of-tha-boomerang', 'Year of tha Boomerang', 'Rage Against The Machine', 'standard', 3, 'D5 F5 G5 A5 | D5 F5 G5 A5 | D5 C5 F5 G5 | D5 C5 F5 D5', 'Em G D A', 90, 'A tight, funky groove with quick power-chord changes.', 'Loop D5 to F5 slowly. Keep the chugs short.', { key: 'D minor' }],
  ['war-within-a-breath', 'War Within a Breath', 'Rage Against The Machine', 'standard', 3, 'E5 E5 G5 A5 | E5 E5 G5 A5 | E5 G5 A5 B5 | E5 G5 A5 E5', 'Em G A D', 100, 'A driving riff with fast changes and a tight groove.', 'Loop E5 to G5 slowly. Count every beat.', { key: 'E minor' }],

  // Metallica (3)
  ['whiplash', 'Whiplash', 'Metallica', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 F5 E5 | E5 G5 A5 B5 | E5 G5 A5 E5', 'Em G A D', 200, 'Very fast thrash chugs and quick changes.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],
  ['the-thing-that-should-not-be', 'The Thing That Should Not Be', 'Metallica', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 G5 F5 | E5 E5 F5 E5 | E5 G5 A5 E5', 'Em G A D', 120, 'Slow, heavy power chords that must stay tight.', 'Chug E5 slowly. Keep the rests clean.', { key: 'E minor' }],
  ['all-nightmare-long', 'All Nightmare Long', 'Metallica', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 G5 E5 | E5 F5 G5 A5 | E5 F5 G5 E5', 'Em G A D', 180, 'Fast, tight chugs with a long, driving feel.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],

  // Pantera (2)
  ['domination', 'Domination', 'Pantera', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 105, 'A slow, heavy groove with tight low chugs.', 'Chug E5 slowly. Keep the low strings muted.', { key: 'E minor' }],
  ['revolution-is-my-name', 'Revolution Is My Name', 'Pantera', 'standard', 4, 'D5 D5 F5 D5 | D5 D5 G5 D5 | D5 F5 G5 A5 | D5 F5 G5 D5', 'Em G D A', 100, 'A heavy, stop-start groove with quick changes.', 'Loop D5 to F5 slowly. Keep the chugs short.', { key: 'D minor' }],

  // AC/DC (2)
  ['high-voltage', 'High Voltage', 'AC/DC', 'standard', 2, 'E E D A | E E D A | E E D A | E E D A', 'E D A', 135, 'A steady rock strum with quick chord changes.', 'Loop E to D slowly. Then add A.', { key: 'E major' }],
  ['rock-and-roll-aint-noise-pollution', "Rock and Roll Ain't Noise Pollution", 'AC/DC', 'standard', 2, 'A A G D | A A G D | A A G D | A A G D', 'A G D', 90, 'A slow, stomping rock strum that must not rush.', 'Strum A to G slowly. Then add D.', { key: 'A major' }],

  // Nirvana (2)
  ['drain-you', 'Drain You', 'Nirvana', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | E5 G5 A5 B5 | E5 G5 A5 E5', 'Em G A D', 135, 'A quiet-to-loud grunge feel with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['serve-the-servants', 'Serve the Servants', 'Nirvana', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | E5 G5 A5 B5 | E5 G5 A5 E5', 'Em G A D', 120, 'A relaxed grunge strum that opens into a loud chorus.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],

  // System Of A Down (2)
  ['spiders-soad', 'Spiders', 'System Of A Down', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 140, 'A dark, moody chord loop with a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],
  ['radio-video', 'Radio/Video', 'System Of A Down', 'standard', 4, 'Em G D A | Em G D A | C G D Em | C G D A', 'Em G D A', 130, 'Fast, unusual changes with a big, bouncy chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Deftones (2)
  ['around-the-fur', 'Around the Fur', 'Deftones', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 150, 'A fast, heavy riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['knife-prty', 'Knife Prty', 'Deftones', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 120, 'A slow, dreamy chord loop with a heavy chorus.', 'Loop Em to G slowly. Let each chord ring.', { key: 'E minor' }],

  // Korn (2)
  ['twisted-transistor', 'Twisted Transistor', 'Korn', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A bouncy, heavy riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['right-now-korn', 'Right Now', 'Korn', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A tense, stop-start riff with a heavy chorus.', 'Loop E5 to G5 slowly. Keep the rests clean.', { key: 'E minor' }],

  // Tool (2)
  ['stinkfist', 'Stinkfist', 'Tool', 'standard', 4, 'D5 D5 F5 D5 | D5 D5 G5 D5 | D5 F5 G5 A5 | D5 F5 G5 D5', 'Em G D A', 105, 'A slow, tense groove with odd-feeling changes.', 'Loop D5 to F5 slowly. Count every beat.', { key: 'D minor' }],
  ['vicarious', 'Vicarious', 'Tool', 'standard', 4, 'D5 D5 F5 D5 | D5 D5 G5 D5 | D5 F5 G5 A5 | D5 F5 G5 D5', 'Em G D A', 105, 'A long, heavy build with tight changes.', 'Loop D5 to F5 slowly. Keep the chugs even.', { key: 'D minor' }],

  // Alice In Chains (2)
  ['bleed-the-freak', 'Bleed the Freak', 'Alice In Chains', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 130, 'A dark, heavy chord loop with a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],
  ['junkhead', 'Junkhead', 'Alice In Chains', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 100, 'A slow, heavy grunge strum with a long build.', 'Loop Em to G slowly. Let each chord ring.', { key: 'E minor' }],

  // Soundgarden (2)
  ['let-me-drown', 'Let Me Drown', 'Soundgarden', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A heavy, driving riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['my-wave', 'My Wave', 'Soundgarden', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A fast, off-beat grunge riff with a big chorus.', 'Loop E5 to G5 slowly. Count every beat.', { key: 'E minor' }],

  // Stone Temple Pilots (2)
  ['big-empty', 'Big Empty', 'Stone Temple Pilots', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 100, 'A slow, moody strum with clean changes.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],
  ['wicked-garden', 'Wicked Garden', 'Stone Temple Pilots', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A driving grunge riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Audioslave (2)
  ['your-time-has-come', 'Your Time Has Come', 'Audioslave', 'standard', 3, 'Em G D A | Em G D A | C G D Em | C G D A', 'Em G D A', 130, 'A driving rock strum with a big, open chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],
  ['doesnt-remind-me', "Doesn't Remind Me", 'Audioslave', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 100, 'A slow, moody groove with clean chord changes.', 'Loop Em to G slowly. Let each chord ring.', { key: 'E minor' }],

  // Disturbed (2)
  ['voices-disturbed', 'Voices', 'Disturbed', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A heavy, stomping riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['ten-thousand-fists', 'Ten Thousand Fists', 'Disturbed', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 120, 'A big, driving metal riff with a strong chorus.', 'Loop E5 to G5 slowly. Keep the chugs even.', { key: 'E minor' }],

  // Limp Bizkit (2)
  ['my-generation', 'My Generation', 'Limp Bizkit', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 100, 'A bouncy, heavy riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['boiler', 'Boiler', 'Limp Bizkit', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 100, 'A slow, moody loop with a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Marilyn Manson (2)
  ['rock-is-dead', 'Rock Is Dead', 'Marilyn Manson', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A glam-metal stomp with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['the-nobodies', 'The Nobodies', 'Marilyn Manson', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 130, 'A dark, steady chord loop with a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Green Day (2)
  ['redundant', 'Redundant', 'Green Day', 'standard', 2, 'D A G D | D A G D | D A Bm G | D A G D', 'D A G Em', 130, 'A bright punk strum with a few barre chords.', 'Loop D to A slowly. Then add G.', { key: 'D major' }],
  ['king-for-a-day', 'King for a Day', 'Green Day', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 150, 'A fast punk strum with quick changes.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // blink-182 (2)
  ['adams-song', "Adam's Song", 'blink-182', 'standard', 2, 'C G Am F | C G Am F | C G Am F | C G F C', 'C G Am F', 135, 'A slow, steady punk ballad with clean changes.', 'Loop C to G slowly. Then add Am and F.', { key: 'C major' }],
  ['the-rock-show', 'The Rock Show', 'blink-182', 'standard', 2, 'D A G D | D A G D | D A Bm G | D A G D', 'D A G Em', 160, 'A fast, bouncy pop-punk strum.', 'Loop D to A slowly. Then add G.', { key: 'D major' }],

  // The Offspring (2)
  ['bad-habit', 'Bad Habit', 'The Offspring', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 160, 'A fast punk riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['youre-gonna-go-far-kid', "You're Gonna Go Far, Kid", 'The Offspring', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 130, 'A bouncy punk strum with a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Foo Fighters (2)
  ['this-is-a-call', 'This Is a Call', 'Foo Fighters', 'standard', 2, 'E A D A | E A D A | E A D A | E A D A', 'E A D', 130, 'A bright, steady rock strum with easy open chords.', 'Loop E to A slowly. Then add D.', { key: 'E major' }],
  ['walk-foo-fighters', 'Walk', 'Foo Fighters', 'standard', 3, 'E A D A | E A D A | E A D A | E A D A', 'E A D', 130, 'A driving rock strum that builds into a big chorus.', 'Loop E to A slowly. Keep the strum even.', { key: 'E major' }],

  // Staind (1)
  ['so-far-away', 'So Far Away', 'Staind', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 140, 'A steady, emotional strum with clean changes.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Godsmack (1)
  ['awake-godsmack', 'Awake', 'Godsmack', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A heavy, driving riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Five Finger Death Punch (2)
  ['the-bleeding', 'The Bleeding', 'Five Finger Death Punch', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 140, 'A heavy ballad with a big, open chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],
  ['wrong-side-of-heaven', 'Wrong Side of Heaven', 'Five Finger Death Punch', 'standard', 2, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 130, 'A slow, steady strum with a strong chorus.', 'Loop Em to G slowly. Let each chord ring.', { key: 'E minor' }],

  // Ice Nine Kills (2)
  ['savages-ink', 'Savages', 'Ice Nine Kills', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 140, 'A theatrical rock loop with a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],
  ['funeral-derangements', 'Funeral Derangements', 'Ice Nine Kills', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 160, 'Fast theatrical metal with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Pearl Jam (2)
  ['rearviewmirror', 'Rearviewmirror', 'Pearl Jam', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 140, 'A fast, driving grunge riff with a big chorus.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],
  ['elderly-woman', 'Elderly Woman Behind the Counter in a Small Town', 'Pearl Jam', 'standard', 1, 'G C G D | G C G D | Em C G D | G C G D', 'G C D Em', 100, 'A gentle, steady strum with easy open chords.', 'Loop G to C slowly. Then add D.', { key: 'G major' }],

  // Iron Maiden (1)
  ['the-number-of-the-beast', 'The Number of the Beast', 'Iron Maiden', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 140, 'A fast metal riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Judas Priest (1)
  ['living-after-midnight', 'Living After Midnight', 'Judas Priest', 'standard', 2, 'E E D A | E E D A | E E D A | E E D A', 'E D A', 140, 'A bright, steady rock strum with easy open chords.', 'Loop E to D slowly. Then add A.', { key: 'E major' }],

  // Motörhead (1)
  ['overkill', 'Overkill', 'Motörhead', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 150, 'A fast, driving metal riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Black Sabbath (1)
  ['war-pigs', 'War Pigs', 'Black Sabbath', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 80, 'A slow, heavy riff with a long, patient build.', 'Chug E5 slowly. Keep the low strings muted.', { key: 'E minor' }],

  // Ozzy Osbourne (1)
  ['bark-at-the-moon', 'Bark at the Moon', 'Ozzy Osbourne', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 140, 'A fast, dramatic metal riff with tight changes.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Guns N' Roses (1)
  ['paradise-city', 'Paradise City', 'Guns N\' Roses', 'standard', 3, 'G C G D | G C G D | G C G D | G C G D', 'G C D', 100, 'A long rock song with a bright, steady strum.', 'Loop G to C slowly. Then add D.', { key: 'G major' }],

  // Led Zeppelin (1)
  ['black-dog', 'Black Dog', 'Led Zeppelin', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 90, 'A heavy, stop-start riff with odd timing.', 'Loop E5 to G5 slowly. Count every beat.', { key: 'E minor' }],

  // Van Halen (1)
  ['jump', 'Jump', 'Van Halen', 'standard', 2, 'C G Am F | C G Am F | C G Am F | C G F C', 'C G Am F', 130, 'A bright, steady rock strum with easy open chords.', 'Loop C to G slowly. Then add Am and F.', { key: 'C major' }],

  // Red Hot Chili Peppers (1)
  ['give-it-away', 'Give It Away', 'Red Hot Chili Peppers', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 100, 'A funky, driving riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Linkin Park (1)
  ['one-step-closer', 'One Step Closer', 'Linkin Park', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 105, 'A heavy, stop-start riff with a big chorus.', 'Loop E5 to G5 slowly. Keep the rests clean.', { key: 'E minor' }],

  // Papa Roach (1)
  ['between-angels-and-insects', 'Between Angels and Insects', 'Papa Roach', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A driving nu-metal riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Rob Zombie (1)
  ['dragula', 'Dragula', 'Rob Zombie', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A bouncy, heavy riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Slayer (1)
  ['raining-blood', 'Raining Blood', 'Slayer', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5', 'Em G A D', 200, 'Very fast thrash chugs with tight timing.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],

  // Megadeth (1)
  ['symphony-of-destruction', 'Symphony of Destruction', 'Megadeth', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 140, 'A tight, stomping metal riff with a big chorus.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Anthrax (1)
  ['caught-in-a-mosh', 'Caught in a Mosh', 'Anthrax', 'standard', 4, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 180, 'Fast thrash chugs with quick changes.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],

  // Mötley Crüe (1)
  ['kickstart-my-heart', 'Kickstart My Heart', 'Mötley Crüe', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 140, 'A fast, driving rock riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Def Leppard (1)
  ['pour-some-sugar-on-me', 'Pour Some Sugar on Me', 'Def Leppard', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A bouncy rock riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Scorpions (1)
  ['rock-you-like-a-hurricane', 'Rock You Like a Hurricane', 'Scorpions', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A driving rock riff with a big chorus.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Whitesnake (1)
  ['here-i-go-again', 'Here I Go Again', 'Whitesnake', 'standard', 2, 'G C G D | G C G D | Em C G D | G C G D', 'G C D Em', 120, 'A steady rock strum with clean open chords.', 'Loop G to C slowly. Then add D.', { key: 'G major' }],

  // Queens of the Stone Age (1)
  ['go-with-the-flow', 'Go with the Flow', 'Queens of the Stone Age', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 150, 'A driving, repetitive riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs even.', { key: 'E minor' }],

  // Rise Against (1)
  ['give-it-all', 'Give It All', 'Rise Against', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 180, 'Fast punk-metal chugs with a big chorus.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],

  // Sum 41 (1)
  ['still-waiting', 'Still Waiting', 'Sum 41', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 180, 'Fast pop-punk power chords with a big chorus.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],

  // My Chemical Romance (1)
  ['welcome-to-the-black-parade', 'Welcome to the Black Parade', 'My Chemical Romance', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 90, 'A long, theatrical build with clean changes.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Evanescence (1)
  ['my-immortal', 'My Immortal', 'Evanescence', 'standard', 2, 'Em C G D | Em C G D | Em C G D | Em C G D', 'Em C G D', 80, 'A slow, gentle strum that must not rush.', 'Strum Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Halestorm (1)
  ['love-bites-so-do-i', 'Love Bites (So Do I)', 'Halestorm', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 140, 'A fast, punchy rock riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Ghost (1)
  ['square-hammer', 'Square Hammer', 'Ghost', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 130, 'A catchy, driving rock loop with a big chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Bring Me The Horizon (1)
  ['can-you-feel-my-heart', 'Can You Feel My Heart', 'Bring Me The Horizon', 'standard', 3, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 130, 'A big, emotional rock loop with a heavy chorus.', 'Loop Em to G slowly. Then add D and A.', { key: 'E minor' }],

  // Sleep Token (1)
  ['the-summoning', 'The Summoning', 'Sleep Token', 'standard', 4, 'Em G D A | Em G D A | Em C G D | Em G D A', 'Em G D A', 100, 'A long, slow build with changing sections.', 'Loop Em to G slowly. Let each chord ring.', { key: 'E minor' }],

  // Turnstile (1)
  ['mystery-turnstile', 'Mystery', 'Turnstile', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 F5 E5 | E5 E5 G5 A5 | E5 E5 F5 E5', 'Em G A D', 130, 'A bouncy, hardcore punk riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }]
];

export const EXPANSION3_KEYS = {
  'the-nameless': 'B minor',
  'solway-firth': 'B minor',
  'year-of-tha-boomerang': 'D minor',
  'war-within-a-breath': 'E minor',
  'whiplash': 'E minor',
  'the-thing-that-should-not-be': 'E minor',
  'all-nightmare-long': 'E minor',
  'domination': 'E minor',
  'revolution-is-my-name': 'D minor',
  'high-voltage': 'E major',
  'rock-and-roll-aint-noise-pollution': 'A major',
  'drain-you': 'E minor',
  'serve-the-servants': 'E minor',
  'spiders-soad': 'E minor',
  'radio-video': 'E minor',
  'around-the-fur': 'E minor',
  'knife-prty': 'E minor',
  'twisted-transistor': 'E minor',
  'right-now-korn': 'E minor',
  'stinkfist': 'D minor',
  'vicarious': 'D minor',
  'bleed-the-freak': 'E minor',
  'junkhead': 'E minor',
  'let-me-drown': 'E minor',
  'my-wave': 'E minor',
  'big-empty': 'E minor',
  'wicked-garden': 'E minor',
  'your-time-has-come': 'E minor',
  'doesnt-remind-me': 'E minor',
  'voices-disturbed': 'E minor',
  'ten-thousand-fists': 'E minor',
  'my-generation': 'E minor',
  'boiler': 'E minor',
  'rock-is-dead': 'E minor',
  'the-nobodies': 'E minor',
  'redundant': 'D major',
  'king-for-a-day': 'E minor',
  'adams-song': 'C major',
  'the-rock-show': 'D major',
  'bad-habit': 'E minor',
  'youre-gonna-go-far-kid': 'E minor',
  'this-is-a-call': 'E major',
  'walk-foo-fighters': 'E major',
  'so-far-away': 'E minor',
  'awake-godsmack': 'E minor',
  'the-bleeding': 'E minor',
  'wrong-side-of-heaven': 'E minor',
  'savages-ink': 'E minor',
  'funeral-derangements': 'E minor',
  'rearviewmirror': 'E minor',
  'elderly-woman': 'G major',
  'the-number-of-the-beast': 'E minor',
  'living-after-midnight': 'E major',
  'overkill': 'E minor',
  'war-pigs': 'E minor',
  'bark-at-the-moon': 'E minor',
  'paradise-city': 'G major',
  'black-dog': 'E minor',
  'jump': 'C major',
  'give-it-away': 'E minor',
  'one-step-closer': 'E minor',
  'between-angels-and-insects': 'E minor',
  'dragula': 'E minor',
  'raining-blood': 'E minor',
  'symphony-of-destruction': 'E minor',
  'caught-in-a-mosh': 'E minor',
  'kickstart-my-heart': 'E minor',
  'pour-some-sugar-on-me': 'E minor',
  'rock-you-like-a-hurricane': 'E minor',
  'here-i-go-again': 'G major',
  'go-with-the-flow': 'E minor',
  'give-it-all': 'E minor',
  'still-waiting': 'E minor',
  'welcome-to-the-black-parade': 'E minor',
  'my-immortal': 'E minor',
  'love-bites-so-do-i': 'E minor',
  'square-hammer': 'E minor',
  'can-you-feel-my-heart': 'E minor',
  'the-summoning': 'E minor',
  'mystery-turnstile': 'E minor'
};
