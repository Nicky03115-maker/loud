---
permalink: /js/song-expansion270-defs.js
---
{% capture base %}{% include_relative v638-defs.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-defs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v640/defs277-001-001.txt %}{% include_relative _v640/defs277-001-002.txt %}{% include_relative _v640/defs277-001-003.txt %}{% include_relative _v640/defs277-001-004.txt %}{% include_relative _v640/defs277-001-005.txt %}{% include_relative _v640/defs277-001-006.txt %}{% include_relative _v640/defs277-001-007.txt %}{% include_relative _v640/defs277-001-008.txt %}{% include_relative _v640/defs277-001-009.txt %}{% include_relative _v640/defs277-001-010.txt %}{% include_relative _v640/defs277-001-011.txt %}{% include_relative _v640/defs277-001-012.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V640@@' %}{% assign defs2770o = q630[0] %}{% assign defs2770n = q630[1] %}{{ old | replace: defs2770o, defs2770n }}