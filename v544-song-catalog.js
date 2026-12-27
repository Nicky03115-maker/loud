---
permalink: /js/song-catalog.js
---
import { EXPANSION231_DEFS, EXPANSION231_KEYS } from './song-expansion231-defs.js';
import { EXPANSION230_DEFS, EXPANSION230_KEYS } from './song-expansion230-defs.js';
import { EXPANSION229_DEFS, EXPANSION229_KEYS } from './song-expansion229-defs.js';
import { EXPANSION228_DEFS, EXPANSION228_KEYS } from './song-expansion228-defs.js';
import { EXPANSION227_DEFS, EXPANSION227_KEYS } from './song-expansion227-defs.js';
import { EXPANSION226_DEFS, EXPANSION226_KEYS } from './song-expansion226-defs.js';
{% capture old %}{% include_relative js/song-catalog.js %}{% endcapture %}{% capture catO0 %}const RECENCY_DEFS = [EXPANSION225_DEFS,{% endcapture %}{% capture catN0 %}const RECENCY_DEFS = [EXPANSION230_DEFS, EXPANSION229_DEFS, EXPANSION228_DEFS, EXPANSION227_DEFS, EXPANSION226_DEFS, EXPANSION225_DEFS,{% endcapture %}{% capture catO1 %}const NEW_SONG_IDS = new Set([...EXPANSION225_DEFS,{% endcapture %}{% capture catN1 %}const NEW_SONG_IDS = new Set([...EXPANSION230_DEFS, ...EXPANSION229_DEFS, ...EXPANSION228_DEFS, ...EXPANSION227_DEFS, ...EXPANSION226_DEFS, ...EXPANSION225_DEFS,{% endcapture %}{% capture catO2 %}DEFS.push(...EXPANSION225_DEFS);{% endcapture %}{% capture catN2 %}DEFS.push(...EXPANSION230_DEFS);
DEFS.push(...EXPANSION229_DEFS);
DEFS.push(...EXPANSION228_DEFS);
DEFS.push(...EXPANSION227_DEFS);
DEFS.push(...EXPANSION226_DEFS);
DEFS.push(...EXPANSION225_DEFS);{% endcapture %}{% capture catO3 %}const key = EXPANSION221_KEYS[def[0]] ||{% endcapture %}{% capture catN3 %}const key = EXPANSION230_KEYS[def[0]] || EXPANSION229_KEYS[def[0]] || EXPANSION228_KEYS[def[0]] || EXPANSION227_KEYS[def[0]] || EXPANSION221_KEYS[def[0]] ||{% endcapture %}{% capture c544x0o %}import { EXPANSION230_DEFS, EXPANSION230_KEYS } from './song-expansion230-defs.js';
{% endcapture %}{% capture c544x0n %}import { EXPANSION231_DEFS, EXPANSION231_KEYS } from './song-expansion231-defs.js';
import { EXPANSION230_DEFS, EXPANSION230_KEYS } from './song-expansion230-defs.js';
{% endcapture %}{% capture c544x1o %}const RECENCY_DEFS = [EXPANSION230_DEFS,{% endcapture %}{% capture c544x1n %}const RECENCY_DEFS = [EXPANSION231_DEFS, EXPANSION230_DEFS,{% endcapture %}{% capture c544x2o %}const NEW_SONG_IDS = new Set([...EXPANSION230_DEFS,{% endcapture %}{% capture c544x2n %}const NEW_SONG_IDS = new Set([...EXPANSION231_DEFS, ...EXPANSION230_DEFS,{% endcapture %}{% capture c544x3o %}DEFS.push(...EXPANSION230_DEFS);{% endcapture %}{% capture c544x3n %}DEFS.push(...EXPANSION231_DEFS);
DEFS.push(...EXPANSION230_DEFS);{% endcapture %}{% capture c544x4o %}const key = EXPANSION230_KEYS[def[0]] ||{% endcapture %}{% capture c544x4n %}const key = EXPANSION231_KEYS[def[0]] || EXPANSION230_KEYS[def[0]] ||{% endcapture %}{{ old | replace: catO0, catN0 | replace: catO1, catN1 | replace: catO2, catN2 | replace: catO3, catN3  | replace: c544x0o, c544x0n | replace: c544x1o, c544x1n | replace: c544x2o, c544x2n | replace: c544x3o, c544x3n | replace: c544x4o, c544x4n }}
