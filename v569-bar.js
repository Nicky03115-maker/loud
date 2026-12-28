---
permalink: /js/song-bar-by-bar.js
---
{% capture base %}{% include_relative v563-bar.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-bar-by-bar.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p569 %}{% include_relative _v569/bar-001-001.txt %}{% include_relative _v569/bar-001-002.txt %}{% endcapture %}{% assign q569 = p569 | split: '@@V569@@' %}{% assign bar0o = q569[0] %}{% assign bar0n = q569[1] %}{% assign bar1o = q569[2] %}{% assign bar1n = q569[3] %}{% assign bar2o = q569[4] %}{% assign bar2n = q569[5] %}{% assign bar3o = q569[6] %}{% assign bar3n = q569[7] %}{% assign bar4o = q569[8] %}{% assign bar4n = q569[9] %}{% assign bar5o = q569[10] %}{% assign bar5n = q569[11] %}{% assign bar6o = q569[12] %}{% assign bar6n = q569[13] %}{{ old | replace: bar0o, bar0n | replace: bar1o, bar1n | replace: bar2o, bar2n | replace: bar3o, bar3n | replace: bar4o, bar4n | replace: bar5o, bar5n | replace: bar6o, bar6n }}