---
permalink: /js/song-full-charts.js
---
import { EXPANSION229_CHARTS } from './song-expansion229-charts.js';
import { EXPANSION228_CHARTS } from './song-expansion228-charts.js';
import { EXPANSION227_CHARTS } from './song-expansion227-charts.js';
import { EXPANSION226_CHARTS } from './song-expansion226-charts.js';
{% capture old %}{% include_relative js/song-full-charts.js %}{% endcapture %}{% capture oldA %}Object.assign(FULL_CHARTS, EXPANSION225_CHARTS);{% endcapture %}{% capture newA %}Object.assign(FULL_CHARTS, EXPANSION229_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION228_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION227_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION226_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION225_CHARTS);{% endcapture %}{{ old | replace: oldA, newA }}
