---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v588-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p588 %}{% include_relative _v589/songs-001-001.txt %}{% endcapture %}{% assign q588 = p588 | split: '@@V589@@' %}{% assign songs0o = q588[0] %}{% assign songs0n = q588[1] %}{% assign songs1o = q588[2] %}{% assign songs1n = q588[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}