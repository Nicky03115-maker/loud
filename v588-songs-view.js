---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v587-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p588 %}{% include_relative _v588/songs-001-001.txt %}{% include_relative _v588/songs-001-002.txt %}{% include_relative _v588/songs-001-003.txt %}{% endcapture %}{% assign q588 = p588 | split: '@@V588@@' %}{% assign songs0o = q588[0] %}{% assign songs0n = q588[1] %}{% assign songs1o = q588[2] %}{% assign songs1n = q588[3] %}{% assign songs2o = q588[4] %}{% assign songs2n = q588[5] %}{% assign songs3o = q588[6] %}{% assign songs3n = q588[7] %}{% assign songs4o = q588[8] %}{% assign songs4n = q588[9] %}{% assign songs5o = q588[10] %}{% assign songs5n = q588[11] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n | replace: songs4o, songs4n | replace: songs5o, songs5n }}