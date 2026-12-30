---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v607-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p608 %}{% include_relative _v608/songs-001-001.txt %}{% endcapture %}{% assign q608 = p608 | split: '@@V587@@' %}{% assign songs0o = q608[0] %}{% assign songs0n = q608[1] %}{% assign songs1o = q608[2] %}{% assign songs1n = q608[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}