---
permalink: /js/song-full-charts.js
---
import { EXPANSION231_CHARTS } from './song-expansion231-charts.js';
import { EXPANSION230_CHARTS } from './song-expansion230-charts.js';
import { EXPANSION229_CHARTS } from './song-expansion229-charts.js';
import { EXPANSION228_CHARTS } from './song-expansion228-charts.js';
import { EXPANSION227_CHARTS } from './song-expansion227-charts.js';
import { EXPANSION226_CHARTS } from './song-expansion226-charts.js';
{% capture old %}{% include_relative js/song-full-charts.js %}{% endcapture %}{% capture o %}Object.assign(FULL_CHARTS, EXPANSION225_CHARTS);{% endcapture %}{% capture n %}Object.assign(FULL_CHARTS, EXPANSION230_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION229_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION228_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION227_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION226_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION225_CHARTS);{% endcapture %}{% capture p544 %}{% include_relative _v544/full544-001.txt %}{% endcapture %}{% assign q544 = p544 | split: '@@V544@@' %}{% assign f544x0o = q544[0] %}{% assign f544x0n = q544[1] %}{% assign f544x1o = q544[2] %}{% assign f544x1n = q544[3] %}{% capture f544x0o %}import { EXPANSION230_CHARTS } from './song-expansion230-charts.js';
{% endcapture %}{% capture f544x0n %}import { EXPANSION231_CHARTS } from './song-expansion231-charts.js';
import { EXPANSION230_CHARTS } from './song-expansion230-charts.js';
{% endcapture %}{% capture f544x1o %}Object.assign(FULL_CHARTS, EXPANSION200_CHARTS);
{% endcapture %}{% capture f544x1n %}Object.assign(FULL_CHARTS, EXPANSION200_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION231_CHARTS);
{% endcapture %}{{ old | replace: o, n  | replace: f544x0o, f544x0n | replace: f544x1o, f544x1n }}
