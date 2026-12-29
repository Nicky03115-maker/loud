---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v596-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p597 %}{% include_relative _v597/songs-001-001.txt %}{% endcapture %}{% assign q597 = p597 | split: '@@V597@@' %}{% assign songs0o = q597[0] %}{% assign songs0n = q597[1] %}{% assign songs1o = q597[2] %}{% assign songs1n = q597[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}