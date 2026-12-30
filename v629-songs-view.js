---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v628-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p629 %}{% include_relative _v629/songs-001-001.txt %}{% include_relative _v629/songs-001-002.txt %}{% include_relative _v629/songs-001-003.txt %}{% include_relative _v629/songs-001-004.txt %}{% include_relative _v629/songs-001-005.txt %}{% endcapture %}{% assign q629 = p629 | split: '@@V629@@' %}{% assign songs0o = q629[0] %}{% assign songs0n = q629[1] %}{% assign songs1o = q629[2] %}{% assign songs1n = q629[3] %}{% assign songs2o = q629[4] %}{% assign songs2n = q629[5] %}{% assign songs3o = q629[6] %}{% assign songs3n = q629[7] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n }}