---
permalink: /js/song-print.js
---
{% capture base %}{% include_relative v645-song-print.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-print.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v667/print-001-001.txt %}{% include_relative _v667/print-001-002.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V658@@' %}{% assign print0o = q630[0] %}{% assign print0n = q630[1] %}{% assign print1o = q630[2] %}{% assign print1n = q630[3] %}{% assign print2o = q630[4] %}{% assign print2n = q630[5] %}{% assign print3o = q630[6] %}{% assign print3n = q630[7] %}{{ old | replace: print0o, print0n | replace: print1o, print1n | replace: print2o, print2n | replace: print3o, print3n }}