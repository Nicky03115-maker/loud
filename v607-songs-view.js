---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v606-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p607 %}{% include_relative _v607/songs-001-001.txt %}{% include_relative _v607/songs-001-002.txt %}{% include_relative _v607/songs-001-003.txt %}{% include_relative _v607/songs-001-004.txt %}{% endcapture %}{% assign q607 = p607 | split: '@@V607@@' %}{% assign songs0o = q607[0] %}{% assign songs0n = q607[1] %}{% assign songs1o = q607[2] %}{% assign songs1n = q607[3] %}{% assign songs2o = q607[4] %}{% assign songs2n = q607[5] %}{% assign songs3o = q607[6] %}{% assign songs3n = q607[7] %}{% assign songs4o = q607[8] %}{% assign songs4n = q607[9] %}{% assign songs5o = q607[10] %}{% assign songs5n = q607[11] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n | replace: songs4o, songs4n | replace: songs5o, songs5n }}