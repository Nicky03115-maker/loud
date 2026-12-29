---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v578-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p579 %}{% include_relative _v579/songs-001-001.txt %}{% endcapture %}{% assign q579 = p579 | split: '@@V579@@' %}{% assign songs0o = q579[0] %}{% assign songs0n = q579[1] %}{% assign songs1o = q579[2] %}{% assign songs1n = q579[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}