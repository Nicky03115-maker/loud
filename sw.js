// Offline cache for LOUD. Change CACHE_VERSION when you add or change app files.

// v533 adds feature 232: Sing it back at #/tools/sing-it-back and #/sing-it-back. It plays a 3-second tuner reference tone, listens with the shared pitch detection, in-tune range and calibration, gives plain result lines, and keeps everything in memory. No new storage key.
const CACHE_VERSION = 'loud-shell-v533';
// Tuner theme tint, highlights and moving arrow.
const APP_SHELL = [
  './',
  './index.html',
  './404.html',
  './manifest.webmanifest',
  './assets/orange-scheme.png',
  './css/base.css',
  './css/learn.css',
  './css/tools-songs.css',
  './css/polish.css',
  './css/extras.css',
  './css/chords-by-ear.css',
  './css/rhythm-tap.css',
  './css/sing-lab.css',
  './css/daily.css',
  './css/gear.css',
  './css/goals.css',
  './css/shop.css',
  './css/tuner.css',
  './css/warmups.css',
  './css/theme-packs.css',
  './css/song-print.css',
  './css/setlist-runner.css',
  './css/song-notes.css',
  './css/chord-text.css',
  './css/scales.css',
  './css/gear-check.css',
  './css/tunings.css',
  './css/progress-print.css',
  './css/lesson-print.css',
  './css/chord-print.css',
  './css/update-notice.css',
  './css/back-to-top.css',
  './css/chord-practice-songs.css',
  './css/beginner-path.css',
  './css/practice-session.css',
  './css/chord-changes.css',
  './css/common-chord-changes.css',
  './css/capo-helper.css',
  './css/barre-helper.css',
  './css/chord-switch.css',
  './css/chord-check.css',
  './css/sing-it-back.css',
  './css/daily-check-in.css',
  './css/barre-strength.css',
  './css/notes-map.css',
  './css/strum-trainer.css',
  './css/fingerpick-trainer.css',
  './css/find-chord.css',
  './css/find-progression.css',
  './css/finger-independence.css',
  './css/progression-builder.css',
  './css/daily-plan.css',
  './js/app.js',
  './js/wake-lock.js',
  './js/update-notice.js',
  './js/back-to-top.js',
  './js/chord-library.js',
  './js/chord-progress.js',
  './js/chord-panel.js',
  './js/chord-goes-with.js',
  './js/chord-of-day.js',
  './js/chord-of-day-card.js',
  './js/small-hand.js',
  './js/chord-warmups.js',
  './js/chord-listener.js',
  './js/chord-preview.js',
  './js/chord-switch.js',
  './js/chord-check.js',
  './js/chord-check-session.js',
  './js/sing-it-back.js',
  './js/chord-backing.js',
  './js/chord-quiz.js',
  './js/chords-by-ear.js',
  './js/chord-trainer.js',
  './js/chord-changes.js',
  './js/capo-helper.js',
  './js/progression-builder.js',
  './js/daily-plan.js',
  './js/practice-next.js',
  './js/practice-calendar.js',
  './js/core-data.js',
  './js/data.js',
  './js/date-key.js',
  './js/diagrams.js',
  './js/drum-beat.js',
  './js/drill.js',
  './js/ear-training.js',
  './js/fretboard.js',
  './js/scales.js',
  './js/extras.js',
  './js/goals.js',
  './js/icons.js',
  './js/lane-engine.js',
  './js/lane-lessons.js',
  './js/lesson-beginner.js',
  './js/lesson-grade5.js',
  './js/lesson-grade6.js',
  './js/lesson-grade7.js',
  './js/lesson-listen.js',
  './js/listen-engine.js',
  './js/metronome.js',
  './js/mic.js',
  './js/playlist.js',
  './js/practice-timer.js',
  './js/riff-course.js',
  './js/rock-progressions.js',
  './js/sing-engine.js',
  './js/sing-lab.js',
  './js/shop.js',
  './js/sound.js',
  './js/song-data.js',
  './js/song-catalog.js',
  './js/song-loop.js',
  './js/section-timer.js',
  './js/song-of-the-day.js',
  './js/song-practice.js',
  './js/song-finder.js',
  './js/known-chords-filter.js',
  './js/chord-songs.js',
  './js/chord-unlocks.js',
  './js/chord-review.js',
  './js/chord-practice-songs.js',
  './js/next-chord.js',
  './js/song-tools.js',
  './js/song-toolkit.js',
  './js/song-hear-chords.js',
  './js/song-chord-check.js',
  './js/daily-check-in.js',
  './js/song-play-along.js',
  './js/song-print.js',
  './js/progress-print.js',
  './js/lesson-print.js',
  './js/chord-print.js',
  './js/song-notes.js',
  './js/song-chord-tips.js',
  './js/song-coming-soon-defs.js',
  './js/song-coming-soon-charts.js',
  './js/song-expansion-defs.js',
  './js/song-expansion-charts.js',
  './js/song-expansion2-defs.js',
  './js/song-expansion2-charts.js',
  './js/song-expansion3-defs.js',
  './js/song-expansion3-charts.js',
  './js/song-expansion4-defs.js',
  './js/song-expansion4-charts.js',
  './js/song-expansion5-defs.js',
  './js/song-expansion5-charts.js',
  './js/song-expansion6-defs.js',
  './js/song-expansion6-charts.js',
  './js/song-expansion7-defs.js',
  './js/song-expansion7-charts.js',
  './js/song-expansion8-defs.js',
  './js/song-expansion8-charts.js',
  './js/song-expansion9-defs.js',
  './js/song-expansion9-charts.js',
  './js/song-expansion10-defs.js',
  './js/song-expansion10-charts.js',
  './js/song-expansion11-defs.js',
  './js/song-expansion11-charts.js',
  './js/song-expansion12-defs.js',
  './js/song-expansion12-charts.js',
  './js/song-expansion13-defs.js',
  './js/song-expansion13-charts.js',
  './js/song-expansion14-defs.js',
  './js/song-expansion14-charts.js',
  './js/song-expansion15-defs.js',
  './js/song-expansion15-charts.js',
  './js/song-expansion16-defs.js',
  './js/song-expansion16-charts.js',
  './js/song-expansion17-defs.js',
  './js/song-expansion17-charts.js',
  './js/song-expansion18-defs.js',
  './js/song-expansion18-charts.js',
  './js/song-expansion19-defs.js',
  './js/song-expansion19-charts.js',
  './js/song-expansion20-defs.js',
  './js/song-expansion20-charts.js',
  './js/song-expansion21-defs.js',
  './js/song-expansion21-charts.js',
  './js/song-expansion22-defs.js',
  './js/song-expansion22-charts.js',
  './js/song-expansion23-defs.js',
  './js/song-expansion23-charts.js',
  './js/song-expansion24-defs.js',
  './js/song-expansion24-charts.js',
  './js/song-expansion25-defs.js',
  './js/song-expansion25-charts.js',
  './js/song-expansion26-defs.js',
  './js/song-expansion26-charts.js',
  './js/song-expansion27-defs.js',
  './js/song-expansion27-charts.js',
  './js/song-expansion28-defs.js',
  './js/song-expansion28-charts.js',
  './js/song-expansion29-defs.js',
  './js/song-expansion29-charts.js',
  './js/song-expansion30-defs.js',
  './js/song-expansion30-charts.js',
  './js/song-expansion31-defs.js',
  './js/song-expansion31-charts.js',
  './js/song-expansion32-defs.js',
  './js/song-expansion32-charts.js',
  './js/song-expansion33-defs.js',
  './js/song-expansion33-charts.js',
  './js/song-expansion34-defs.js',
  './js/song-expansion34-charts.js',
  './js/song-expansion35-defs.js',
  './js/song-expansion35-charts.js',
  './js/song-expansion36-defs.js',
  './js/song-expansion36-charts.js',
  './js/song-expansion37-defs.js',
  './js/song-expansion37-charts.js',
  './js/song-expansion38-defs.js',
  './js/song-expansion38-charts.js',
  './js/song-expansion39-defs.js',
  './js/song-expansion39-charts.js',
  './js/song-expansion40-defs.js',
  './js/song-expansion40-charts.js',
  './js/song-expansion41-defs.js',
  './js/song-expansion41-charts.js',
  './js/song-expansion42-defs.js',
  './js/song-expansion42-charts.js',
  './js/song-expansion43-defs.js',
  './js/song-expansion43-charts.js',
  './js/song-expansion44-defs.js',
  './js/song-expansion44-charts.js',
  './js/song-expansion45-defs.js',
  './js/song-expansion45-charts.js',
  './js/song-expansion46-defs.js',
  './js/song-expansion46-charts.js',
  './js/song-expansion47-defs.js',
  './js/song-expansion47-charts.js',
  './js/song-expansion48-defs.js',
  './js/song-expansion48-charts.js',
  './js/song-expansion49-defs.js',
  './js/song-expansion49-charts.js',
  './js/song-expansion50-defs.js',
  './js/song-expansion50-charts.js',
  './js/song-expansion51-defs.js',
  './js/song-expansion51-charts.js',
  './js/song-expansion52-defs.js',
  './js/song-expansion52-charts.js',
  './js/song-expansion53-defs.js',
  './js/song-expansion53-charts.js',
  './js/song-expansion54-defs.js',
  './js/song-expansion54-charts.js',
  './js/song-expansion55-defs.js',
  './js/song-expansion55-charts.js',
  './js/song-expansion56-defs.js',
  './js/song-expansion56-charts.js',
  './js/song-expansion57-defs.js',
  './js/song-expansion57-charts.js',
  './js/song-expansion58-defs.js',
  './js/song-expansion58-charts.js',
  './js/song-expansion59-defs.js',
  './js/song-expansion59-charts.js',
  './js/song-expansion60-defs.js',
  './js/song-expansion60-charts.js',
  './js/song-expansion61-defs.js',
  './js/song-expansion61-charts.js',
  './js/song-expansion62-defs.js',
  './js/song-expansion62-charts.js',
  './js/song-expansion63-defs.js',
  './js/song-expansion63-charts.js',
  './js/song-expansion64-defs.js',
  './js/song-expansion64-charts.js',
  './js/song-expansion65-defs.js',
  './js/song-expansion65-charts.js',
  './js/song-expansion66-defs.js',
  './js/song-expansion66-charts.js',
  './js/song-expansion67-defs.js',
  './js/song-expansion67-charts.js',
  './js/song-expansion68-defs.js',
  './js/song-expansion68-charts.js',
  './js/song-expansion69-defs.js',
  './js/song-expansion69-charts.js',
  './js/song-expansion70-defs.js',
  './js/song-expansion70-charts.js',
  './js/song-expansion71-defs.js',
  './js/song-expansion71-charts.js',
  './js/song-expansion72-defs.js',
  './js/song-expansion72-charts.js',
  './js/song-expansion73-defs.js',
  './js/song-expansion73-charts.js',
  './js/song-expansion74-defs.js',
  './js/song-expansion74-charts.js',
  './js/song-expansion75-defs.js',
  './js/song-expansion75-charts.js',
  './js/song-expansion76-defs.js',
  './js/song-expansion76-charts.js',
  './js/song-expansion77-defs.js',
  './js/song-expansion77-charts.js',
  './js/song-expansion78-defs.js',
  './js/song-expansion78-charts.js',
  './js/song-expansion79-defs.js',
  './js/song-expansion79-charts.js',
  './js/song-expansion80-defs.js',
  './js/song-expansion80-charts.js',
  './js/song-expansion81-defs.js',
  './js/song-expansion81-charts.js',
  './js/song-expansion82-defs.js',
  './js/song-expansion82-charts.js',
  './js/song-expansion83-defs.js',
  './js/song-expansion83-charts.js',
  './js/song-expansion84-defs.js',
  './js/song-expansion84-charts.js',
  './js/song-expansion85-defs.js',
  './js/song-expansion85-charts.js',
  './js/song-expansion86-defs.js',
  './js/song-expansion86-charts.js',
  './js/song-expansion87-defs.js',
  './js/song-expansion87-charts.js',
  './js/song-expansion88-defs.js',
  './js/song-expansion88-charts.js',
  './js/song-expansion89-defs.js',
  './js/song-expansion89-charts.js',
  './js/song-expansion90-defs.js',
  './js/song-expansion90-charts.js',
  './js/song-expansion91-defs.js',
  './js/song-expansion91-charts.js',
  './js/song-expansion92-defs.js',
  './js/song-expansion92-charts.js',
  './js/song-expansion93-defs.js',
  './js/song-expansion93-charts.js',
  './js/song-expansion94-defs.js',
  './js/song-expansion94-charts.js',
  './js/song-expansion95-defs.js',
  './js/song-expansion95-charts.js',
  './js/song-expansion96-defs.js',
  './js/song-expansion96-charts.js',
  './js/song-expansion97-defs.js',
  './js/song-expansion97-charts.js',
  './js/song-expansion98-defs.js',
  './js/song-expansion98-charts.js',
  './js/song-expansion99-defs.js',
  './js/song-expansion99-charts.js',
  './js/song-expansion100-defs.js',
  './js/song-expansion100-charts.js',
  './js/song-expansion101-defs.js',
  './js/song-expansion101-charts.js',
  './js/song-expansion102-defs.js',
  './js/song-expansion102-charts.js',
  './js/song-expansion103-defs.js',
  './js/song-expansion103-charts.js',
  './js/song-expansion104-defs.js',
  './js/song-expansion104-charts.js',
  './js/song-expansion105-defs.js',
  './js/song-expansion105-charts.js',
  './js/song-expansion106-defs.js',
  './js/song-expansion106-charts.js',
  './js/song-expansion107-defs.js',
  './js/song-expansion107-charts.js',
  './js/song-expansion108-defs.js',
  './js/song-expansion108-charts.js',
  './js/song-expansion109-defs.js',
  './js/song-expansion109-charts.js',
  './js/song-expansion110-defs.js',
  './js/song-expansion110-charts.js',
  './js/song-expansion111-defs.js',
  './js/song-expansion111-charts.js',
  './js/song-expansion112-defs.js',
  './js/song-expansion112-charts.js',
  './js/song-expansion113-defs.js',
  './js/song-expansion113-charts.js',
  './js/song-expansion114-defs.js',
  './js/song-expansion114-charts.js',
  './js/song-expansion115-defs.js',
  './js/song-expansion115-charts.js',
  './js/song-expansion116-defs.js',
  './js/song-expansion116-charts.js',
  './js/song-expansion117-defs.js',
  './js/song-expansion117-charts.js',
  './js/song-expansion118-defs.js',
  './js/song-expansion118-charts.js',
  './js/song-expansion119-defs.js',
  './js/song-expansion119-charts.js',
  './js/song-expansion120-defs.js',
  './js/song-expansion120-charts.js',
  './js/song-expansion121-defs.js',
  './js/song-expansion121-charts.js',
  './js/song-expansion122-defs.js',
  './js/song-expansion122-charts.js',
  './js/song-expansion123-defs.js',
  './js/song-expansion123-charts.js',
  './js/song-expansion124-defs.js',
  './js/song-expansion124-charts.js',
  './js/song-expansion125-defs.js',
  './js/song-expansion125-charts.js',
  './js/song-expansion126-defs.js',
  './js/song-expansion126-charts.js',
  './js/song-expansion127-defs.js',
  './js/song-expansion127-charts.js',
  './js/song-expansion128-defs.js',
  './js/song-expansion128-charts.js',
  './js/song-expansion129-defs.js',
  './js/song-expansion129-charts.js',
  './js/song-expansion130-defs.js',
  './js/song-expansion130-charts.js',
  './js/song-expansion131-defs.js',
  './js/song-expansion131-charts.js',
  './js/song-expansion132-defs.js',
  './js/song-expansion132-charts.js',
  './js/song-expansion133-defs.js',
  './js/song-expansion133-charts.js',
  './js/song-expansion134-defs.js',
  './js/song-expansion134-charts.js',
  './js/song-expansion135-defs.js',
  './js/song-expansion135-charts.js',
  './js/song-expansion136-defs.js',
  './js/song-expansion136-charts.js',
  './js/song-expansion137-defs.js',
  './js/song-expansion137-charts.js',
  './js/song-expansion138-defs.js',
  './js/song-expansion138-charts.js',
  './js/song-expansion139-defs.js',
  './js/song-expansion139-charts.js',
  './js/song-expansion140-defs.js',
  './js/song-expansion140-charts.js',
  './js/song-expansion141-defs.js',
  './js/song-expansion141-charts.js',
  './js/song-expansion142-defs.js',
  './js/song-expansion142-charts.js',
  './js/song-expansion143-defs.js',
  './js/song-expansion143-charts.js',
  './js/song-expansion144-defs.js',
  './js/song-expansion144-charts.js',
  './js/song-expansion198-defs.js',
  './js/song-expansion198-charts.js',
  './js/song-expansion199-defs.js',
  './js/song-expansion199-charts.js',
  './js/song-expansion200-defs.js',
  './js/song-expansion200-charts.js',
  './js/song-expansion201-defs.js',
  './js/song-expansion201-charts.js',
  './js/song-expansion202-defs.js',
  './js/song-expansion202-charts.js',
  './js/song-expansion225-defs.js',
  './js/song-expansion225-charts.js',
  './js/song-expansion224-defs.js',
  './js/song-expansion224-charts.js',
  './js/song-expansion223-defs.js',
  './js/song-expansion223-charts.js',
  './js/song-expansion222-defs.js',
  './js/song-expansion222-charts.js',
  './js/song-expansion221-defs.js',
  './js/song-expansion221-charts.js',
  './js/song-expansion220-defs.js',
  './js/song-expansion220-charts.js',
  './js/song-expansion219-defs.js',
  './js/song-expansion219-charts.js',
  './js/song-expansion218-defs.js',
  './js/song-expansion218-charts.js',
  './js/song-expansion217-defs.js',
  './js/song-expansion217-charts.js',
  './js/song-expansion216-defs.js',
  './js/song-expansion216-charts.js',
  './js/song-expansion215-defs.js',
  './js/song-expansion215-charts.js',
  './js/song-expansion214-defs.js',
  './js/song-expansion214-charts.js',
  './js/song-expansion213-defs.js',
  './js/song-expansion213-charts.js',
  './js/song-expansion212-defs.js',
  './js/song-expansion212-charts.js',
  './js/song-expansion211-defs.js',
  './js/song-expansion211-charts.js',
  './js/song-expansion210-defs.js',
  './js/song-expansion210-charts.js',
  './js/song-expansion209-defs.js',
  './js/song-expansion209-charts.js',
  './js/song-expansion208-defs.js',
  './js/song-expansion208-charts.js',
  './js/song-expansion207-defs.js',
  './js/song-expansion207-charts.js',
  './js/song-expansion206-defs.js',
  './js/song-expansion206-charts.js',
  './js/song-expansion205-defs.js',
  './js/song-expansion205-charts.js',
  './js/song-expansion204-defs.js',
  './js/song-expansion204-charts.js',
  './js/song-expansion203-defs.js',
  './js/song-expansion203-charts.js',
  './js/song-expansion197-defs.js',
  './js/song-expansion197-charts.js',
  './js/song-expansion145-defs.js',
  './js/song-expansion145-charts.js',
  './js/song-expansion196-defs.js',
  './js/song-expansion196-charts.js',
  './js/song-expansion195-defs.js',
  './js/song-expansion195-charts.js',
  './js/song-expansion194-defs.js',
  './js/song-expansion194-charts.js',
  './js/song-expansion193-defs.js',
  './js/song-expansion193-charts.js',
  './js/song-expansion192-defs.js',
  './js/song-expansion192-charts.js',
  './js/song-expansion191-defs.js',
  './js/song-expansion191-charts.js',
  './js/song-expansion190-defs.js',
  './js/song-expansion190-charts.js',
  './js/song-expansion189-defs.js',
  './js/song-expansion189-charts.js',
  './js/song-expansion188-defs.js',
  './js/song-expansion188-charts.js',
  './js/song-expansion187-defs.js',
  './js/song-expansion187-charts.js',
  './js/song-expansion186-defs.js',
  './js/song-expansion186-charts.js',
  './js/song-expansion185-defs.js',
  './js/song-expansion185-charts.js',
  './js/song-expansion184-defs.js',
  './js/song-expansion184-charts.js',
  './js/song-expansion183-defs.js',
  './js/song-expansion183-charts.js',
  './js/song-expansion180-defs.js',
  './js/song-expansion180-charts.js',
  './js/song-expansion182-defs.js',
  './js/song-expansion182-charts.js',
  './js/song-expansion181-defs.js',
  './js/song-expansion181-charts.js',
  './js/song-expansion179-defs.js',
  './js/song-expansion179-charts.js',
  './js/song-expansion178-defs.js',
  './js/song-expansion178-charts.js',
  './js/song-expansion177-defs.js',
  './js/song-expansion177-charts.js',
  './js/song-expansion176-defs.js',
  './js/song-expansion176-charts.js',
  './js/song-expansion175-defs.js',
  './js/song-expansion175-charts.js',
  './js/song-expansion174-defs.js',
  './js/song-expansion174-charts.js',
  './js/song-expansion173-defs.js',
  './js/song-expansion173-charts.js',
  './js/song-expansion172-defs.js',
  './js/song-expansion172-charts.js',
  './js/song-expansion171-defs.js',
  './js/song-expansion171-charts.js',
  './js/song-expansion170-defs.js',
  './js/song-expansion170-charts.js',
  './js/song-expansion169-defs.js',
  './js/song-expansion169-charts.js',
  './js/song-expansion168-defs.js',
  './js/song-expansion168-charts.js',
  './js/song-expansion167-defs.js',
  './js/song-expansion167-charts.js',
  './js/song-expansion166-defs.js',
  './js/song-expansion166-charts.js',
  './js/song-expansion165-defs.js',
  './js/song-expansion165-charts.js',
  './js/song-expansion164-defs.js',
  './js/song-expansion164-charts.js',
  './js/song-expansion163-defs.js',
  './js/song-expansion163-charts.js',
  './js/song-expansion162-defs.js',
  './js/song-expansion162-charts.js',
  './js/song-expansion161-defs.js',
  './js/song-expansion161-charts.js',
  './js/song-expansion160-defs.js',
  './js/song-expansion160-charts.js',
  './js/song-expansion159-defs.js',
  './js/song-expansion159-charts.js',
  './js/song-expansion158-defs.js',
  './js/song-expansion158-charts.js',
  './js/song-expansion157-defs.js',
  './js/song-expansion157-charts.js',
  './js/song-expansion156-defs.js',
  './js/song-expansion156-charts.js',
  './js/song-expansion155-defs.js',
  './js/song-expansion155-charts.js',
  './js/song-expansion154-defs.js',
  './js/song-expansion154-charts.js',
  './js/song-expansion153-defs.js',
  './js/song-expansion153-charts.js',
  './js/song-expansion152-defs.js',
  './js/song-expansion152-charts.js',
  './js/song-expansion151-defs.js',
  './js/song-expansion151-charts.js',
  './js/song-expansion150-defs.js',
  './js/song-expansion150-charts.js',
  './js/song-expansion149-defs.js',
  './js/song-expansion149-charts.js',
  './js/song-expansion148-defs.js',
  './js/song-expansion148-charts.js',
  './js/song-expansion147-defs.js',
  './js/song-expansion147-charts.js',
  './js/song-expansion146-defs.js',
  './js/song-expansion146-charts.js',
  './js/song-sing-extra-defs.js',
  './js/song-sing-extra-charts.js',
  './js/song-full-charts.js',
  './js/song-library.js',
  './js/recent-songs.js',
  './js/come-back.js',
  './js/store.js',
  './js/setlist-runner.js',
  './js/strumming-patterns.js',
  './js/strum-trainer-patterns.js',
  './js/fingerpick-trainer-patterns.js',
  './js/chord-finder.js',
  './js/find-progression.js',
  './js/tap-tempo.js',
  './js/tip-of-day.js',
  './js/toast.js',
  './js/today.js',
  './js/tuner-engine.js',
  './js/tuner.js',
  './js/ui.js',
  './js/views/lane.js',
  './js/views/learn.js',
  './js/views/beginner-path.js',
  './js/views/practice-session.js',
  './js/views/riffs.js',
  './js/views/today.js',
  './js/views/tools.js',
  './js/views/trainer.js',
  './js/views/chord-changes.js',
  './js/views/common-chord-changes.js',
  './js/views/capo.js',
  './js/views/barre-help.js',
  './js/views/chord-switch.js',
  './js/views/chord-check.js',
  './js/views/sing-it-back.js',
  './js/views/barre-strength.js',
  './js/views/notes-map.js',
  './js/views/chord-quiz.js',
  './js/views/fretboard.js',
  './js/views/scales.js',
  './js/views/gear-check.js',
  './js/views/tunings.js',
  './js/views/ear-training.js',
  './js/views/chords-by-ear.js',
  './js/views/rhythm-tap.js',
  './js/views/progressions.js',
  './js/views/progression-builder.js',
  './js/views/practice-timer.js',
  './js/views/practice-history.js',
  './js/views/warmups.js',
  './js/views/strumming.js',
  './js/views/strum-trainer.js',
  './js/views/fingerpick-trainer.js',
  './js/views/find-chord.js',
  './js/views/find-progression.js',
  './js/views/practice-hard-spots.js',
  './js/views/finger-independence.js',
  './js/views/songs.js',
  './js/views/song-practice.js',
  './js/views/song-finder.js',
  './js/views/setlist.js',
  './js/views/sing.js',
  './js/views/me.js',
  './js/views/my-progress.js',
  './js/views/calibration.js',
  './js/views/gear.js',
  './js/views/goals.js',
  './js/views/badges.js',
  './js/views/game.js',
  './js/views/shop.js',
  './fonts/barlow-400.woff2',
  './fonts/barlow-500.woff2',
  './fonts/barlow-600.woff2',
  './fonts/barlow-700.woff2',
  './fonts/barlow-condensed-600.woff2',
  './fonts/barlow-condensed-700.woff2',
  './fonts/barlow-condensed-800.woff2',
  './fonts/barlow-condensed-900.woff2',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

async function cacheFile(cache, url, attempt = 0) {
  try {
    const response = await fetch(new Request(url, { credentials: 'include', cache: 'reload' }));
    if (!response || !response.ok) throw new Error('Bad response');
    await cache.put(url, response);
  } catch {
    // One quick retry helps when the phone has a short network blip during install.
    if (attempt < 1) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return cacheFile(cache, url, attempt + 1);
    }
    // A later app update can retry this file.
  }
}

