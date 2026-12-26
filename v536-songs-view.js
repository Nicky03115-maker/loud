---
permalink: /js/views/songs.js
---
import { EXPANSION226_DEFS } from '../song-expansion226-defs.js';
import { EXPANSION227_DEFS } from '../song-expansion227-defs.js';
{% capture old %}{% include_relative js/views/songs.js %}{% endcapture %}{% capture oldR %}const RECENT_ADDED_FILES = [
  EXPANSION225_DEFS,{% endcapture %}{% capture newR %}const RECENT_ADDED_FILES = [
  EXPANSION227_DEFS,
  EXPANSION226_DEFS,
  EXPANSION225_DEFS,{% endcapture %}{{ old | replace: oldR, newR }}
