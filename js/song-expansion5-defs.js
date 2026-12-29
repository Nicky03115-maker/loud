// Catalog definitions for the 88 new songs added in the fifth library expansion.
// Same tuple shape as DEFS in song-catalog.js:
// [id, title, artist, tuning, level, main progression, easy chords, bpm, hard, learn, options]
// Every song here is written for standard tuning so it can be played on an acoustic guitar.
// Original lower tunings and capo notes are written in the matching chart in song-expansion5-charts.js.

export const EXPANSION5_DEFS = [
  // Slipknot (12)
  ['everything-ends', 'Everything Ends', 'Slipknot', 'standard', 4, 'E5 E5 D5 D5 | E5 E5 D5 E5 | C5 D5 E5 E5 | E5 G5 D5 A5', 'Em G D A', 140, 'Slow, crushing Drop B-style chugs with a dark, heavy feel.', 'Chug E5 slowly. Add D5 only when the low chug stays even.', { key: 'E minor' }],
  ['metabolic', 'Metabolic', 'Slipknot', 'standard', 4, 'E5 E5 G5 F5 | E5 E5 G5 F5 | C5 D5 E5 F5 | E5 G5 A5 B5', 'Em G D A', 150, 'Fast, tight Drop B-style chugs with quick changes.', 'Start at half speed. Loop E5 to F5 and keep the chugs short.', { key: 'E minor' }],
  ['skin-ticket', 'Skin Ticket', 'Slipknot', 'standard', 3, 'E5 G5 E5 G5 | E5 G5 E5 G5 | E5 F5 E5 D5 | E5 G5 A5 G5', 'Em G D A', 80, 'A slow, dark low-tuning groove that must stay even.', 'Let each low power chord ring. Count four beats slowly.', { key: 'E minor' }],
  ['new-abortion', 'New Abortion', 'Slipknot', 'standard', 4, 'E5 F5 G5 F5 | E5 F5 G5 F5 | E5 D5 E5 F5 | E5 G5 A5 B5', 'Em G D A', 160, 'Very fast power-chord changes with a raw, heavy feel.', 'Start at half speed. Loop E5 to F5 before adding G5.', { key: 'E minor' }],
  ['wherein-lies-continue', 'Wherein Lies Continue', 'Slipknot', 'standard', 4, 'B5 D5 E5 D5 | B5 D5 E5 D5 | G5 A5 B5 B5 | B5 D5 E5 F#5', 'Em G D A', 130, 'Heavy low power chords with a big, tense chorus.', 'Loop B5 to D5 slowly. Keep every chug short and even.', { key: 'B minor' }],
  ['the-negative-one', 'The Negative One', 'Slipknot', 'standard', 4, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 150, 'Fast, tight low-tuning chugs with a stop-start groove.', 'Chug D5 slowly. Add F5 only when it feels clean.', { key: 'D minor' }],
  ['critical-darling', 'Critical Darling', 'Slipknot', 'standard', 4, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 B5 A5', 'Em G D A', 135, 'Driving metal power chords with a dark, melodic lift.', 'Loop E5 to G5 slowly. Then add A5 in the chorus.', { key: 'E minor' }],
  ['birth-of-the-cruel', 'Birth of the Cruel', 'Slipknot', 'standard', 4, 'E5 G5 F5 E5 | E5 G5 F5 E5 | C5 D5 E5 E5 | E5 G5 A5 B5', 'Em G D A', 130, 'Heavy low power chords with an uneasy, lurching beat.', 'Start at half speed. Loop E5 to G5 and count every beat.', { key: 'E minor' }],
  ['the-dying-song', 'The Dying Song (Time to Sing)', 'Slipknot', 'standard', 4, 'E5 G5 A5 E5 | E5 G5 A5 E5 | A5 G5 E5 F5 | E5 G5 A5 B5', 'Em G D A', 140, 'Fast power-chord riffing with a big, stomping chorus.', 'Loop E5 to G5 slowly. Keep the low strings muted.', { key: 'E minor' }],
  ['scissors', 'Scissors', 'Slipknot', 'standard', 3, 'E5 E5 D5 D5 | E5 E5 D5 D5 | E5 F5 E5 D5 | E5 G5 F5 E5', 'Em G D A', 85, 'A slow, dark, low-tuning song with long heavy sections.', 'Chug E5 slowly. Add D5 after ten clean repeats.', { key: 'E minor' }],
  ['get-this', 'Get This', 'Slipknot', 'standard', 4, 'B5 B5 D5 B5 | B5 B5 D5 B5 | C5 D5 B5 B5 | B5 D5 E5 F#5', 'Em G D A', 145, 'Fast Drop B-style chugs with a tight, bouncy riff.', 'Loop B5 to D5 slowly. Keep the chugs short.', { key: 'B minor' }],
  ['a-liars-funeral', "A Liar's Funeral", 'Slipknot', 'standard', 4, 'E5 F5 E5 E5 | E5 F5 E5 E5 | E5 F5 G5 F5 | E5 G5 A5 B5', 'Em G D A', 120, 'A slow, quiet opening that builds into heavy power chords.', 'Start with E5 alone. Add F5 when the slow chug is even.', { key: 'E minor' }],

  // Metallica (2)
  ['spit-out-the-bone', 'Spit Out the Bone', 'Metallica', 'standard', 4, 'E5 F5 G5 E5 | E5 F5 G5 E5 | E5 G5 F5 E5 | E5 G5 A5 B5', 'Em G D A', 190, 'Very fast thrash chugs with tight changes and stamina.', 'Start at half speed. Loop E5 to F5 before adding G5.', { key: 'E minor' }],
  ['bleeding-me', 'Bleeding Me', 'Metallica', 'standard', 3, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 72, 'A slow, heavy ballad with clean chords and a long build.', 'Loop Em to C slowly. Let each chord ring.', { key: 'G major' }],

  // Rage Against The Machine (2)
  ['settle-for-nothing', 'Settle for Nothing', 'Rage Against The Machine', 'standard', 3, 'D5 C5 F5 G5 | D5 C5 F5 G5 | D5 F5 G5 A5 | D5 C5 G5 D5', 'Dm F C G', 140, 'A tense, funky groove with quick power-chord changes.', 'Loop D5 to C5 slowly. Keep the rests clean.', { key: 'D minor' }],
  ['snakecharmer', 'Snakecharmer', 'Rage Against The Machine', 'standard', 3, 'E5 G5 A5 G5 | E5 G5 A5 G5 | E5 F5 E5 G5 | E5 A5 G5 E5', 'Em G D A', 108, 'A slinky, heavy riff that must stay in a tight groove.', 'Loop E5 to G5 slowly. Count every beat.', { key: 'E minor' }],

  // Pantera (2)
  ['a-new-level', 'A New Level', 'Pantera', 'standard', 4, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A heavy, stomping groove with low chugs and a big chorus.', 'Chug D5 slowly. Add F5 next. Keep the low strings muted.', { key: 'D minor' }],
  ['the-great-southern-trendkill', 'The Great Southern Trendkill', 'Pantera', 'standard', 4, 'E5 E5 F5 E5 | E5 E5 F5 E5 | E5 F5 G5 E5 | E5 G5 A5 B5', 'Em G D A', 145, 'Fast, aggressive power chords with a raw, heavy feel.', 'Start at half speed. Loop E5 to F5.', { key: 'E minor' }],

  // Tool (2)
  ['jambi', 'Jambi', 'Tool', 'standard', 4, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A patient, odd-feeling groove that needs careful counting.', 'Loop D5 to F5 slowly. Count every beat out loud.', { key: 'D minor' }],
  ['parabola', 'Parabola', 'Tool', 'standard', 4, 'B5 D5 E5 D5 | B5 D5 E5 D5 | G5 A5 B5 B5 | B5 D5 E5 F#5', 'Em G D A', 130, 'Heavy low power chords with a slow, hypnotic pulse.', 'Chug B5 slowly. Add D5 when it feels clean.', { key: 'B minor' }],

  // Deftones (2)
  ['hexagram', 'Hexagram', 'Deftones', 'standard', 4, 'F5 F5 Eb5 F5 | F5 F5 Eb5 F5 | F5 Eb5 Db5 Eb5 | F5 Ab5 Bb5 F5', 'Dm F C G', 140, 'A heavy, drop-tuned wall of sound with tight changes.', 'Start at half speed. Loop F5 to Eb5. Keep the chugs short.', { key: 'F minor' }],
  ['ohms', 'Ohms', 'Deftones', 'standard', 4, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 130, 'A big, dreamy metal riff with a steady, driving pulse.', 'Loop D5 to F5 slowly. Let the chorus chords ring.', { key: 'D minor' }],

  // Korn (2)
  ['adidas', 'A.D.I.D.A.S.', 'Korn', 'standard', 3, 'C5 Eb5 F5 Eb5 | C5 Eb5 F5 Eb5 | Ab5 Bb5 C5 C5 | C5 Eb5 F5 G5', 'Dm F C G', 115, 'A low, bouncy drop-tuning groove with tight chugs.', 'Loop C5 to Eb5 slowly. Keep the rests short and clean.', { key: 'C minor' }],
  ['coming-undone', 'Coming Undone', 'Korn', 'standard', 3, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | Ab5 Bb5 C5 Eb5 | C5 F5 Eb5 G5', 'Dm F C G', 125, 'A heavy, mechanical riff with a stomping chorus.', 'Chug C5 slowly. Add Eb5 and F5 next.', { key: 'C minor' }],

  // System Of A Down (2)
  ['suite-pee', 'Suite-Pee', 'System Of A Down', 'standard', 4, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | C5 Bb5 Ab5 G5 | C5 Eb5 F5 G5', 'Dm F C G', 125, 'Fast, strange power-chord changes with a raw punk edge.', 'Start at half speed. Loop C5 to Eb5.', { key: 'C minor' }],
  ['question-soad', 'Question!', 'System Of A Down', 'standard', 3, 'C5 Eb5 F5 C5 | C5 Eb5 F5 C5 | Ab5 Bb5 C5 C5 | C5 Eb5 F5 G5', 'Dm F C G', 105, 'A moody low-tuning riff with a big, open chorus.', 'Loop C5 to Eb5 slowly. Keep the chords even.', { key: 'C minor' }],

  // Alice In Chains (2)
  ['dam-that-river', 'Dam That River', 'Alice In Chains', 'standard', 4, 'E5 E5 D5 E5 | E5 E5 D5 E5 | E5 G5 A5 E5 | E5 G5 A5 B5', 'Em G D A', 150, 'A fast, grinding riff with tight low changes.', 'Start at half speed. Loop E5 to D5.', { key: 'E minor' }],
  ['rain-when-i-die', 'Rain When I Die', 'Alice In Chains', 'standard', 3, 'Bm G D A | Bm G D A | Em G D A | Bm G D A', 'Em C G D', 68, 'A slow, dark, heavy song with long ringing chords.', 'Strum Bm slowly. Use the easy Em shape if Bm feels hard.', { key: 'B minor' }],

  // Soundgarden (2)
  ['loud-love', 'Loud Love', 'Soundgarden', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | E5 G5 A5 B5 | E5 G5 A5 E5', 'Em G D A', 130, 'A heavy, driving riff that must stay tight and loud.', 'Loop E5 to G5 slowly. Keep the chugs even.', { key: 'E minor' }],
  ['like-suicide', 'Like Suicide', 'Soundgarden', 'standard', 3, 'Dm Bb F C | Dm Bb F C | F C Dm Bb | Dm Bb F C', 'Dm F C G', 90, 'A dark, slow song with barre chords and a heavy build.', 'Loop Dm to Bb slowly. Use easy shapes if needed.', { key: 'D minor' }],

  // Stone Sour (2)
  ['say-youll-haunt-me', "Say You'll Haunt Me", 'Stone Sour', 'standard', 3, 'Em C G D | Em C G D | Am Em C D | Em C G D', 'Em C G D', 130, 'A dark rock strum with clean changes and a big chorus.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],
  ['song-3', 'Song #3', 'Stone Sour', 'standard', 2, 'Am F C G | Am F C G | Dm Am F G | C G Am F', 'Am F C G', 148, 'A bright, steady rock strum with quick chord changes.', 'Loop Am to F slowly. Then add C and G.', { key: 'C major' }],

  // Papa Roach (2)
  ['broken-home', 'Broken Home', 'Papa Roach', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A tense, heavy riff with tight low chugs.', 'Chug D5 slowly. Add F5 next.', { key: 'D minor' }],
  ['getting-away-with-murder', 'Getting Away with Murder', 'Papa Roach', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | E5 G5 A5 B5 | E5 A5 G5 E5', 'Em G D A', 140, 'A driving rock riff with quick power-chord changes.', 'Loop E5 to G5 slowly. Then add A5 in the chorus.', { key: 'E minor' }],

  // Rob Zombie (2)
  ['superbeast', 'Superbeast', 'Rob Zombie', 'standard', 3, 'C5 Eb5 F5 C5 | C5 Eb5 F5 C5 | Ab5 Bb5 C5 Eb5 | C5 F5 Eb5 G5', 'Dm F C G', 125, 'A stomping industrial groove with tight low power chords.', 'Chug C5 slowly. Add Eb5 and F5 next.', { key: 'C minor' }],
  ['living-dead-girl', 'Living Dead Girl', 'Rob Zombie', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 130, 'A bouncy, dark riff with quick power-chord changes.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // Ghost (2)
  ['cirice', 'Cirice', 'Ghost', 'standard', 2, 'Em D C B7 | Em D C B7 | C D Em Em | Em D C B7', 'Em D C B7', 82, 'A slow, moody rock song with clean changes and a big chorus.', 'Loop Em to D slowly. Then add C and B7.', { key: 'E minor' }],
  ['mary-on-a-cross', 'Mary on a Cross', 'Ghost', 'standard', 1, 'C G Am F | C G Am F | Dm Am F G | C G Am F', 'C G Am F', 130, 'A bright, steady strum with four easy open chords.', 'Loop C to G slowly. Then add Am and F.', { key: 'C major' }],

  // Sleep Token (2)
  ['alkaline', 'Alkaline', 'Sleep Token', 'standard', 3, 'Bm G D A | Bm G D A | Em G D A | Bm G D A', 'Em G D A', 100, 'A moody, atmospheric song with barre chords and space.', 'Loop Bm to G slowly. Use the easy Em shape if Bm feels hard.', { key: 'B minor' }],
  ['the-offering', 'The Offering', 'Sleep Token', 'standard', 3, 'Am F C G | Am F C G | Dm Am F G | F C G Am', 'Am F C G', 105, 'A dark, rising song with a dramatic heavy chorus.', 'Loop Am to F slowly. Then add C and G.', { key: 'A minor' }],

  // Rise Against (2)
  ['swing-life-away', 'Swing Life Away', 'Rise Against', 'standard', 1, 'D A G D | D A G D | Bm G D A | D A G D', 'D A G D', 90, 'A slow acoustic song with easy open chords.', 'Strum D to A slowly. Then add G and Bm when ready.', { key: 'D major' }],
  ['ready-to-fall', 'Ready to Fall', 'Rise Against', 'standard', 3, 'E5 G5 D5 A5 | E5 G5 D5 A5 | E5 G5 D5 A5 | C5 D5 E5 G5', 'Em G D A', 160, 'Fast punk rock with driving changes and a big chorus.', 'Loop E5 to G5 at half speed. Keep the strum steady.', { key: 'E minor' }],

  // Sum 41 (2)
  ['the-hell-song', 'The Hell Song', 'Sum 41', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 175, 'A fast, bright punk riff with quick power-chord changes.', 'Start at half speed. Loop D5 to F5.', { key: 'D minor' }],
  ['pieces', 'Pieces', 'Sum 41', 'standard', 2, 'G D Em C | G D Em C | C D Em Em | G D Em C', 'G D Em C', 165, 'A driving rock strum with a big, open chorus.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],

  // My Chemical Romance (2)
  ['im-not-okay-i-promise', "I'm Not Okay (I Promise)", 'My Chemical Romance', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 170, 'A fast punk rock riff with tight low changes.', 'Start at half speed. Loop D5 to F5.', { key: 'D minor' }],
  ['helena', 'Helena', 'My Chemical Romance', 'standard', 2, 'Em C G D | Em C G D | Am Em C D | Em C G D', 'Em C G D', 170, 'A dramatic, fast rock strum with clean open chords.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Evanescence (2)
  ['going-under', 'Going Under', 'Evanescence', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 125, 'A heavy, dramatic riff with a big chorus.', 'Chug D5 slowly. Add F5 next.', { key: 'D minor' }],
  ['call-me-when-youre-sober', "Call Me When You're Sober", 'Evanescence', 'standard', 2, 'Em C G D | Em C G D | Am C G D | Em C G D', 'Em C G D', 100, 'A dark rock strum with clean changes and a big chorus.', 'Loop Em to C slowly. Then add G and D.', { key: 'E minor' }],

  // Halestorm (2)
  ['i-get-off', 'I Get Off', 'Halestorm', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | F5 G5 A5 A5 | D5 F5 G5 A5', 'Dm F C G', 105, 'A heavy rock riff with tight low power chords.', 'Loop D5 to F5 slowly. Keep the chugs even.', { key: 'D minor' }],
  ['heres-to-us', "Here's to Us", 'Halestorm', 'standard', 1, 'G D Em C | G D Em C | C D Em Em | G D Em C', 'G D Em C', 75, 'A gentle acoustic ballad with easy open chords.', 'Strum G to D slowly. Then add Em and C.', { key: 'G major' }],

  // Bring Me The Horizon (2)
  ['throne', 'Throne', 'Bring Me The Horizon', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 135, 'A big, modern rock riff with a huge chorus.', 'Loop D5 to F5 slowly. Keep the low strings muted.', { key: 'D minor' }],
  ['drown', 'Drown', 'Bring Me The Horizon', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 B5 A5', 'Em G D A', 145, 'A slow-building heavy song with a big, open chorus.', 'Start with E5 alone. Add G5 and A5 when it feels even.', { key: 'E minor' }],

  // Pink Floyd (2)
  ['wish-you-were-here', 'Wish You Were Here', 'Pink Floyd', 'standard', 2, 'Em7 G Em7 G | Em7 G Em7 G | C D Am G | C D Am G', 'Em G C D', 62, 'A slow acoustic song with clean changes and space.', 'Loop Em7 to G slowly. Then add C and D.', { key: 'G major' }],
  ['comfortably-numb', 'Comfortably Numb', 'Pink Floyd', 'standard', 2, 'Bm A G Em | Bm A G Em | Bm A G Em | D A E A', 'Em G D A', 63, 'A slow, moody song with barre chords and a big chorus.', 'Loop Bm to A slowly. Use the easy Em shape if Bm feels hard.', { key: 'B minor' }],

  // Queen (2)
  ['crazy-little-thing-called-love', 'Crazy Little Thing Called Love', 'Queen', 'standard', 2, 'D G C G | D G C G | D G C G | Bb C D D', 'D G C G', 165, 'A fast, bouncy rockabilly strum with clean open chords.', 'Loop D to G slowly. Then add C.', { key: 'D major' }],
  ['under-pressure', 'Under Pressure', 'Queen', 'standard', 2, 'D A G A | D A G A | D A Bm G | D A G A', 'D A G A', 114, 'A steady rock strum with a repeating four-chord loop.', 'Loop D to A slowly. Then add G.', { key: 'D major' }],

  // Guns N' Roses (2)
  ['patience', 'Patience', 'Guns N\' Roses', 'standard', 1, 'G C D G | G C D G | G C D G | Em C D G', 'G C D Em', 60, 'A slow acoustic song with gentle open chords.', 'Strum G to C slowly. Then add D.', { key: 'G major' }],
  ['knockin-on-heavens-door', "Knockin' on Heaven's Door", 'Guns N\' Roses', 'standard', 1, 'G D Am G | G D Am G | G D C G | G D Am G', 'G D Am C', 70, 'A slow, easy acoustic strum with four open chords.', 'Strum G to D slowly. Then add Am and C.', { key: 'G major' }],

  // Led Zeppelin (2)
  ['rock-and-roll', 'Rock and Roll', 'Led Zeppelin', 'standard', 2, 'A A D A | A A D A | D A E A | A D E A', 'A D E A', 165, 'A fast, driving rock strum with a classic beat.', 'Loop A to D slowly. Then add E.', { key: 'A major' }],
  ['immigrant-song', 'Immigrant Song', 'Led Zeppelin', 'standard', 3, 'F#5 F#5 A5 E5 | F#5 F#5 A5 E5 | F#5 A5 B5 E5 | F#5 E5 F#5 A5', 'Em G D A', 115, 'A fast, galloping riff that must stay tight.', 'Chug F#5 slowly. Add A5 when the low riff is even.', { key: 'F# minor' }],

  // Black Sabbath (2)
  ['heaven-and-hell', 'Heaven and Hell', 'Black Sabbath', 'standard', 3, 'E5 E5 G5 D5 | E5 E5 G5 D5 | E5 G5 A5 E5 | E5 G5 D5 A5', 'Em G D A', 120, 'A heavy, mid-tempo riff with a big, open chorus.', 'Loop E5 to G5 slowly. Then add D5.', { key: 'E minor' }],
  ['children-of-the-grave', 'Children of the Grave', 'Black Sabbath', 'standard', 3, 'E5 E5 G5 E5 | E5 E5 G5 E5 | E5 G5 A5 B5 | E5 G5 A5 E5', 'Em G D A', 135, 'A driving metal riff with tight low chugs.', 'Chug E5 slowly. Add G5 when it feels clean.', { key: 'E minor' }],

  // Ozzy Osbourne (2)
  ['mama-im-coming-home', "Mama, I'm Coming Home", 'Ozzy Osbourne', 'standard', 1, 'G D Em C | G D Em C | C D G Em | G D Em C', 'G D Em C', 75, 'A gentle ballad with easy open chords and a slow beat.', 'Strum G to D slowly. Then add Em and C.', { key: 'G major' }],
  ['shot-in-the-dark', 'Shot in the Dark', 'Ozzy Osbourne', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 128, 'A driving rock riff with a big, bright chorus.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],

  // Judas Priest (2)
  ['painkiller', 'Painkiller', 'Judas Priest', 'standard', 4, 'E5 F5 E5 F5 | E5 F5 E5 F5 | E5 F5 G5 E5 | E5 G5 A5 B5', 'Em G D A', 190, 'Very fast metal power chords with a screaming chorus.', 'Start at half speed. Loop E5 to F5 and keep the chugs short.', { key: 'E minor' }],
  ['youve-got-another-thing-comin', "You've Got Another Thing Comin'", 'Judas Priest', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 140, 'A fast, driving metal riff with a strong chorus.', 'Loop E5 to G5 slowly. Then add A5.', { key: 'E minor' }],

  // Iron Maiden (2)
  ['fear-of-the-dark', 'Fear of the Dark', 'Iron Maiden', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 120, 'A long, dark metal song with a big, singalong chorus.', 'Loop E5 to G5 slowly. Keep the low chugs even.', { key: 'E minor' }],
  ['wasted-years', 'Wasted Years', 'Iron Maiden', 'standard', 2, 'Em C G D | Em C G D | D C G D | G D Em C', 'Em C G D', 155, 'A bright, driving rock strum with clean chord changes.', 'Loop Em to C slowly. Then add G and D.', { key: 'G major' }],

  // Green Day (2)
  ['geek-stink-breath', 'Geek Stink Breath', 'Green Day', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 170, 'A fast punk song with tight power-chord changes.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],
  ['bang-bang', 'Bang Bang', 'Green Day', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 160, 'A fast, punchy punk riff with a big chorus.', 'Loop D5 to F5 at half speed. Keep the chugs short.', { key: 'D minor' }],

  // blink-182 (2)
  ['josie', 'Josie', 'blink-182', 'standard', 2, 'D A G A | D A G A | Bm G D A | D A G A', 'D A G A', 185, 'A fast pop-punk strum with quick, clean changes.', 'Loop D to A slowly. Then add G.', { key: 'D major' }],
  ['first-date', 'First Date', 'blink-182', 'standard', 2, 'D A G A | D A G A | Bm G D A | D A G A', 'D A G A', 160, 'A bright pop-punk strum with easy open chords.', 'Loop D to A slowly. Then add G and Bm when ready.', { key: 'D major' }],

  // Foo Fighters (2)
  ['ill-stick-around', "I'll Stick Around", 'Foo Fighters', 'standard', 3, 'G5 A5 B5 A5 | G5 A5 B5 A5 | C5 D5 G5 G5 | G5 A5 B5 D5', 'G Em C D', 140, 'A tight rock riff with a raw, punky edge.', 'Loop G5 to A5 slowly. Keep the chugs even.', { key: 'G major' }],
  ['rope', 'Rope', 'Foo Fighters', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 135, 'A driving rock riff with a steady beat and a big chorus.', 'Loop D5 to F5 slowly. Keep the chugs short.', { key: 'D minor' }],

  // Pearl Jam (2)
  ['go', 'Go', 'Pearl Jam', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 180, 'A fast, driving punk rock song with tight changes.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],
  ['wishlist', 'Wishlist', 'Pearl Jam', 'standard', 1, 'G C D G | G C D G | Em C G D | G C D G', 'G C D Em', 130, 'A bright, steady strum with easy open chords.', 'Loop G to C slowly. Then add D.', { key: 'G major' }],

  // Nirvana (2)
  ['territorial-pissings', 'Territorial Pissings', 'Nirvana', 'standard', 3, 'D5 F5 G5 F5 | D5 F5 G5 F5 | Bb5 C5 D5 D5 | D5 F5 G5 A5', 'Dm F C G', 160, 'A fast, raw punk riff with tight low chugs.', 'Start at half speed. Loop D5 to F5.', { key: 'D minor' }],
  ['scentless-apprentice', 'Scentless Apprentice', 'Nirvana', 'standard', 4, 'C5 Eb5 F5 G5 | C5 Eb5 F5 G5 | Ab5 Bb5 C5 Eb5 | C5 F5 Eb5 G5', 'Dm F C G', 130, 'A heavy, dark riff with low drop-tuning power chords.', 'Chug C5 slowly. Add Eb5 and F5 next.', { key: 'C minor' }],

  // Weezer (2)
  ['my-name-is-jonas', 'My Name Is Jonas', 'Weezer', 'standard', 2, 'G D Em C | G D Em C | C D Em G | G D Em C', 'G D Em C', 150, 'A bright, fast rock strum with clean changes.', 'Loop G to D slowly. Then add Em and C.', { key: 'G major' }],
  ['hash-pipe', 'Hash Pipe', 'Weezer', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 150, 'A heavy, stomping riff with tight power chords.', 'Loop E5 to G5 slowly. Keep the chugs short.', { key: 'E minor' }],

  // The Offspring (2)
  ['gotta-get-away', 'Gotta Get Away', 'The Offspring', 'standard', 2, 'D A G A | D A G A | G A D D | D A G A', 'D A G A', 160, 'A fast punk strum with easy open chords.', 'Loop D to A slowly. Then add G.', { key: 'D major' }],
  ['hammerhead', 'Hammerhead', 'The Offspring', 'standard', 3, 'E5 G5 A5 E5 | E5 G5 A5 E5 | C5 D5 E5 G5 | E5 G5 A5 B5', 'Em G D A', 180, 'A fast punk rock riff with a big, driving chorus.', 'Start at half speed. Loop E5 to G5.', { key: 'E minor' }],

  // Eagles (2)
  ['hotel-california', 'Hotel California', 'Eagles', 'standard', 2, 'Bm F# A E | Bm F# A E | G D Em F# | G D F# Bm', 'Em G D A', 75, 'A slow, famous chord sequence with barre chords.', 'Loop Bm to F# slowly. Use easy shapes if needed.', { key: 'B minor' }],
  ['take-it-easy', 'Take It Easy', 'Eagles', 'standard', 1, 'G D C G | G D C G | G Em C D | G D C G', 'G D C Em', 140, 'A bright, easygoing strum with open chords.', 'Loop G to D slowly. Then add C.', { key: 'G major' }],

  // Lynyrd Skynyrd (2)
  ['simple-man', 'Simple Man', 'Lynyrd Skynyrd', 'standard', 1, 'C G Am Am | C G Am Am | C G D D | C G Am Am', 'C G Am D', 105, 'A slow, steady acoustic strum with easy open chords.', 'Loop C to G slowly. Then add Am.', { key: 'G major' }],
  ['tuesdays-gone', 'Tuesday\'s Gone', 'Lynyrd Skynyrd', 'standard', 2, 'G D Em C | G D Em C | C G D Em | G D Em C', 'G D Em C', 80, 'A slow, gentle song with clean open chords.', 'Strum G to D slowly. Then add Em and C.', { key: 'G major' }],

  // The Beatles (2)
  ['let-it-be', 'Let It Be', 'The Beatles', 'standard', 1, 'C G Am F | C G Am F | C F C G | C G Am F', 'C G Am F', 75, 'A slow, gentle ballad with four easy open chords.', 'Strum C to G slowly. Then add Am and F.', { key: 'C major' }],
  ['here-comes-the-sun', 'Here Comes the Sun', 'The Beatles', 'standard', 1, 'D G A D | D G A D | Bm G D A | D G A D', 'D G A D', 110, 'A bright, gentle strum with easy open chords.', 'Loop D to G slowly. Then add A.', { key: 'D major' }]
];

export const EXPANSION5_KEYS = Object.fromEntries(
  EXPANSION5_DEFS.map((def) => [def[0], def[10] && def[10].key]).filter((pair) => pair[1])
);
