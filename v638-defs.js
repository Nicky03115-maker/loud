---
permalink: /js/song-expansion270-defs.js
---
{% capture base %}{% include_relative v636-defs.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-defs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v638/defs276-001-001.txt %}{% include_relative _v638/defs276-001-002.txt %}{% include_relative _v638/defs276-001-003.txt %}{% include_relative _v638/defs276-001-004.txt %}{% include_relative _v638/defs276-001-005.txt %}{% include_relative _v638/defs276-001-006.txt %}{% include_relative _v638/defs276-001-007.txt %}{% include_relative _v638/defs276-001-008.txt %}{% include_relative _v638/defs276-001-009.txt %}{% include_relative _v638/defs276-001-010.txt %}{% include_relative _v638/defs276-001-011.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V638@@' %}{% assign defs2760o = q630[0] %}{% assign defs2760n = q630[1] %}{{ old | replace: defs2760o, defs2760n }}