---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v572-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p574 %}{% include_relative _v574/songs-001-001.txt %}{% endcapture %}{% assign q574 = p574 | split: '@@V574@@' %}{% assign songv0o = q574[0] %}{% assign songv0n = q574[1] %}{% assign songv1o = q574[2] %}{% assign songv1n = q574[3] %}{{ old | replace: songv0o, songv0n | replace: songv1o, songv1n }}
