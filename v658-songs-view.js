---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v657-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v658/songs-001-001.txt %}{% include_relative _v658/songs-001-002.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V658@@' %}{% assign songs0o = q630[0] %}{% assign songs0n = q630[1] %}{% assign songs1o = q630[2] %}{% assign songs1n = q630[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}