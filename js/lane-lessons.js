// Lesson lane availability kept separate from the song lane engine, so the
// Learn home does not load the song catalog just to show a drill lane link.

import { getLesson } from './data.js';

export const LANE_LESSON_IDS = new Set([
  'clean-notes',
  'first-chords',
  'more-chords',
  'downstrokes',
  'change-on-beat',
  'power-chords',
  'faster-changes',
  'down-up-strums',
  'palm-mute-grooves',
  'move-power-chords',
  'count-rhythm',
  'first-rock-riffs',
  'first-full-song',
  'grade2-set',
  'barre-chords',
  'pentatonic-solo',
  'hammer-pull-offs',
  'slides-bends',
  'mute-strings',
  'full-song-open-road',
  'first-gig',
  'grade4-barre-strength',
  'grade4-power-shapes',
  'grade4-pentatonic-neck',
  'grade4-bends-vibrato',
  'grade4-hammer-riff',
  'grade4-palm-mute-chug',
  'grade4-arpeggios',
  'grade4-strum-feel',
  'grade4-ear-training',
  'grade4-metronome',
  'grade4-tone-rig',
  'grade4-graduation',
  'grade5-barre-slide',
  'grade5-power-strings',
  'grade5-palm-mute-control',
  'grade5-string-mute',
  'grade5-hammer-pull',
  'grade5-slides-bends',
  'grade5-pentatonic-lead',
  'grade5-rock-riff',
  'grade5-steady-beat',
  'grade5-backing-track',
  'grade5-song-riff',
  'grade5-graduation'
]);

export function hasLaneForLesson(lessonId) {
  return Boolean(LANE_LESSON_IDS.has(lessonId) && getLesson(lessonId));
}
