// The song library: 40 starter songs. Every practice excerpt is an original
// short exercise, written for LOUD. No published tabs. No lyrics.
//
// To add a song, add one makeSong({...}) entry to SONGS below.

export function createSongLibrary({ CHORDS, STANDARD_TUNING, makeTab }) {
  // -------------------------------------------------------------------------
  // Tunings
  // -------------------------------------------------------------------------

  const TUNE = {
    standard: { name: 'Standard', notes: 'E A D G B E', strings: ['E', 'A', 'D', 'G', 'B', 'E'] },
    eb: { name: 'Eb standard', notes: 'Eb Ab Db Gb Bb Eb', strings: ['Eb', 'Ab', 'Db', 'Gb', 'Bb', 'Eb'] },
    dropD: { name: 'Drop D', notes: 'D A D G B E', strings: ['D', 'A', 'D', 'G', 'B', 'E'] },
    dStandard: { name: 'D standard', notes: 'D G C F A D', strings: ['D', 'G', 'C', 'F', 'A', 'D'] },
    dropC: { name: 'Drop C', notes: 'C G C F A D', strings: ['C', 'G', 'C', 'F', 'A', 'D'] },
    dropCSharp: { name: 'Drop C#', notes: 'C# G# C# F# A# D#', strings: ['C#', 'G#', 'C#', 'F#', 'A#', 'D#'] },
    dropB: { name: 'Drop B', notes: 'B F# B E G# C#', strings: ['B', 'F#', 'B', 'E', 'G#', 'C#'] },
    dropA: { name: 'Drop A', notes: 'A E A D F# B', strings: ['A', 'E', 'A', 'D', 'F#', 'B'] },
    cSharp: { name: 'C# standard', notes: 'C# F# B E G# C#', strings: ['C#', 'F#', 'B', 'E', 'G#', 'C#'] }
  };

  function tuningNotice(tuneKey, extra = '') {
    if (tuneKey === 'standard') return undefined;
    const t = TUNE[tuneKey];
    const texts = {
      eb: 'Tune all 6 strings down half a step to Eb Ab Db Gb Bb Eb. Turn each peg slowly.',
      dropD: 'Tune the thickest string down to D. The other five strings stay A D G B E.',
      dStandard: 'Tune all 6 strings down a whole step to D G C F A D. Loose strings are normal.',
      dropC: 'Tune all 6 strings down to C G C F A D. Turn the pegs slowly and ask an adult for help.',
      dropCSharp: 'Tune all 6 strings down to C# G# C# F# A# D#. Turn the pegs slowly and ask an adult for help.',
      dropB: 'Tune all 6 strings down to B F# B E G# C#. The thick string goes very low. Turn the pegs slowly and ask an adult for help. Loose or buzzy strings are normal in Drop B.',
      dropA: 'Tune all 6 strings down to A E A D F# B. This is very low. It needs thick strings and an adult to help. It is fine to stay in standard tuning for now.',
      cSharp: 'Tune all 6 strings down to C# F# B E G# C#. This is low. Turn the pegs slowly and ask an adult for help.'
    };
    const notice = { title: `${t.name} tuning needed`, text: `${texts[tuneKey]}${extra ? ` ${extra}` : ''}` };
    // Drop A is below the range of the app's tuner, so do not send the player there.
    if (tuneKey !== 'dropA') notice.link = { label: 'Open the tuner', href: '#/tools/tuner' };
    return notice;
  }

  // -------------------------------------------------------------------------
  // Chord shapes for songs
  // -------------------------------------------------------------------------

  const DIFFICULTY_LABELS = { 1: 'Easy', 2: 'Easy+', 3: 'Medium', 4: 'Hard', 5: 'Very hard' };

  const ARTIST_THEME = {
    Slipknot: 'pink',
    Metallica: 'orange',
    'Rage Against the Machine': 'orange',
    Pantera: 'pink',
    'AC/DC': 'orange',
    Nirvana: 'gold',
    'Limp Bizkit': 'orange',
    'System of a Down': 'pink',
    Disturbed: 'pink',
    'Pearl Jam': 'gold',
    'Marilyn Manson': 'pink',
    'Green Day': 'orange',
    'blink-182': 'gold',
    Traditional: 'gold',
    'Bob Marley': 'gold',
    'Johnny Cash': 'gold',
    'Ben E. King': 'gold',
    'The Beatles': 'gold'
  };

  const NOTE_NAMES = {
    E: 'E', F: 'F', 'F#': 'F sharp', Gb: 'G flat', G: 'G', 'G#': 'G sharp', Ab: 'A flat',
    A: 'A', 'A#': 'A sharp', Bb: 'B flat', B: 'B', C: 'C', 'C#': 'C sharp', Db: 'D flat',
    D: 'D', 'D#': 'D sharp', Eb: 'E flat'
  };

  function powerFull(name) {
    return `${NOTE_NAMES[name.replace(/5$/, '')] || name} power chord`;
  }

  // Standard tuning power chord with the root on the thickest string.
  function stdPower6(name, fret) {
    return {
      id: `std6-${name}`, name, full: powerFull(name), group: 'power',
      frets: [fret, fret + 2, fret + 2, -1, -1, -1],
      fingers: fret === 0 ? [0, 1, 3, 0, 0, 0] : [1, 3, 4, 0, 0, 0],
      ...(fret >= 2 ? { startFret: fret } : {}),
      tip: fret === 0 ? 'Play only the 3 thickest strings.' : `Same shape as E5, moved to fret ${fret}.`
    };
  }

  // Standard tuning power chord with the root on the A string.
  function stdPower5(name, fret) {
    return {
      id: `std5-${name}`, name, full: powerFull(name), group: 'power',
      frets: [-1, fret, fret + 2, fret + 2, -1, -1],
      fingers: fret === 0 ? [0, 0, 1, 3, 0, 0] : [0, 1, 3, 4, 0, 0],
      ...(fret >= 2 ? { startFret: fret } : {}),
      tip: fret === 0 ? 'Start on the open A string. Play 3 strings.' : `Root on the A string at fret ${fret}. Play 3 strings.`
    };
  }

  // Power chord shape for standard-style lowered tunings (D standard, C# standard, Eb standard).
  function root6Power(tuneKey, name, fret) {
    const t = TUNE[tuneKey];
    return {
      id: `${tuneKey}-6-${name}`, name, full: `${powerFull(name)} in ${t.name}`, group: 'power',
      tuning: t.strings, tuningLabel: t.name,
      frets: [fret, fret + 2, fret + 2, -1, -1, -1],
      fingers: fret === 0 ? [0, 1, 3, 0, 0, 0] : [1, 3, 4, 0, 0, 0],
      ...(fret >= 2 ? { startFret: fret } : {}),
      tip: `Root on the thick ${t.name} string at fret ${fret}. Play the 3 thickest strings.`
    };
  }

  // One-finger power chord across the 3 thickest strings in a drop tuning.
  function dropPower(tuneKey, name, fret, tip) {
    const t = TUNE[tuneKey];
    return {
      id: `${tuneKey}-drop-${name}`, name, full: `${powerFull(name)} in ${t.name}`, group: 'power',
      tuning: t.strings, tuningLabel: t.name,
      frets: [fret, fret, fret, -1, -1, -1],
      fingers: fret === 0 ? [0, 0, 0, 0, 0, 0] : [1, 1, 1, 0, 0, 0],
      ...(fret > 0 ? { barre: { fret, from: 6, to: 4, finger: 1 } } : {}),
      ...(fret >= 2 ? { startFret: fret } : {}),
      tip: tip || (fret === 0 ? 'All 3 thickest strings open. Huge and low.' : `Lay one finger across the 3 thickest strings at fret ${fret}.`)
    };
  }

  // A chord shape used in a lowered tuning, given its sounding name.
  function tunedChord(tuneKey, name, full, frets, fingers, tip, extra = {}) {
    const t = TUNE[tuneKey];
    return {
      id: `${tuneKey}-${name}`, name, full, group: 'open',
      tuning: t.strings, tuningLabel: t.name,
      frets, fingers, tip, ...extra
    };
  }

  const EXTRA_STD = {
    'Bb5': stdPower5('Bb5', 1),   // x133
    'Ab5': stdPower6('Ab5', 4),   // 466
    'Db5': stdPower5('Db5', 4),   // x466
    'C#5': stdPower5('C#5', 4),   // x466
    'Gb5': stdPower6('Gb5', 2),   // 244
    'D#5': stdPower5('D#5', 6)    // x688
  };

  const STD = { ...CHORDS, ...EXTRA_STD };

  function pick(...refs) {
    return refs.map((ref) => (typeof ref === 'string' ? STD[ref] : ref));
  }

  function dropSet(tuneKey, rows) {
    const out = {};
    for (const [name, fret] of rows) out[name] = dropPower(tuneKey, name, fret);
    return out;
  }

  function root6Set(tuneKey, rows) {
    const out = {};
    for (const [name, fret] of rows) out[name] = root6Power(tuneKey, name, fret);
    return out;
  }

  // Low 3 strings, one finger, one shape.
  const DB = dropSet('dropB', [['B5', 0], ['C5', 1], ['C#5', 2], ['D5', 3], ['E5', 5], ['F#5', 7], ['G#5', 9]]);
  const DA = dropSet('dropA', [['A5', 0], ['C5', 3], ['D5', 5], ['E5', 7]]);
  const DD = dropSet('dropD', [['D5', 0], ['E5', 2], ['F5', 3], ['G5', 5], ['A5', 7]]);
  const DC = dropSet('dropC', [['C5', 0], ['Eb5', 3], ['F5', 5], ['G5', 7]]);
  const DCS = dropSet('dropCSharp', [['C#5', 0], ['D5', 1], ['D#5', 2], ['E5', 3], ['F5', 4], ['F#5', 5], ['G5', 6]]);

  // Root on the thickest string, standard power-chord shape.
  const DSTD = root6Set('dStandard', [['D5', 0], ['Eb5', 1], ['E5', 2], ['F5', 3], ['G5', 5], ['A5', 7]]);
  const CSSTD = root6Set('cSharp', [['C#5', 0], ['D#5', 2], ['E5', 3], ['F5', 4]]);
  const EBSTD = root6Set('eb', [['Eb5', 0], ['F5', 2], ['Ab5', 5], ['Bb5', 7], ['C5', 9]]);

  // Snuff is acoustic, but the original is in C# standard. These are standard
  // open shapes moved down with the tuning, named by the chord they sound.
  const SNUFF = {
    FsharpM: tunedChord('cSharp', 'F#m', 'F sharp minor', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0], 'Use the A minor shape in C# standard.'),
    CsharpM: tunedChord('cSharp', 'C#m', 'C sharp minor', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0], 'Use the E minor shape in C# standard.'),
    D: tunedChord('cSharp', 'D', 'D major', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1], 'Use the F barre shape in C# standard.', { group: 'barre', barre: { fret: 1, from: 6, to: 1, finger: 1 } }),
    A: tunedChord('cSharp', 'A', 'A major', [-1, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0], 'Use the C shape in C# standard.')
  };

  // -------------------------------------------------------------------------
  // Tab helpers. Every stack is a chord at one column in the bar.
  // -------------------------------------------------------------------------

  const CH_A = [0, 2, 4, 6];
  const CH_B = [8, 10, 12, 14];
  const EIGHT = [0, 2, 4, 6, 8, 10, 12, 14];
  const FOUR = [0, 4, 8, 12];
  const BAR_WIDTH = 16;

  const half = (a, b) => [[a, CH_A], [b, CH_B]];
  const chug = (a) => [[a, EIGHT]];
  const strumBar = (a) => [[a, FOUR]];

  function chordTab(chords, bars) {
    const list = Array.isArray(chords) ? chords : [chords];
    const byName = {};
    for (const chord of list) byName[chord.name] = chord;
    const tuning = list[0].tuning || STANDARD_TUNING;

    // Used strings, from thinnest (top line) to thickest (bottom line).
    const used = [];
    for (let index = 5; index >= 0; index -= 1) {
      if (list.some((chord) => chord.frets[index] >= 0)) used.push(index);
    }
    const labels = used.map((index) => {
      if (index === 5 && tuning === STANDARD_TUNING) return 'e';
      return tuning[index];
    });

    const tabBars = bars.map((bar) => {
      const events = [];
      for (const [name, cols] of bar) {
        const chord = typeof name === 'string' ? byName[name] : name;
        if (!chord) throw new Error(`Unknown chord in song tab: ${name}`);
        for (const col of cols) {
          used.forEach((stringIndex, row) => {
            const fret = chord.frets[stringIndex];
            if (fret >= 0) events.push([row, fret, col]);
          });
        }
      }
      return events;
    });

    return makeTab(labels, tabBars, BAR_WIDTH, 2);
  }

  // Happy Birthday keeps its simple two-line melody.
  const HAPPY_BIRTHDAY_TAB = makeTab(['e', 'B'], [
    [[1, 3, 0], [1, 3, 2], [1, 5, 4], [1, 3, 6], [0, 3, 9], [0, 2, 11]],
    [[1, 3, 0], [1, 3, 2], [1, 5, 4], [1, 3, 6], [0, 5, 9], [0, 3, 11]],
    [[1, 3, 0], [1, 3, 2], [0, 10, 4], [0, 7, 7], [0, 3, 9], [0, 2, 11], [1, 5, 12]],
    [[0, 8, 0], [0, 8, 2], [0, 7, 4], [0, 3, 6], [0, 5, 8], [0, 3, 10]]
  ]);

  const POWER_LEGEND = 'Numbers stacked in one column play together as one power chord. Follow the stacks from left to right.';
  const STRUM_LEGEND = 'Each stack of numbers is one strum. Play 4 even strums in each bar.';

  // -------------------------------------------------------------------------
  // Song factory
  // -------------------------------------------------------------------------

  function makeSong(cfg) {
    const t = TUNE[cfg.tune];
    return {
      id: cfg.id,
      artist: cfg.artist,
      title: cfg.title,
      blurb: cfg.blurb,
      theme: cfg.theme || ARTIST_THEME[cfg.artist] || 'orange',
      difficulty: { level: cfg.level, label: DIFFICULTY_LABELS[cfg.level] },
      firstWeek: cfg.level === 1,
      tuning: { name: t.name, notes: t.notes },
      chords: cfg.chords,
      chordNote: cfg.chordNote,
      notice: cfg.notice !== undefined ? cfg.notice : tuningNotice(cfg.tune, cfg.tuningExtra),
      riff: {
        title: cfg.riffTitle,
        blurb: cfg.riffBlurb,
        tab: cfg.tab,
        legend: cfg.legend,
        tips: cfg.tips,
        ...(cfg.riffExtra ? { audioNote: cfg.riffExtra } : {})
      },
      listen: cfg.listen,
      video: {
        id: cfg.videoId,
        title: cfg.videoTitle,
        by: cfg.videoBy,
        note: cfg.videoNote || 'Official music video.'
      }
    };
  }

  // -------------------------------------------------------------------------
  // Songs
  // -------------------------------------------------------------------------

  const SONGS = [
    // -----------------------------------------------------------------------
    // Slipknot
    // -----------------------------------------------------------------------
    makeSong({
      id: 'sic', artist: 'Slipknot', title: '(sic)', tune: 'dropB', level: 5,
      blurb: 'Fast, angry low-B chugs. Pure early Slipknot energy.',
      chords: pick(DB.B5, DB.C5, DB.D5),
      chordNote: 'Three Drop B power chords on the 3 thickest strings. One finger across all three strings makes the shape.',
      riffTitle: 'Low-B stomp',
      riffBlurb: 'An original chug pattern on the low B string. Keep your picking hand loose and rest your palm near the bridge.',
      tab: chordTab(pick(DB.B5, DB.C5, DB.D5), [chug('B5'), half('B5', 'C5'), chug('B5'), half('B5', 'D5')]),
      legend: POWER_LEGEND,
      tips: ['Palm mute the low B chugs for a tight sound.', 'Start slow at 70 BPM. Speed comes later.'],
      listen: 'The low, grinding chug and the sudden stop-start hits.',
      videoId: 'm3I3-KTJbtY', videoTitle: 'Slipknot - (Sic) (Audio)', videoBy: 'Slipknot', videoNote: 'Official audio.'
    }),
    makeSong({
      id: 'duality', artist: 'Slipknot', title: 'Duality', tune: 'dropB', level: 4,
      blurb: 'Deep Drop B chugs with a mean little climb.',
      chords: pick(DB.B5, DB['C#5'], DB.D5),
      chordNote: 'These diagrams are for Drop B tuning: B F# B E G# C#. One finger across the 3 thickest strings makes each power chord.',
      notice: {
        title: 'Drop B tuning needed',
        text: 'Tune all 6 strings down to B F# B E G# C#. The thick string goes very low. Turn the pegs slowly and ask an adult for help. Loose or buzzy strings are normal in Drop B.',
        link: { label: 'Open the tuner', href: '#/tools/tuner' }
      },
      riffTitle: 'Drop-B chug',
      riffBlurb: 'An original low-B riff. Chug on the open B5, then climb to C#5 and D5. One finger presses the 3 thickest strings for the fretted chords.',
      tab: chordTab(pick(DB.B5, DB['C#5'], DB.D5), [half('B5', 'C#5'), half('B5', 'D5'), half('B5', 'C#5'), [['B5', [0, 2]], ['D5', [4, 6]], ['C#5', [8, 10, 12, 14]]]]),
      legend: POWER_LEGEND,
      tips: ['Tune to Drop B first. Open B5 uses all 3 thickest strings with no fingers down.', 'For C#5 and D5, lay one finger across the 3 thickest strings. Slide the same shape.', 'Start slow at 70 BPM. Speed comes later.'],
      riffExtra: 'Drop B is very low. If your strings feel too loose, ask an adult to help you try a heavier string set.',
      listen: 'The low, chugging guitar and the slow climb from B to C# to D.',
      videoId: '6fVE8kSM43I', videoTitle: 'Slipknot - Duality [OFFICIAL VIDEO] [HD]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'wait-and-bleed', artist: 'Slipknot', title: 'Wait and Bleed', tune: 'dropB', level: 3,
      blurb: 'A bouncy low-B riff with quick stabs up the neck.',
      chords: pick(DB.B5, DB.C5, DB['F#5']),
      chordNote: 'Three Drop B power chords. B5 is open. C5 is at fret 1. F#5 is at fret 7.',
      riffTitle: 'Bounce and stab',
      riffBlurb: 'An original Drop B pattern. Chug the open B5, jump up to F#5, then stab C5 at fret 1.',
      tab: chordTab(pick(DB.B5, DB.C5, DB['F#5']), [chug('B5'), half('B5', 'F#5'), chug('B5'), half('B5', 'C5')]),
      legend: POWER_LEGEND,
      tips: ['Keep the open B chugs short and tight.', 'Slide your one-finger shape from fret 1 to fret 7 for the jump.'],
      listen: 'The bouncy stop-start low-B chugs and the higher stab.',
      videoId: 'B1zCN0YhW1s', videoTitle: 'Slipknot - Wait and Bleed [OFFICIAL VIDEO] [HD]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'before-i-forget', artist: 'Slipknot', title: 'Before I Forget', tune: 'dropB', level: 4,
      blurb: 'Fast chugs and a rising three-chord climb.',
      chords: pick(DB['C#5'], DB.D5, DB.E5, DB.B5),
      chordNote: 'Drop B power chords at frets 2, 3, 5 and 0. Keep one finger across the 3 thickest strings.',
      riffTitle: 'Rising chug',
      riffBlurb: 'An original low chug on C#5, then step up to D5, E5 and open B5. Play it slow and even.',
      tab: chordTab(pick(DB['C#5'], DB.D5, DB.E5, DB.B5), [half('C#5', 'D5'), half('C#5', 'E5'), half('C#5', 'B5'), half('E5', 'D5')]),
      legend: POWER_LEGEND,
      tips: ['Start at 70 BPM and keep every chug even.', 'Lift your finger a little when you jump back to open B5.'],
      listen: 'The rising C#–D–E climb in the main riff.',
      videoId: 'qw2LU1yS7aw', videoTitle: 'Slipknot - Before I Forget [OFFICIAL VIDEO] [HD]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'psychosocial', artist: 'Slipknot', title: 'Psychosocial', tune: 'dropA', level: 4,
      blurb: 'A low-A pedal with huge, wide power-chord stabs.',
      chords: pick(DA.A5, DA.C5, DA.D5, DA.E5),
      chordNote: 'Drop A power chords. The open A5 is very low. Lay one finger across the 3 thickest strings.',
      riffTitle: 'Low-A pedal',
      riffBlurb: 'An original low-A chug that opens up to C5, D5 and E5. Let the low A ring out.',
      tab: chordTab(pick(DA.A5, DA.C5, DA.D5, DA.E5), [chug('A5'), half('A5', 'C5'), half('A5', 'D5'), half('A5', 'E5')]),
      legend: POWER_LEGEND,
      tips: ['Tune to Drop A only with an adult. The strings get very loose.', 'Palm mute the open A5 chugs.', 'Start slow at 70 BPM.'],
      listen: 'The low A pedal note and the big, wide power-chord hits.',
      videoId: '5abamRO41fE', videoTitle: 'Slipknot - Psychosocial [OFFICIAL VIDEO] [HD]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'the-devil-in-i', artist: 'Slipknot', title: 'The Devil in I', tune: 'dropA', level: 4,
      blurb: 'Slow, heavy Drop A stabs with a dark melody.',
      chords: pick(DA.A5, DA.C5, DA.D5, DA.E5),
      chordNote: 'Drop A power chords. One finger across the 3 thickest strings. The open A5 is very low.',
      riffTitle: 'Dark stabs',
      riffBlurb: 'An original low-A pattern. Chug the open A, then hit C5, D5 and C5 like big steps.',
      tab: chordTab(pick(DA.A5, DA.C5, DA.D5, DA.E5), [chug('A5'), half('A5', 'C5'), half('A5', 'D5'), half('D5', 'C5')]),
      legend: POWER_LEGEND,
      tips: ['Tune to Drop A only with an adult.', 'Leave a tiny gap between chords. The pauses are part of the sound.'],
      listen: 'The low A chug and the slow, dramatic pauses.',
      videoId: 'XEEasR7hVhA', videoTitle: 'Slipknot - The Devil In I [OFFICIAL VIDEO]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'surfacing', artist: 'Slipknot', title: 'Surfacing', tune: 'dropB', level: 5,
      blurb: "Fast, tight low-B stabs. One of Slipknot's heaviest songs.",
      chords: pick(DB.B5, DB.C5, DB['F#5']),
      chordNote: 'Three Drop B power chords. The open B5 is the main sound. C5 is at fret 1 and F#5 is at fret 7.',
      riffTitle: 'Tight low-B stabs',
      riffBlurb: 'An original chug on open B5 with a sharp C5 stab and a high F#5 jump. Keep every note short.',
      tab: chordTab(pick(DB.B5, DB.C5, DB['F#5']), [chug('B5'), half('B5', 'C5'), chug('B5'), half('B5', 'F#5')]),
      legend: POWER_LEGEND,
      tips: ['Start at 65 BPM. This riff gets fast, so keep it clean first.', 'Palm mute hard for a tight sound.'],
      listen: 'The fast, tight low-B stabs and the roar of the whole band.',
      videoId: 'DMj8yYRYq_c', videoTitle: 'Slipknot - Surfacing (Official Music Video) [HD]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'vermilion-pt-2', artist: 'Slipknot', title: 'Vermilion Pt. 2', tune: 'dropB', level: 3,
      blurb: 'The quiet acoustic side of Slipknot. Slow and sad.',
      chords: pick(DB['G#5'], DB.B5),
      chordNote: 'Simple Drop B power chords for practice. The original uses clean acoustic chords, not distortion.',
      tuningExtra: 'These two power chords are a simple practice version. The original uses clean acoustic chords.',
      riffTitle: 'Quiet low chords',
      riffBlurb: 'An original slow strum between G#5 at fret 9 and open B5. Play it clean.',
      tab: chordTab(pick(DB['G#5'], DB.B5), [strumBar('G#5'), strumBar('B5'), strumBar('G#5'), strumBar('B5')]),
      legend: STRUM_LEGEND,
      tips: ['Play this one clean, with no distortion.', 'Strum slowly and let each chord ring.'],
      listen: 'The clean acoustic guitar and the slow, sad mood.',
      videoId: 'LvetJ9U_tVY', videoTitle: 'Slipknot - Vermilion Pt. 2 [OFFICIAL VIDEO] [HD]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'snuff', artist: 'Slipknot', title: 'Snuff', tune: 'cSharp', level: 3,
      blurb: 'A slow, clean acoustic ballad. No shouting, just feeling.',
      chords: [SNUFF.FsharpM, SNUFF.CsharpM, SNUFF.D, SNUFF.A],
      chordNote: 'Open shapes moved down with the tuning. They sound as F#m, C#m, D and A. D uses the F barre shape.',
      tuningExtra: 'The chord shapes are open shapes, but in C# standard they sound lower.',
      riffTitle: 'Clean chord ring',
      riffBlurb: 'An original slow strum through F#m, C#m, D and A. Use the shapes in the pictures and let them ring.',
      tab: chordTab([SNUFF.FsharpM, SNUFF.CsharpM, SNUFF.D, SNUFF.A], [strumBar('F#m'), strumBar('C#m'), strumBar('D'), strumBar('A')]),
      legend: STRUM_LEGEND,
      tips: ['Play this one clean. No distortion.', 'D uses the F barre shape. Take it slowly.'],
      listen: 'The gentle acoustic guitar and the big, sad chorus.',
      videoId: 'LXEKuttVRIo', videoTitle: 'Slipknot - Snuff [OFFICIAL VIDEO] [HD]', videoBy: 'Slipknot', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Metallica
    // -----------------------------------------------------------------------
    makeSong({
      id: 'enter-sandman', artist: 'Metallica', title: 'Enter Sandman', tune: 'standard', level: 3,
      blurb: 'Low chugs and heavy power chords. The metal sound, step by step.',
      chords: pick('E5', 'F5', 'F#5', 'G5'),
      chordNote: 'Four power chords in standard tuning. Each shape uses only the 3 thickest strings. Slide the same shape along the neck.',
      riffTitle: 'Low-E chug',
      riffBlurb: 'An original power-chord pattern. Chug on E5, reach up to G5 and F#5, then come back through F5. Play it slowly first.',
      tab: chordTab(pick('E5', 'F5', 'F#5', 'G5'), [
        [['E5', CH_A], ['G5', [8, 10]], ['F#5', [12, 14]]],
        [['E5', CH_A], ['F5', [8, 10]], ['E5', [12, 14]]],
        [['E5', CH_A], ['G5', [8, 10]], ['F#5', [12, 14]]],
        [['E5', CH_A], ['F5', [8, 10]], ['E5', [12, 14]]]
      ]),
      legend: POWER_LEGEND,
      tips: ['Rest the side of your picking hand near the bridge for a tight, muted chug.', 'Start at 80 BPM. Speed comes later.'],
      listen: 'The low E chug and the climb up to G and F#.',
      videoId: 'CD-E-LDc384', videoTitle: 'Metallica: Enter Sandman (Official Music Video)', videoBy: 'Metallica', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'nothing-else-matters', artist: 'Metallica', title: 'Nothing Else Matters', tune: 'standard', level: 2,
      blurb: 'A slow, clean song you can play with open chords.',
      chords: pick('Em', 'D', 'C', 'G'),
      chordNote: 'Four open chords. Let them ring and keep the strums soft.',
      riffTitle: 'Soft open-chord ring',
      riffBlurb: 'An original slow strum through Em, D, C and G. Let every chord ring.',
      tab: chordTab(pick('Em', 'D', 'C', 'G'), [strumBar('Em'), strumBar('D'), strumBar('C'), strumBar('G')]),
      legend: STRUM_LEGEND,
      tips: ['Strum softly. This song is calm, not loud.', 'Let the open strings ring into each other.'],
      listen: 'The soft picked guitar and the slow, steady pulse.',
      videoId: 'tAGnKpE4NCI', videoTitle: 'Metallica: Nothing Else Matters (Official Music Video)', videoBy: 'Metallica', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'seek-and-destroy', artist: 'Metallica', title: 'Seek & Destroy', tune: 'standard', level: 3,
      blurb: 'Fast palm-muted chugs and a classic metal chase.',
      chords: pick('E5', 'G5', 'A5', 'C5'),
      chordNote: 'Four power chords. Keep the low E chug tight and steady.',
      riffTitle: 'The chase',
      riffBlurb: 'An original chug that jumps from E5 up to G5 and A5, then hits C5 before coming home.',
      tab: chordTab(pick('E5', 'G5', 'A5', 'C5'), [half('E5', 'G5'), half('E5', 'A5'), half('E5', 'G5'), half('C5', 'E5')]),
      legend: POWER_LEGEND,
      tips: ['Keep your picking hand near the bridge for a tight chug.', 'Start at 80 BPM and keep every chug even.'],
      listen: 'The fast palm-muted chug and the climbing power chords.',
      videoId: 'FLTchCiC0T0', videoTitle: 'Seek & Destroy (Remastered)', videoBy: 'Metallica', videoNote: 'Official audio.'
    }),
    makeSong({
      id: 'master-of-puppets', artist: 'Metallica', title: 'Master of Puppets', tune: 'standard', level: 5,
      blurb: 'The big one. Fast, tight and heavy.',
      chords: pick('E5', 'G5', 'A5', 'B5'),
      chordNote: 'Four power chords. Start slow and keep every chug even.',
      riffTitle: 'Tight thrash chug',
      riffBlurb: 'An original 4-bar chug that moves from E5 up through G5, A5 and B5.',
      tab: chordTab(pick('E5', 'G5', 'A5', 'B5'), [chug('E5'), half('E5', 'G5'), half('A5', 'B5'), half('E5', 'G5')]),
      legend: POWER_LEGEND,
      tips: ['Use short, tight palm-muted chugs.', 'Start at 65 BPM. Build speed a little at a time.'],
      listen: 'The fast, tight chugging and the sudden climb in the riff.',
      videoId: 'E0ozmU9cJDg', videoTitle: 'Master of Puppets (Remastered)', videoBy: 'Metallica', videoNote: 'Official audio.'
    }),
    makeSong({
      id: 'fade-to-black', artist: 'Metallica', title: 'Fade to Black', tune: 'standard', level: 2,
      blurb: 'A sad, clean song that starts slow and quiet.',
      chords: pick('Am', 'C', 'G', 'Em'),
      chordNote: 'Four open chords for the quiet part. Let each one ring.',
      riffTitle: 'Quiet chord ring',
      riffBlurb: 'An original slow strum through Am, C, G and Em. Play it soft.',
      tab: chordTab(pick('Am', 'C', 'G', 'Em'), [strumBar('Am'), strumBar('C'), strumBar('G'), strumBar('Em')]),
      legend: STRUM_LEGEND,
      tips: ['Play clean, with no distortion.', 'Let the last chord ring before you start again.'],
      listen: 'The clean, lonely guitar at the start, before the heavy part.',
      videoId: '9HZ_tx8aWuA', videoTitle: 'Fade To Black (Remastered)', videoBy: 'Metallica', videoNote: 'Official audio.'
    }),
    // -----------------------------------------------------------------------
    // Rage Against the Machine
    // -----------------------------------------------------------------------
    makeSong({
      id: 'killing-in-the-name', artist: 'Rage Against the Machine', title: 'Killing in the Name', tune: 'dropD', level: 3,
      blurb: 'Angry, heavy drop-D power chords. Turn it up.',
      chords: pick(DD.D5, DD.E5, DD.F5),
      chordNote: 'Three Drop D power chords. One finger across the 3 thickest strings makes each shape.',
      riffTitle: 'Drop-D punch',
      riffBlurb: 'An original low-D riff that punches up to E5 and F5. Keep each chord short and sharp.',
      tab: chordTab(pick(DD.D5, DD.E5, DD.F5), [chug('D5'), half('D5', 'E5'), half('D5', 'F5'), [['D5', CH_A], ['E5', [8, 10]], ['F5', [12, 14]]]]),
      legend: POWER_LEGEND,
      tips: ['Palm mute the low D chugs.', 'Keep the chords short and sharp. Let them punch.'],
      listen: 'The slow, heavy drop-D riff and the angry build-up.',
      videoId: 'bWXazVhlyxQ', videoTitle: 'Rage Against The Machine - Killing In the Name (Official HD Video)', videoBy: 'Rage Against the Machine', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'bulls-on-parade', artist: 'Rage Against the Machine', title: 'Bulls on Parade', tune: 'eb', level: 3,
      blurb: 'A wired, stop-start groove. One low note does most of the work.',
      chords: pick(EBSTD.F5),
      chordNote: 'The main riff is mostly one low note with a wah pedal. This practice version turns it into a steady F5 power chord.',
      riffTitle: 'Low F chug',
      riffBlurb: 'An original F5 chug. Play it tight and leave small gaps to get the stop-start feel.',
      tab: chordTab(pick(EBSTD.F5), [chug('F5'), chug('F5'), chug('F5'), chug('F5')]),
      legend: POWER_LEGEND,
      tips: ['Play every chug short and crisp.', 'The real song uses a wah pedal. You can still get the groove without one.'],
      listen: 'The scratchy, stop-start guitar and the siren-like wah effect.',
      videoId: '3L4YrGaR8E4', videoTitle: 'Rage Against The Machine - Bulls On Parade (Official HD Video)', videoBy: 'Rage Against the Machine', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'sleep-now-in-the-fire', artist: 'Rage Against the Machine', title: 'Sleep Now in the Fire', tune: 'standard', level: 3,
      blurb: 'A tight groove with a sneaky, sliding riff.',
      chords: pick('A5', 'D5', 'F5', 'C5'),
      chordNote: 'Four standard power chords. Keep the open A chug punchy.',
      riffTitle: 'Tight groove',
      riffBlurb: 'An original chug that holds A5 and answers with D5, F5 and C5. Keep your picking hand steady.',
      tab: chordTab(pick('A5', 'D5', 'F5', 'C5'), [half('A5', 'D5'), half('A5', 'F5'), half('A5', 'C5'), half('A5', 'D5')]),
      legend: POWER_LEGEND,
      tips: ['Keep the open A5 chug tight.', 'Start at 85 BPM and make every chord land on time.'],
      listen: 'The dry, tight groove and the little slide in the riff.',
      videoId: 'kl4wkIPiTcY', videoTitle: 'Rage Against The Machine - Sleep Now in the Fire (Official HD Video)', videoBy: 'Rage Against the Machine', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'guerrilla-radio', artist: 'Rage Against the Machine', title: 'Guerrilla Radio', tune: 'standard', level: 3,
      blurb: 'A jumpy, scratchy riff built on low power chords.',
      chords: pick('F#5', 'A5', 'B5'),
      chordNote: 'Three standard power chords. Keep the rhythm tight and the chords short.',
      riffTitle: 'F# pedal chug',
      riffBlurb: 'An original chug that sits on F#5 and jumps up to A5 and B5.',
      tab: chordTab(pick('F#5', 'A5', 'B5'), [chug('F#5'), half('F#5', 'A5'), half('F#5', 'B5'), half('A5', 'F#5')]),
      legend: POWER_LEGEND,
      tips: ['Keep the F#5 chug tight and even.', 'Start at 85 BPM.'],
      listen: 'The fast, stop-start groove and the radio-style sound effects.',
      videoId: 'Rm1nCYOZB-s', videoTitle: 'Rage Against The Machine - Guerrilla Radio (Official HD Video)', videoBy: 'Rage Against the Machine', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Pantera
    // -----------------------------------------------------------------------
    makeSong({
      id: 'walk', artist: 'Pantera', title: 'Walk', tune: 'dStandard', level: 4,
      blurb: 'A slow, stomping groove with a sneaky bend.',
      chords: pick(DSTD.D5, DSTD.Eb5, DSTD.F5),
      chordNote: 'D standard power chords. One low D chug drives the riff. Tune every string down one whole step.',
      riffTitle: 'D-standard stomp',
      riffBlurb: 'An original low-D groove that steps up to Eb5 and F5. Let the chugs breathe.',
      tab: chordTab(pick(DSTD.D5, DSTD.Eb5, DSTD.F5), [chug('D5'), [['D5', [0, 2, 4, 6, 8, 10]], ['Eb5', [12, 14]]], half('D5', 'F5'), [['D5', CH_A], ['Eb5', [8, 10]], ['F5', [12, 14]]]]),
      legend: POWER_LEGEND,
      tips: ['Palm mute the low D chug for a tight sound.', 'Start at 70 BPM. The groove matters more than speed.'],
      listen: 'The slow, stomping groove and the low D pedal note.',
      videoId: 'AkFqg5wAuFk', videoTitle: 'Pantera - Walk (Official Music Video) [4K]', videoBy: 'Pantera', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'cowboys-from-hell', artist: 'Pantera', title: 'Cowboys from Hell', tune: 'standard', level: 5,
      blurb: 'Fast, flashy Texas metal. Hold on tight.',
      chords: pick('E5', 'G5', 'A5'),
      chordNote: 'Three standard power chords. The low E pedal drives the riff.',
      riffTitle: 'Texas chug',
      riffBlurb: 'An original E5 pedal chug that kicks up to G5 and A5. Start slow and pick every note.',
      tab: chordTab(pick('E5', 'G5', 'A5'), [chug('E5'), half('E5', 'G5'), half('E5', 'A5'), [['E5', [0, 2]], ['G5', [4, 6]], ['E5', [8, 10]], ['G5', [12, 14]]]]),
      legend: POWER_LEGEND,
      tips: ['Start at 65 BPM. This one takes time.', 'Keep your picking hand loose and your chugs short.'],
      listen: 'The fast, flashy riff and the low E pedal note.',
      videoId: 'i97OkCXwotE', videoTitle: 'Pantera - Cowboys From Hell (Official Music Video) [4K Remaster]', videoBy: 'Pantera', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // AC/DC
    // -----------------------------------------------------------------------
    makeSong({
      id: 'back-in-black', artist: 'AC/DC', title: 'Back in Black', tune: 'standard', level: 2,
      blurb: 'A big rock riff with three classic chords. Everyone knows this one.',
      chords: pick('E5', 'D5', 'A5'),
      chordNote: 'Three power chords: E5, D5 and A5. Keep the chugs tight.',
      riffTitle: 'Back in the chug',
      riffBlurb: 'An original E5–D5–A5 chug. Play it with a steady, swaggering beat.',
      tab: chordTab(pick('E5', 'D5', 'A5'), [half('E5', 'D5'), half('E5', 'A5'), half('E5', 'D5'), half('A5', 'D5')]),
      legend: POWER_LEGEND,
      tips: ['Keep the beat steady and let it swing a little.', 'Start at 75 BPM.'],
      listen: 'The famous stop-start opening riff and the big rock swing.',
      videoId: 'pAgnJDJN4VA', videoTitle: 'AC/DC - Back In Black (Official 4K Video)', videoBy: 'AC/DC', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'thunderstruck', artist: 'AC/DC', title: 'Thunderstruck', tune: 'standard', level: 4,
      blurb: 'A fast, famous riff that sounds harder than it looks.',
      chords: pick('B5', 'A5', 'E5'),
      chordNote: 'Three power chords from the chorus. The real riff also uses fast single notes.',
      riffTitle: 'Thunder chug',
      riffBlurb: 'An original B5–A5–E5 chug. Start slow and keep your picking hand relaxed.',
      tab: chordTab(pick('B5', 'A5', 'E5'), [half('B5', 'A5'), half('B5', 'A5'), half('E5', 'A5'), half('E5', 'B5')]),
      legend: POWER_LEGEND,
      tips: ['Start at 60 BPM. Speed comes later.', 'Tap your foot on every beat.'],
      listen: 'The fast, ringing single-note riff at the start.',
      videoId: 'v2AC41dglnM', videoTitle: 'AC/DC - Thunderstruck (Official Video)', videoBy: 'AC/DC', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'highway-to-hell', artist: 'AC/DC', title: 'Highway to Hell', tune: 'standard', level: 1,
      blurb: 'A classic rock anthem with three easy open chords.',
      chords: pick('A', 'D', 'G'),
      chordNote: 'Three open chords: A, D and G. Strum the strings in each diagram.',
      riffTitle: 'Rock strum',
      riffBlurb: 'An original A–D–G–A strum. Keep your hand moving and have fun.',
      tab: chordTab(pick('A', 'D', 'G'), [strumBar('A'), strumBar('D'), strumBar('G'), strumBar('A')]),
      legend: STRUM_LEGEND,
      tips: ['Strum down 4 times in each bar.', 'Keep the beat steady. Sing along if you know it.'],
      listen: 'The simple guitar riff and the big, shout-along chorus.',
      videoId: 'l482T0yNkeo', videoTitle: 'AC/DC - Highway to Hell (Official Video)', videoBy: 'AC/DC', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Nirvana
    // -----------------------------------------------------------------------
    makeSong({
      id: 'smells-like-teen-spirit', artist: 'Nirvana', title: 'Smells Like Teen Spirit', tune: 'standard', level: 3,
      blurb: 'Quiet, then loud. Four power chords changed rock forever.',
      chords: pick('F5', 'Bb5', 'Ab5', 'Db5'),
      chordNote: 'Four standard power chords: F5, Bb5, Ab5 and Db5. Keep each chord short.',
      riffTitle: 'Quiet to loud',
      riffBlurb: 'An original chug through F5, Bb5, Ab5 and Db5. One chord per bar.',
      tab: chordTab(pick('F5', 'Bb5', 'Ab5', 'Db5'), [chug('F5'), chug('Bb5'), chug('Ab5'), chug('Db5')]),
      legend: POWER_LEGEND,
      tips: ['Start at 80 BPM.', 'Chug evenly and keep each chord short.'],
      listen: 'The quiet clean intro, then the loud power chords.',
      videoId: 'hTWKbfoikeg', videoTitle: 'Nirvana - Smells Like Teen Spirit (Official Music Video)', videoBy: 'Nirvana', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'come-as-you-are', artist: 'Nirvana', title: 'Come as You Are', tune: 'dStandard', level: 2,
      blurb: 'A calm, watery riff with a simple, heavy heartbeat.',
      chords: pick(DSTD.D5, DSTD.E5, DSTD.G5, DSTD.A5),
      chordNote: 'D standard power chords. Play them clean and let them ring.',
      riffTitle: 'Slow D-standard ring',
      riffBlurb: 'An original D5–E5–G5–A5 pattern. Play it clean and let each chord ring.',
      tab: chordTab(pick(DSTD.D5, DSTD.E5, DSTD.G5, DSTD.A5), [strumBar('D5'), strumBar('E5'), strumBar('G5'), strumBar('A5')]),
      legend: STRUM_LEGEND,
      tips: ['Play this one clean, not distorted.', 'Let each chord ring for the full bar.'],
      listen: 'The clean, watery guitar riff and the steady drum beat.',
      videoId: 'vabnZ9-ex7o', videoTitle: 'Nirvana - Come As You Are (Official Music Video)', videoBy: 'Nirvana', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Limp Bizkit
    // -----------------------------------------------------------------------
    makeSong({
      id: 'break-stuff', artist: 'Limp Bizkit', title: 'Break Stuff', tune: 'cSharp', level: 4,
      blurb: 'A short fuse of a song. Fast, bouncy and loud.',
      chords: pick(CSSTD['C#5'], CSSTD['D#5'], CSSTD.E5, CSSTD.F5),
      chordNote: 'C# standard power chords. Tune low only if you can do it safely.',
      riffTitle: 'Bouncy low chug',
      riffBlurb: 'An original low chug that steps up from C#5 to D#5, E5 and F5. Keep it bouncy.',
      tab: chordTab(pick(CSSTD['C#5'], CSSTD['D#5'], CSSTD.E5, CSSTD.F5), [chug('C#5'), half('C#5', 'D#5'), half('C#5', 'E5'), half('C#5', 'F5')]),
      legend: POWER_LEGEND,
      tips: ['Start at 70 BPM. This riff is fast when it speeds up.', 'Keep your chugs short and tight.'],
      listen: 'The bouncy low guitar riff and the sudden stop-start hits.',
      videoId: 'ZpUYjpKg9KY', videoTitle: 'Limp Bizkit - Break Stuff (Official Music Video)', videoBy: 'Limp Bizkit', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'nookie', artist: 'Limp Bizkit', title: 'Nookie', tune: 'dropCSharp', level: 4,
      blurb: 'A heavy groove with a sliding low riff.',
      chords: pick(DCS['C#5'], DCS.E5, DCS['F#5'], DCS.G5),
      chordNote: 'Drop C# power chords. These diagrams are for a 6-string guitar.',
      tuningExtra: 'The band first played this on a 4-string guitar. These shapes are a 6-string version.',
      riffTitle: 'Drop C# slide',
      riffBlurb: 'An original low chug that climbs from C#5 to E5, F#5 and G5.',
      tab: chordTab(pick(DCS['C#5'], DCS.E5, DCS['F#5'], DCS.G5), [chug('C#5'), half('C#5', 'E5'), half('E5', 'F#5'), half('F#5', 'G5')]),
      legend: POWER_LEGEND,
      tips: ['Keep one finger across the thick strings for each shape.', 'Start slow at 70 BPM.'],
      listen: 'The sliding low guitar riff and the big, lurching groove.',
      videoId: 'JTMVOzPPtiw', videoTitle: 'Limp Bizkit - Nookie (Official Music Video)', videoBy: 'Limp Bizkit', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // System of a Down
    // -----------------------------------------------------------------------
    makeSong({
      id: 'chop-suey', artist: 'System of a Down', title: 'Chop Suey!', tune: 'dropC', level: 4,
      blurb: 'Wild, fast and strange. Clean parts, then sudden heavy chords.',
      chords: pick(DC.C5, DC.Eb5, DC.F5, DC.G5),
      chordNote: 'Drop C power chords on the 3 thickest strings. One finger makes each shape.',
      riffTitle: 'Drop-C bounce',
      riffBlurb: 'An original low chug that jumps from C5 to Eb5, F5 and G5.',
      tab: chordTab(pick(DC.C5, DC.Eb5, DC.F5, DC.G5), [chug('C5'), half('C5', 'Eb5'), half('F5', 'G5'), half('G5', 'F5')]),
      legend: POWER_LEGEND,
      tips: ['Wait for the beat. The pauses are part of the riff.', 'Start at 70 BPM.'],
      listen: 'The sudden jump from clean guitar to heavy chords.',
      videoId: 'CSvFpBOe8eY', videoTitle: 'System Of A Down - Chop Suey! (Official HD Video)', videoBy: 'System of a Down', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Disturbed
    // -----------------------------------------------------------------------
    makeSong({
      id: 'down-with-the-sickness', artist: 'Disturbed', title: 'Down with the Sickness', tune: 'dropCSharp', level: 4,
      blurb: 'A creepy, heavy riff that explodes at the chorus.',
      chords: pick(DCS.D5, DCS['D#5'], DCS.F5),
      chordNote: 'Three Drop C# power chords at frets 1, 2 and 4. One finger across the 3 thickest strings.',
      riffTitle: 'Creepy low chug',
      riffBlurb: 'An original pattern that steps from D5 up to F5, then back to D5 and D#5.',
      tab: chordTab(pick(DCS.D5, DCS['D#5'], DCS.F5), [half('D5', 'F5'), half('D5', 'D#5'), [['D5', [0, 2]], ['F5', [4, 6]], ['D5', [8, 10]], ['D#5', [12, 14]]], chug('D5')]),
      legend: POWER_LEGEND,
      tips: ['Keep the chugs short and tight.', 'Start at 70 BPM and let the riff stomp.'],
      listen: 'The creepy opening and the sudden heavy riff.',
      videoId: '09LTT0xwdfw', videoTitle: 'Disturbed - Down With The Sickness (Official Music Video) [HD]', videoBy: 'Disturbed', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Pearl Jam
    // -----------------------------------------------------------------------
    makeSong({
      id: 'alive', artist: 'Pearl Jam', title: 'Alive', tune: 'standard', level: 3,
      blurb: 'A huge, soaring rock song. Play the open chords and let them ring.',
      chords: pick('A', 'G', 'D', 'E'),
      chordNote: 'Simplified open chords from the verse and chorus. The full song adds a few more changes.',
      riffTitle: 'Big open strum',
      riffBlurb: 'An original strum through A, G, D and E. Strum big and let it ring.',
      tab: chordTab(pick('A', 'G', 'D', 'E'), [strumBar('A'), strumBar('G'), strumBar('D'), strumBar('E')]),
      legend: STRUM_LEGEND,
      tips: ['Strum all the strings in each diagram.', 'Let each chord ring for the full bar.'],
      listen: 'The big, ringing open chords and the soaring guitar solo.',
      videoId: 'qM0zINtulhM', videoTitle: 'Pearl Jam - Alive (Official Video)', videoBy: 'Pearl Jam', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Marilyn Manson
    // -----------------------------------------------------------------------
    makeSong({
      id: 'the-beautiful-people', artist: 'Marilyn Manson', title: 'The Beautiful People', tune: 'dropD', level: 3,
      blurb: 'A stomping, spooky metal riff you can play with one finger.',
      chords: pick(DD.D5, DD.F5, DD.G5, DD.A5),
      chordNote: 'Drop D power chords. One finger across the 3 thickest strings.',
      riffTitle: 'Spooky stomp',
      riffBlurb: 'An original low-D chug that steps up to F5, G5 and A5.',
      tab: chordTab(pick(DD.D5, DD.F5, DD.G5, DD.A5), [chug('D5'), half('D5', 'F5'), half('D5', 'G5'), half('D5', 'A5')]),
      legend: POWER_LEGEND,
      tips: ['Keep the low D chug heavy and even.', 'Start at 80 BPM.'],
      listen: 'The stomping drum beat and the low D chug.',
      videoId: 'Ypkv0HeUvTc', videoTitle: 'Marilyn Manson - The Beautiful People', videoBy: 'Marilyn Manson', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Green Day
    // -----------------------------------------------------------------------
    makeSong({
      id: 'american-idiot', artist: 'Green Day', title: 'American Idiot', tune: 'standard', level: 3,
      blurb: 'Fast punk rock with three chords and a lot of energy.',
      chords: pick('Ab5', 'Db5', 'Gb5'),
      chordNote: 'Three standard power chords. Gb5 uses the same shape as F#5.',
      riffTitle: 'Punk chug',
      riffBlurb: 'An original fast pattern on Ab5, Db5 and Gb5.',
      tab: chordTab(pick('Ab5', 'Db5', 'Gb5'), [chug('Ab5'), chug('Db5'), chug('Gb5'), [['Ab5', CH_A], ['Db5', [8, 10]], ['Gb5', [12, 14]]]]),
      legend: POWER_LEGEND,
      tips: ['Start at 80 BPM and keep your downstrokes even.', 'Keep the chords short and punchy.'],
      listen: 'The fast, driving punk chords and the shouted chorus.',
      videoId: 'Ee_uujKuJMI', videoTitle: 'Green Day - American Idiot [Official Music Video] [4K Upgrade]', videoBy: 'Green Day', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'basket-case', artist: 'Green Day', title: 'Basket Case', tune: 'eb', level: 3,
      blurb: 'Fast punk with a huge chorus. The guitars are tuned down half a step.',
      chords: pick(EBSTD.Eb5, EBSTD.Ab5, EBSTD.Bb5, EBSTD.C5),
      chordNote: 'Eb standard power chords. They sound one half step lower than the same shapes in standard tuning.',
      riffTitle: 'Half-step punk',
      riffBlurb: 'An original Eb5–Ab5–Bb5–C5 chug. Keep it fast and tight.',
      // Wide spacing so the two-digit fret 11 in C5 stays easy to read.
      tab: chordTab(pick(EBSTD.Eb5, EBSTD.Ab5, EBSTD.Bb5, EBSTD.C5), [[['Eb5', [0, 4]], ['Ab5', [8, 12]]], [['Eb5', [0, 4]], ['Bb5', [8, 12]]], [['C5', [0, 4]], ['Ab5', [8, 12]]], [['Eb5', [0, 4]], ['C5', [8, 12]]]]),
      legend: POWER_LEGEND,
      tips: ['Start at 80 BPM and keep every chug even.', 'The chords are low. Ask an adult before you retune.'],
      listen: 'The fast palm-muted verse and the big, sing-along chorus.',
      videoId: 'NUTGr5t3MoY', videoTitle: 'Green Day - Basket Case [Official Music Video] (4K Upgrade)', videoBy: 'Green Day', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // blink-182
    // -----------------------------------------------------------------------
    makeSong({
      id: 'all-the-small-things', artist: 'blink-182', title: 'All the Small Things', tune: 'standard', level: 2,
      blurb: 'A fun, bouncy punk-pop song with three chords.',
      chords: pick('C', 'F', 'G'),
      chordNote: 'Three open chords. F is a barre chord. It is hard at first. Take it slowly.',
      riffTitle: 'Punk-pop strum',
      riffBlurb: 'An original C–F–G–C strum. Keep your strumming hand moving.',
      tab: chordTab(pick('C', 'F', 'G'), [strumBar('C'), strumBar('F'), strumBar('G'), strumBar('C')]),
      legend: STRUM_LEGEND,
      tips: ['F is a barre chord. Press only as hard as you need.', 'Start slow and keep the strums even.'],
      listen: 'The bouncy, upbeat guitar and the simple sing-along chorus.',
      videoId: '9Ht5RZpzPqw', videoTitle: 'blink-182 - All The Small Things (Official Music Video)', videoBy: 'blink-182', videoNote: 'Official music video.'
    }),
    makeSong({
      id: 'whats-my-age-again', artist: 'blink-182', title: "What's My Age Again?", tune: 'standard', level: 3,
      blurb: 'A fast, snotty punk-pop classic. Loud guitars and a big hook.',
      chords: pick('B5', 'F#5', 'C#5', 'D#5'),
      chordNote: 'Simplified power-chord shapes for the main progression B–F#–C#–D#.',
      riffTitle: 'Punk power chords',
      riffBlurb: 'An original chug through B5, F#5, C#5 and D#5.',
      tab: chordTab(pick('B5', 'F#5', 'C#5', 'D#5'), [chug('B5'), chug('F#5'), chug('C#5'), chug('D#5')]),
      legend: POWER_LEGEND,
      tips: ['Keep your chugs tight and even.', 'Start at 80 BPM.'],
      listen: 'The bright, fast guitar riff and the cheeky chorus.',
      videoId: 'K7l5ZeVVoCA', videoTitle: "blink-182 - What's My Age Again? (Official Music Video)", videoBy: 'blink-182', videoNote: 'Official music video.'
    }),

    // -----------------------------------------------------------------------
    // Family songs: famous, easy and fun to strum together.
    // -----------------------------------------------------------------------
    makeSong({
      id: 'happy-birthday', artist: 'Traditional', title: 'Happy Birthday', tune: 'standard', level: 1,
      blurb: 'The classic tune with three easy chords.',
      chords: pick('G', 'D7', 'C'),
      chordNote: 'Three open chords in standard tuning. Strum the strings shown in each diagram.',
      riffTitle: 'The birthday melody',
      riffBlurb: 'Play the tune one note at a time on the B string and the thin e string. Take it slow. You already know how this one sounds.',
      tab: HAPPY_BIRTHDAY_TAB,
      legend: 'Top line = thin e string. Bottom line = B string. A number is the fret to press. 0 means play the string open.',
      tips: ['Play each note by itself. Do not strum.', 'Say the tune in your head as you play. It helps you find the next note.'],
      listen: 'The tune you already know. Play it for someone on their birthday.',
      videoId: '3PZsqvsfmCI', videoTitle: 'Happy Birthday: Open Chords G, C, D & D7 for beginners', videoBy: 'Matt Cipriano', videoNote: 'A beginner lesson on the chords and strumming. This page uses G, C and D7.'
    }),
    makeSong({
      id: 'three-little-birds', artist: 'Bob Marley', title: 'Three Little Birds', tune: 'standard', level: 1,
      blurb: 'A happy, easy song. Everyone can sing along.',
      chords: pick('A', 'D', 'E'),
      chordNote: 'Three open chords: A, D and E. Strum the strings in each diagram.',
      riffTitle: 'Easy island strum',
      riffBlurb: 'An original A–D–E–A strum. Keep your hand moving and sing along.',
      tab: chordTab(pick('A', 'D', 'E'), [strumBar('A'), strumBar('D'), strumBar('E'), strumBar('A')]),
      legend: STRUM_LEGEND,
      tips: ['Strum down 4 times in each bar.', 'Keep the strums relaxed and even.'],
      listen: 'The relaxed, happy strum and the easy sing-along tune.',
      videoId: 'HNBCVM4KbUM', videoTitle: 'Bob Marley - Three Little Birds', videoBy: 'Bob Marley', videoNote: 'Official audio.'
    }),
    makeSong({
      id: 'ring-of-fire', artist: 'Johnny Cash', title: 'Ring of Fire', tune: 'standard', level: 1,
      blurb: 'A famous country song with three easy chords.',
      chords: pick('G', 'C', 'D'),
      chordNote: 'Three open chords: G, C and D. Strum the strings in each diagram.',
      riffTitle: 'Country strum',
      riffBlurb: 'An original G–C–D–G strum. Strum with a steady, bouncy beat.',
      tab: chordTab(pick('G', 'C', 'D'), [strumBar('G'), strumBar('C'), strumBar('D'), strumBar('G')]),
      legend: STRUM_LEGEND,
      tips: ['Strum down 4 times in each bar.', 'Try to keep a steady beat like a train.'],
      listen: 'The bouncy country guitar and the famous horn tune.',
      videoId: '1WaV2x8GXj0', videoTitle: 'Johnny Cash - Ring of Fire', videoBy: 'Johnny Cash', videoNote: 'Official audio.'
    }),
    makeSong({
      id: 'stand-by-me', artist: 'Ben E. King', title: 'Stand by Me', tune: 'standard', level: 1,
      blurb: 'A classic song everyone knows. Four easy chords and a nice slow beat.',
      chords: pick('G', 'Em', 'C', 'D'),
      chordNote: 'Four open chords: G, Em, C and D. Em is the easiest one. Just use two fingers.',
      riffTitle: 'Slow classic strum',
      riffBlurb: 'An original G–Em–C–D strum. Play it slow and let the chords ring.',
      tab: chordTab(pick('G', 'Em', 'C', 'D'), [strumBar('G'), strumBar('Em'), strumBar('C'), strumBar('D')]),
      legend: STRUM_LEGEND,
      tips: ['Strum down 4 times in each bar.', 'A capo on fret 2 is optional. It makes the song sound higher. Leave it off to start.'],
      listen: 'The famous gentle guitar riff and the sweet, simple melody.',
      videoId: 'Ni85wmDuNfc', videoTitle: 'Stand By Me', videoBy: 'Ben E. King', videoNote: 'Official audio.'
    }),
    makeSong({
      id: 'twist-and-shout', artist: 'The Beatles', title: 'Twist and Shout', tune: 'standard', level: 1,
      blurb: 'A loud, happy party song. Three chords and a big beat.',
      chords: pick('D', 'G', 'A'),
      chordNote: 'Three open chords: D, G and A. Strum all the strings in each diagram.',
      riffTitle: 'Party strum',
      riffBlurb: 'An original D–G–A–D strum. Strum big and sing loud.',
      tab: chordTab(pick('D', 'G', 'A'), [strumBar('D'), strumBar('G'), strumBar('A'), strumBar('D')]),
      legend: STRUM_LEGEND,
      tips: ['Strum down 4 times in each bar.', 'Start slow. Speed up only when your chord changes are clean.'],
      listen: 'The big, joyful shout-along chorus and the fast beat.',
      videoId: '2RicaUqd9Hg', videoTitle: 'Twist And Shout (Remastered 2009)', videoBy: 'The Beatles', videoNote: 'Official audio.'
    })
  ];

  function getSong(id) {
    return SONGS.find((song) => song.id === id) || null;
  }

  const RIFF_NOTE = 'Original practice exercise. This is not the full song. There are no lyrics here.';

  return { SONGS, getSong, RIFF_NOTE };
}
