---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v583-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p583 %}{% include_relative _v585/songs-001-001.txt %}{% endcapture %}{% assign q583 = p583 | split: '@@V585@@' %}{% assign songs0o = q583[0] %}{% assign songs0n = q583[1] %}{% assign songs1o = q583[2] %}{% assign songs1n = q583[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}
