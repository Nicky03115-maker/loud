---
permalink: /js/song-full-charts.js
---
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
Object.assign(FULL_CHARTS, EXPANSION225_CHARTS);{% endcapture %}{{ old | replace: o, n }}
