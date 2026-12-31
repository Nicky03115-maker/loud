---
permalink: /js/song-print.js
---
{% capture base %}{% include_relative v617-song-print.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-print.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v645/spjs-001-001.txt %}{% include_relative _v645/spjs-001-002.txt %}{% include_relative _v645/spjs-001-003.txt %}{% include_relative _v645/spjs-001-004.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V645@@' %}{% assign spjs0o = q630[0] %}{% assign spjs0n = q630[1] %}{% assign spjs1o = q630[2] %}{% assign spjs1n = q630[3] %}{% assign spjs2o = q630[4] %}{% assign spjs2n = q630[5] %}{% assign spjs3o = q630[6] %}{% assign spjs3n = q630[7] %}{% assign spjs4o = q630[8] %}{% assign spjs4n = q630[9] %}{{ old | replace: spjs0o, spjs0n | replace: spjs1o, spjs1n | replace: spjs2o, spjs2n | replace: spjs3o, spjs3n | replace: spjs4o, spjs4n }}