---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v594-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p595a %}{% include_relative _v595/songs-001-001.txt %}{% endcapture %}{% assign q595a = p595a | split: '@@V595@@' %}{% assign songs0o = q595a[0] %}{% assign songs0n = q595a[1] %}{% assign songs1o = q595a[2] %}{% assign songs1n = q595a[3] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}