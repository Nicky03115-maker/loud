---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v595-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p596b %}{% include_relative _v596/songs-001-001.txt %}{% endcapture %}{% assign q596b = p596b | split: '@@V596@@' %}{% assign songs0o = q596b[0] %}{% assign songs0n = q596b[1] %}{% assign songs1o = q596b[2] %}{% assign songs1n = q596b[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}