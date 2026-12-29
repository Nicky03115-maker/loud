---
permalink: /js/song-catalog.js
---
import { EXPANSION229_DEFS, EXPANSION229_KEYS } from './song-expansion229-defs.js';
import { EXPANSION228_DEFS, EXPANSION228_KEYS } from './song-expansion228-defs.js';
import { EXPANSION227_DEFS, EXPANSION227_KEYS } from './song-expansion227-defs.js';
import { EXPANSION226_DEFS, EXPANSION226_KEYS } from './song-expansion226-defs.js';
{% capture old %}{% include_relative js/song-catalog.js %}{% endcapture %}{% capture oldRec %}const RECENCY_DEFS = [EXPANSION225_DEFS,{% endcapture %}{% capture newRec %}const RECENCY_DEFS = [EXPANSION229_DEFS, EXPANSION228_DEFS, EXPANSION227_DEFS, EXPANSION226_DEFS, EXPANSION225_DEFS,{% endcapture %}{% capture oldNew %}const NEW_SONG_IDS = new Set([...EXPANSION225_DEFS,{% endcapture %}{% capture newNew %}const NEW_SONG_IDS = new Set([...EXPANSION229_DEFS, ...EXPANSION228_DEFS, ...EXPANSION227_DEFS, ...EXPANSION226_DEFS, ...EXPANSION225_DEFS,{% endcapture %}{% capture oldPush %}DEFS.push(...EXPANSION225_DEFS);{% endcapture %}{% capture newPush %}DEFS.push(...EXPANSION229_DEFS);
DEFS.push(...EXPANSION228_DEFS);
DEFS.push(...EXPANSION227_DEFS);
DEFS.push(...EXPANSION226_DEFS);
DEFS.push(...EXPANSION225_DEFS);{% endcapture %}{% capture oldKey %}const key = EXPANSION221_KEYS[def[0]] ||{% endcapture %}{% capture newKey %}const key = EXPANSION229_KEYS[def[0]] || EXPANSION228_KEYS[def[0]] || EXPANSION227_KEYS[def[0]] || EXPANSION221_KEYS[def[0]] ||{% endcapture %}{{ old | replace: oldRec, newRec | replace: oldNew, newNew | replace: oldPush, newPush | replace: oldKey, newKey }}
