---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v621-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v622/songs-001-001.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign songs0o = q619[0] %}{% assign songs0n = q619[1] %}{% assign songs1o = q619[2] %}{% assign songs1n = q619[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}