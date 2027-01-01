---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v650-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v651/songs-001-001.txt %}{% include_relative _v651/songs-001-002.txt %}{% include_relative _v651/songs-001-003.txt %}{% include_relative _v651/songs-001-004.txt %}{% include_relative _v651/songs-001-005.txt %}{% include_relative _v651/songs-001-006.txt %}{% include_relative _v651/songs-001-007.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V650@@' %}{% assign songs0o = q630[0] %}{% assign songs0n = q630[1] %}{% assign songs1o = q630[2] %}{% assign songs1n = q630[3] %}{% assign songs2o = q630[4] %}{% assign songs2n = q630[5] %}{% assign songs3o = q630[6] %}{% assign songs3n = q630[7] %}{% assign songs4o = q630[8] %}{% assign songs4n = q630[9] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n | replace: songs4o, songs4n }}