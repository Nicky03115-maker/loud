---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v591-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p592 %}{% include_relative _v592/songs-001-001.txt %}{% endcapture %}{% assign q592 = p592 | split: '@@V592@@' %}{% assign songs0o = q592[0] %}{% assign songs0n = q592[1] %}{% assign songs1o = q592[2] %}{% assign songs1n = q592[3] %}{% assign songs2o = q592[4] %}{% assign songs2n = q592[5] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n }}