---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v580-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p581 %}{% include_relative _v581/songs-001-001.txt %}{% endcapture %}{% assign q581 = p581 | split: '@@V581@@' %}{% assign songs0o = q581[0] %}{% assign songs0n = q581[1] %}{% assign songs1o = q581[2] %}{% assign songs1n = q581[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}