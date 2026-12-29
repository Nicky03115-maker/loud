---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v577-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p578 %}{% include_relative _v578/songs-001-001.txt %}{% endcapture %}{% assign q578 = p578 | split: '@@V578@@' %}{% assign songs0o = q578[0] %}{% assign songs0n = q578[1] %}{% assign songs1o = q578[2] %}{% assign songs1n = q578[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}