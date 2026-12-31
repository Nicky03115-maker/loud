---
permalink: /js/song-expansion270-defs.js
---
{% capture base %}{% include_relative v630-defs.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-defs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v632/defs273-001-001.txt %}{% include_relative _v632/defs273-001-002.txt %}{% include_relative _v632/defs273-001-003.txt %}{% include_relative _v632/defs273-001-004.txt %}{% include_relative _v632/defs273-001-005.txt %}{% include_relative _v632/defs273-001-006.txt %}{% include_relative _v632/defs273-001-007.txt %}{% include_relative _v632/defs273-001-008.txt %}{% include_relative _v632/defs273-001-009.txt %}{% include_relative _v632/defs273-001-010.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V632@@' %}{% assign defs2730o = q630[0] %}{% assign defs2730n = q630[1] %}{{ old | replace: defs2730o, defs2730n }}