---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v609-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p610 %}{% include_relative _v610/songs-001-001.txt %}{% endcapture %}{% assign q610 = p610 | split: '@@V609@@' %}{% assign songs0o = q610[0] %}{% assign songs0n = q610[1] %}{% assign songs1o = q610[2] %}{% assign songs1n = q610[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}