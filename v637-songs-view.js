---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v636-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v637/songs-001-001.txt %}{% include_relative _v637/songs-001-002.txt %}{% include_relative _v637/songs-001-003.txt %}{% include_relative _v637/songs-001-004.txt %}{% include_relative _v637/songs-001-005.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V634@@' %}{% assign songs0o = q630[0] %}{% assign songs0n = q630[1] %}{% assign songs1o = q630[2] %}{% assign songs1n = q630[3] %}{% assign songs2o = q630[4] %}{% assign songs2n = q630[5] %}{% assign songs3o = q630[6] %}{% assign songs3n = q630[7] %}{% assign songs4o = q630[8] %}{% assign songs4n = q630[9] %}{% assign songs5o = q630[10] %}{% assign songs5n = q630[11] %}{% assign songs6o = q630[12] %}{% assign songs6n = q630[13] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n | replace: songs4o, songs4n | replace: songs5o, songs5n | replace: songs6o, songs6n }}