---
permalink: /js/views/songs.js
---
import { EXPANSION230_DEFS } from '../song-expansion230-defs.js';
import { EXPANSION229_DEFS } from '../song-expansion229-defs.js';
import { EXPANSION228_DEFS } from '../song-expansion228-defs.js';
import { EXPANSION227_DEFS } from '../song-expansion227-defs.js';
import { EXPANSION226_DEFS } from '../song-expansion226-defs.js';
{% capture old %}{% include_relative js/views/songs.js %}{% endcapture %}{% capture packed %}{% include_relative _v542/view-pack-001.txt %}{% include_relative _v542/view-pack-002.txt %}{% include_relative _v542/view-pack-003.txt %}{% include_relative _v542/view-pack-004.txt %}{% include_relative _v542/view-pack-005.txt %}{% include_relative _v542/view-pack-006.txt %}{% include_relative _v542/view-pack-007.txt %}{% include_relative _v542/view-pack-008.txt %}{% include_relative _v542/view-pack-009.txt %}{% include_relative _v542/view-pack-010.txt %}{% include_relative _v542/view-pack-011a.txt %}{% include_relative _v542/view-pack-011b.txt %}{% include_relative _v542/view-pack-012a.txt %}{% include_relative _v542/view-pack-012b.txt %}{% endcapture %}{% assign parts = packed | split: '@@V542@@' %}{% assign v0o = parts[0] %}{% assign v0n = parts[1] %}{% assign v1o = parts[2] %}{% assign v1n = parts[3] %}{% assign v2o = parts[4] %}{% assign v2n = parts[5] %}{% assign v3o = parts[6] %}{% assign v3n = parts[7] %}{% assign v4o = parts[8] %}{% assign v4n = parts[9] %}{% assign v5o = parts[10] %}{% assign v5n = parts[11] %}{% assign v6o = parts[12] %}{% assign v6n = parts[13] %}{% assign v7o = parts[14] %}{% assign v7n = parts[15] %}{{ old | replace: v0o, v0n | replace: v1o, v1n | replace: v2o, v2n | replace: v3o, v3n | replace: v4o, v4n | replace: v5o, v5n | replace: v6o, v6n | replace: v7o, v7n }}
