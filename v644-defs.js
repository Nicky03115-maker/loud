---
permalink: /js/song-expansion270-defs.js
---
{% capture base %}{% include_relative v642-defs.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-defs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v644/defs279-001-001.txt %}{% include_relative _v644/defs279-001-002.txt %}{% include_relative _v644/defs279-001-003.txt %}{% include_relative _v644/defs279-001-004.txt %}{% include_relative _v644/defs279-001-005.txt %}{% include_relative _v644/defs279-001-006.txt %}{% include_relative _v644/defs279-001-007.txt %}{% include_relative _v644/defs279-001-008.txt %}{% include_relative _v644/defs279-001-009.txt %}{% include_relative _v644/defs279-001-010.txt %}{% include_relative _v644/defs279-001-011.txt %}{% include_relative _v644/defs279-001-012.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V643@@' %}{% assign defs2790o = q630[0] %}{% assign defs2790n = q630[1] %}{{ old | replace: defs2790o, defs2790n }}