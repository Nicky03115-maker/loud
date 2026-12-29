---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v592-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p593 %}{% include_relative _v593/songs-001-001.txt %}{% endcapture %}{% assign q593 = p593 | split: '@@V593@@' %}{% assign songs0o = q593[0] %}{% assign songs0n = q593[1] %}{% assign songs1o = q593[2] %}{% assign songs1n = q593[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}