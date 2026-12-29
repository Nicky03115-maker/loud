---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v599-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p600 %}{% include_relative _v600/songs-001-001.txt %}{% endcapture %}{% assign q600 = p600 | split: '@@V600@@' %}{% assign songs0o = q600[0] %}{% assign songs0n = q600[1] %}{% assign songs1o = q600[2] %}{% assign songs1n = q600[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}