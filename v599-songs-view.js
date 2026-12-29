---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v597-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p599 %}{% include_relative _v599/songs-001-001.txt %}{% endcapture %}{% assign q599 = p599 | split: '@@V599@@' %}{% assign songs0o = q599[0] %}{% assign songs0n = q599[1] %}{% assign songs1o = q599[2] %}{% assign songs1n = q599[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}