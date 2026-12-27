---
permalink: /sw.js
---
{% capture old %}{% include_relative sw.js %}{% endcapture %}{% capture c536o %}// v536 adds 100 new songs in song batch 225 (song expansion 227): Burundian whisper song and inanga song, Mauritian sega and sega tambour, Seychelles moutya and kontredans, Sierra Leone palm wine music and maringa, and Nubian song.{% endcapture %}{% capture c536n %}// v536 adds 100 new songs in song batch 225 (song expansion 227): Burundian whisper song and inanga song, Mauritian sega and sega tambour, Seychelles moutya and kontredans, Sierra Leone palm wine music and maringa, and Nubian song.
// v537 adds feature 236: Breathe for singing at #/tools/breathe-for-singing and #/breathe-for-singing. It has three breathing patterns, 4, 8 or 12 rounds, an in-memory timer, an optional soft metronome click, a plain result and no new storage key.
// v538 adds 100 new songs in song batch 226 (song expansion 228): Maltese għana fil-għoli and tal-fatt, Corsican paghjella and lamentu, Sardinian cantu a ballu seriu and muttos, Sao Tome puita and ussua, and Kashmiri chakri and Kashmiri sufi song.
// v539 adds feature 238: Vocal sirens at #/tools/vocal-sirens and #/vocal-sirens. It has three siren levels, a clear 10-second target line with a live pitch marker, Start, Stop, Try again and Hear it first, plain result lines, the shared pitch detection, calibration and in-tune leeway, and no new storage key.
// v540 adds 100 new songs in song batch 227 (song expansion 229): Bahamian rake and scrape, Belizean brukdown, Surinamese kaseko, Bhutanese zhungdra and Bhutanese folk song, and Assamese Bihu and Assamese folk song.
// v541 adds feature 240: Bar by bar on song pages. It opens a 4-bar window under the chart, steps one bar at a time with Back and Next, shows the current chord big with plain fret numbers, plays the existing click at song tempo with the first beat accented, plays the bar chord with the existing chord audio, and stays in memory with no new storage key.
// v542 adds 100 new songs in song batch 228 (song expansion 230): Welsh contemporary folk and language pop, Estonian choral and song festival, Korean ballad and drama OST, Reunion kabar and Creole song, and Guyanese gospel and bhajan song.{% endcapture %}{% capture o227 %}  './js/song-expansion227-defs.js',
{% endcapture %}{% capture n227 %}  './js/song-expansion230-defs.js',
  './js/song-expansion230-charts.js',
  './js/song-expansion229-defs.js',
  './js/song-expansion229-charts.js',
  './js/song-expansion228-defs.js',
  './js/song-expansion228-charts.js',
  './js/song-expansion227-defs.js',
{% endcapture %}{% capture o225 %}  './js/song-expansion225-defs.js',
{% endcapture %}{% capture n225 %}  './js/song-expansion226-defs.js',
  './js/song-expansion226-charts.js',
  './js/song-expansion225-defs.js',
{% endcapture %}{% capture cssO %}  './css/find-your-range.css',
{% endcapture %}{% capture cssN %}  './css/find-your-range.css',
  './css/breathe-for-singing.css',
  './css/vocal-sirens.css',
  './css/bar-by-bar.css',
{% endcapture %}{% capture jsO %}  './js/find-your-range.js',
{% endcapture %}{% capture jsN %}  './js/find-your-range.js',
  './js/breathe-for-singing.js',
  './js/breathe-for-singing-session.js',
  './js/vocal-sirens.js',
  './js/vocal-sirens-audio.js',
  './js/vocal-sirens-session.js',
  './js/song-bar-by-bar.js',
{% endcapture %}{% capture viewO %}  './js/views/find-your-range.js',
{% endcapture %}{% capture viewN %}  './js/views/find-your-range.js',
  './js/views/breathe-for-singing.js',
  './js/views/vocal-sirens.js',
{% endcapture %}{% capture s0o %}const CACHE_VERSION = 'loud-shell-v542';
{% endcapture %}{% capture s0n %}// v543 adds feature 242: Bigger chart text on song pages. A small Normal, Large and Extra large control sits with the chart tools. It enlarges the chord chart names and the Bar by bar names and fret numbers. The choice saves in loud.extras.v1. No new storage key.
const CACHE_VERSION = 'loud-shell-v543';
{% endcapture %}{% capture p544 %}{% include_relative _v544/sw544-001.txt %}{% endcapture %}{% assign q544 = p544 | split: '@@V544@@' %}{% assign s544x0o = q544[0] %}{% assign s544x0n = q544[1] %}{% assign s544x1o = q544[2] %}{% assign s544x1n = q544[3] %}{% capture s544x0o %}const CACHE_VERSION = 'loud-shell-v543';
{% endcapture %}{% capture s544x0n %}// v544 adds 100 new songs in song batch 229 (song expansion 231): Malagasy hira gasy and valiha song, Palestinian mawwal and dabke song, Tatar and Bashkir folk song, Papuan string band and singsing, and Solomon Islands panpipe and string band.
const CACHE_VERSION = 'loud-shell-v544';
{% endcapture %}{% capture s544x1o %}  './js/song-expansion202-charts.js',
{% endcapture %}{% capture s544x1n %}  './js/song-expansion202-charts.js',
  './js/song-expansion231-defs.js',
  './js/song-expansion231-charts.js',
{% endcapture %}{{ old | replace: 'loud-shell-v536', 'loud-shell-v542' | replace: c536o, c536n | replace: o227, n227 | replace: o225, n225 | replace: cssO, cssN | replace: jsO, jsN | replace: viewO, viewN  | replace: s0o, s0n  | replace: s544x0o, s544x0n | replace: s544x1o, s544x1n }}
