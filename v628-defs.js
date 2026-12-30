---
permalink: /js/song-expansion270-defs.js
---
{% capture base %}{% include_relative v626-defs.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-defs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v628/defs271-001-001.txt %}{% include_relative _v628/defs271-001-002.txt %}{% include_relative _v628/defs271-001-003.txt %}{% include_relative _v628/defs271-001-004.txt %}{% include_relative _v628/defs271-001-005.txt %}{% include_relative _v628/defs271-001-006.txt %}{% include_relative _v628/defs271-001-007.txt %}{% include_relative _v628/defs271-001-008.txt %}{% include_relative _v628/defs271-001-009.txt %}{% include_relative _v628/defs271-001-010.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign defs2710o = q619[0] %}{% assign defs2710n = q619[1] %}{{ old | replace: defs2710o, defs2710n }}