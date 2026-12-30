---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v614-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p615 %}{% include_relative _v615/songs-001-001.txt %}{% include_relative _v615/songs-001-002.txt %}{% include_relative _v615/songs-001-003.txt %}{% include_relative _v615/songs-001-004.txt %}{% include_relative _v615/songs-001-005.txt %}{% include_relative _v615/songs-001-006.txt %}{% endcapture %}{% assign q615 = p615 | split: '@@V615@@' %}{% assign songs0o = q615[0] %}{% assign songs0n = q615[1] %}{% assign songs1o = q615[2] %}{% assign songs1n = q615[3] %}{% assign songs2o = q615[4] %}{% assign songs2n = q615[5] %}{% assign songs3o = q615[6] %}{% assign songs3n = q615[7] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n }}