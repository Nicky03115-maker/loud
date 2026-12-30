---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v613-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p612 %}{% include_relative _v614/songs-001-001.txt %}{% endcapture %}{% assign q612 = p612 | split: '@@V610@@' %}{% assign songs0o = q612[0] %}{% assign songs0n = q612[1] %}{% assign songs1o = q612[2] %}{% assign songs1n = q612[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}