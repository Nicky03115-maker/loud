---
permalink: /js/song-expansion270-defs.js
---
{% capture base %}{% include_relative v634-defs.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-defs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v636/defs275-001-001.txt %}{% include_relative _v636/defs275-001-002.txt %}{% include_relative _v636/defs275-001-003.txt %}{% include_relative _v636/defs275-001-004.txt %}{% include_relative _v636/defs275-001-005.txt %}{% include_relative _v636/defs275-001-006.txt %}{% include_relative _v636/defs275-001-007.txt %}{% include_relative _v636/defs275-001-008.txt %}{% include_relative _v636/defs275-001-009.txt %}{% include_relative _v636/defs275-001-010.txt %}{% include_relative _v636/defs275-001-011.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V634@@' %}{% assign defs2750o = q630[0] %}{% assign defs2750n = q630[1] %}{{ old | replace: defs2750o, defs2750n }}