async function precache() {
  const cache = await caches.open(CACHE_VERSION);
  // Load each file on its own so one slow or missing file cannot block offline mode.
  await Promise.all(APP_SHELL.map((url) => cacheFile(cache, url)));
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ type: 'VERSION', version: CACHE_VERSION });
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Pages: show the cached app shell right away. Update it quietly when online.
  if (request.mode === 'navigate') {
    const aliasPath = url.pathname.replace(/\/+$/, '');
    const notesAlias = aliasPath.match(/\/learn\/notes$/);
    if (notesAlias || /\/notes$/.test(aliasPath)) {
      const hash = notesAlias ? '#/learn/notes' : '#/notes';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const strumAlias = aliasPath.match(/\/learn\/strum$/);
    if (strumAlias || /\/strum$/.test(aliasPath)) {
      const hash = strumAlias ? '#/learn/strum' : '#/strum';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const fingerpickAlias = aliasPath.match(/\/learn\/fingerpick$/);
    if (fingerpickAlias || /\/fingerpick$/.test(aliasPath)) {
      const hash = fingerpickAlias ? '#/learn/fingerpick' : '#/fingerpick';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const fingerIndependenceAlias = aliasPath.match(/\/learn\/finger-independence$/);
    if (fingerIndependenceAlias || /\/finger-independence$/.test(aliasPath)) {
      const hash = fingerIndependenceAlias ? '#/learn/finger-independence' : '#/finger-independence';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const findChordAlias = aliasPath.match(/\/learn\/find-chord$/);
    if (findChordAlias || /\/find-chord$/.test(aliasPath)) {
      const hash = findChordAlias ? '#/learn/find-chord' : '#/find-chord';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const findProgressionAlias = aliasPath.match(/\/learn\/find-progression$/);
    if (findProgressionAlias || /\/find-progression$/.test(aliasPath)) {
      const hash = findProgressionAlias ? '#/learn/find-progression' : '#/find-progression';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const practiceHardSpotsAlias = aliasPath.match(/\/learn\/practice-hard-spots$/);
    if (practiceHardSpotsAlias || /\/practice-hard-spots$/.test(aliasPath)) {
      const hash = practiceHardSpotsAlias ? '#/learn/practice-hard-spots' : '#/practice-hard-spots';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const scalesAlias = aliasPath.match(/\/learn\/scales$/);
    if (scalesAlias || /\/scales$/.test(aliasPath)) {
      const hash = scalesAlias ? '#/learn/scales' : '#/scales';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const gearCheckAlias = aliasPath.match(/\/learn\/gear-check$/);
    if (gearCheckAlias || /\/gear-check$/.test(aliasPath)) {
      const hash = gearCheckAlias ? '#/learn/gear-check' : '#/gear-check';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    const tuningsAlias = aliasPath.match(/\/learn\/tunings$/);
    if (tuningsAlias || /\/tunings$/.test(aliasPath)) {
      const hash = tuningsAlias ? '#/learn/tunings' : '#/tunings';
      event.respondWith(Response.redirect(new URL(hash, self.registration.scope).href, 302));
      return;
    }
    if (/\/tools\/chord-switch$/.test(aliasPath)) {
      event.respondWith(Response.redirect(new URL('#/tools/chord-switch', self.registration.scope).href, 302));
      return;
    }
    if (/\/chord-switch$/.test(aliasPath)) {
      event.respondWith(Response.redirect(new URL('#/chord-switch', self.registration.scope).href, 302));
      return;
    }
    if (/\/tools\/chord-check$/.test(aliasPath)) {
      event.respondWith(Response.redirect(new URL('#/tools/chord-check', self.registration.scope).href, 302));
      return;
    }
    if (/\/chord-check$/.test(aliasPath)) {
      event.respondWith(Response.redirect(new URL('#/chord-check', self.registration.scope).href, 302));
      return;
    }
    if (/\/tools\/sing-it-back$/.test(aliasPath)) {
      event.respondWith(Response.redirect(new URL('#/tools/sing-it-back', self.registration.scope).href, 302));
      return;
    }
    if (/\/sing-it-back$/.test(aliasPath)) {
      event.respondWith(Response.redirect(new URL('#/sing-it-back', self.registration.scope).href, 302));
      return;
    }
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      const cached = (await cache.match('./index.html')) || (await cache.match('./'));
      const network = fetch(request).then(async (response) => {
        if (response && response.ok) await cache.put('./index.html', response.clone());
        return response;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(network);
        return cached;
      }
      const fresh = await network;
      return fresh || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    })());
    return;
  }

  // Files: cached copy first. Fetch a fresh copy in the background when online.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request, { ignoreSearch: true });
    const network = fetch(request).then(async (response) => {
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    }).catch(() => null);

    if (cached) {
      event.waitUntil(network);
      return cached;
    }
    const fresh = await network;
    return fresh || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  })());
});
